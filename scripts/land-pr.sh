#!/usr/bin/env bash
# Lands a pull request once its checks pass, then tidies up the local checkout:
#   npm run land -- <PR number> [--keep]
# 1. waits for the PR's checks (fails if any fails), 2. merges exactly the commit they passed on (merge commit),
# 3. fast-forwards local main in the root checkout if it is on main with no tracked changes,
# 4. waits for the Pages deploy of the merge and says how it ended,
# 5. removes the PR branch's worktree (only if it has no uncommitted changes) and deletes the
#    merged local branch. With --keep (a session that goes on with more batches) the worktree and
#    branch stay, moved up to the new main when clean.
# Every gh call has a timeout: gh can hang after a merge. When it removes the worktree it was started
# from, that shell's folder is gone: this must be the session's last command there.
# Run it only when the owner has said to merge (ai-sdlc §5).
set -euo pipefail
pr=""; keep=""
for a in "$@"; do
  case "$a" in
    --keep) keep=1 ;;
    [0-9]*) pr="$a" ;;
    *) echo "unknown argument: $a"; exit 1 ;;
  esac
done
[ -n "$pr" ] || { echo "usage: npm run land -- <PR number> [--keep]"; exit 1; }
root="$(git rev-parse --path-format=absolute --git-common-dir)/.."
root="$(cd "$root" && pwd)"
cd "$root"
poll="${LAND_POLL_SECONDS:-20}"
t() { if command -v timeout >/dev/null; then timeout "$1" "${@:2}"; else "${@:2}"; fi; }

branch="$(t 60 gh pr view "$pr" --json headRefName -q .headRefName)"
echo "PR #$pr ($branch): waiting for checks…"
# Reads each check's state directly (`gh pr checks --watch` can report "no checks" right after a push):
# waits until there is at least one check and none is pending, up to 30 min; merges only if all passed.
verdict=""; head=""
for _ in $(seq 90); do
  seen="$(t 60 gh pr view "$pr" --json headRefOid,statusCheckRollup -q '.headRefOid + " " + ([.statusCheckRollup[] | (if (.conclusion // "") != "" then .conclusion else (.status // .state // "PENDING") end)] | join(" "))' || true)"
  head="${seen%% *}"; states="${seen#* }"; [ "$states" != "$seen" ] || states=""
  if [ -n "$states" ] && ! grep -qE '(^| )(PENDING|QUEUED|IN_PROGRESS|EXPECTED|WAITING|REQUESTED|COMPLETED)( |$)' <<<" $states " ; then
    if grep -qvE '^(SUCCESS|NEUTRAL|SKIPPED)$' < <(tr ' ' '\n' <<<"$states" | grep -v '^$'); then verdict=fail; else verdict=pass; fi
    break
  fi
  sleep "$poll"
done
echo "checks: ${states:-none} -> ${verdict:-timeout}"
[ "$verdict" = pass ] || { echo "checks not green: not merging"; exit 1; }
t 120 gh pr merge "$pr" --merge --match-head-commit "$head" >/dev/null 2>&1 || true
read -r state merge < <(t 60 gh pr view "$pr" --json state,mergeCommit -q '.state + " " + (.mergeCommit.oid // "")' || echo UNKNOWN) || true
[ "$state" = MERGED ] || { echo "PR #$pr is $state: not merged (a commit pushed since the checks also stops it)"; exit 1; }
echo "merged as ${merge:0:7}"

git fetch -q --prune origin
if [ "$(git branch --show-current)" = main ] && git diff --quiet && git diff --cached --quiet; then
  if git merge -q --ff-only origin/main; then echo "main -> $(git rev-parse --short HEAD)"; else echo "local main has its own commits: left as it is"; fi
else
  echo "root checkout not on a clean main: left as it is"
fi

# The deploy, up to 6 min. It never undoes the landing: a failure is reported, not fatal here.
deploy=""
for _ in $(seq 18); do
  deploy="$(t 60 gh run list --workflow deploy.yml --commit "$merge" --limit 1 --json status,conclusion -q '.[0] | select(.status == "completed") | .conclusion' || true)"
  [ -z "$deploy" ] || break
  sleep "$poll"
done
echo "deploy: ${deploy:-not finished yet, check it: gh run list --workflow deploy.yml}"

wt="$(git worktree list --porcelain | awk -v b="refs/heads/$branch" '/^worktree /{w=substr($0,10)} $0=="branch "b{print w}')"
if [ -n "$keep" ]; then
  if [ -n "$wt" ] && [ -z "$(git -C "$wt" status --porcelain --untracked-files=no)" ] && git -C "$wt" merge -q --ff-only origin/main 2>/dev/null; then
    echo "kept worktree $wt, now at main"
  else
    echo "kept worktree ${wt:-(none)}, not moved up to main"
  fi
  exit 0
fi
if [ -n "$wt" ]; then
  if [ -z "$(git -C "$wt" status --porcelain)" ]; then
    git worktree remove "$wt" && echo "removed worktree $wt"
  else
    echo "worktree $wt has uncommitted changes: kept"
    git -C "$wt" status --short | head -10
  fi
fi
git branch -d "$branch" >/dev/null 2>&1 && echo "deleted branch $branch" || true
