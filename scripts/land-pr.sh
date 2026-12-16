#!/usr/bin/env bash
# Lands a pull request once its checks pass, then tidies up the local checkout:
#   npm run land -- <PR number>
# 1. waits for the PR's checks (fails if any fails), 2. merges it (merge commit),
# 3. fast-forwards local main in the root checkout if it is on main with no tracked changes,
# 4. removes the PR branch's worktree (only if it has no uncommitted changes) and deletes the
#    merged local branch. Every gh call has a timeout: gh can hang after a merge.
# Run it only when the owner has said to merge (ai-sdlc §5).
set -euo pipefail
pr="${1:?usage: npm run land -- <PR number>}"
root="$(git rev-parse --path-format=absolute --git-common-dir)/.."
root="$(cd "$root" && pwd)"
t() { if command -v timeout >/dev/null; then timeout "$1" "${@:2}"; else "${@:2}"; fi; }

branch="$(t 60 gh pr view "$pr" --json headRefName -q .headRefName)"
echo "PR #$pr ($branch): waiting for checks…"
# Reads each check's state directly (`gh pr checks --watch` can report "no checks" right after a push):
# waits until there is at least one check and none is pending, up to 30 min; merges only if all passed.
verdict=""
for _ in $(seq 90); do
  states="$(t 60 gh pr view "$pr" --json statusCheckRollup -q '[.statusCheckRollup[] | (if (.conclusion // "") != "" then .conclusion else (.status // .state // "PENDING") end)] | join(" ")' || true)"
  if [ -n "$states" ] && ! grep -qE '(^| )(PENDING|QUEUED|IN_PROGRESS|EXPECTED|WAITING|REQUESTED|COMPLETED)( |$)' <<<" $states " ; then
    if grep -qvE '^(SUCCESS|NEUTRAL|SKIPPED)$' < <(tr ' ' '\n' <<<"$states" | grep -v '^$'); then verdict=fail; else verdict=pass; fi
    break
  fi
  sleep 20
done
echo "checks: ${states:-none} -> ${verdict:-timeout}"
[ "$verdict" = pass ] || { echo "checks not green: not merging"; exit 1; }
t 120 gh pr merge "$pr" --merge >/dev/null 2>&1 || true
state="$(t 60 gh pr view "$pr" --json state -q .state || echo UNKNOWN)"
[ "$state" = MERGED ] || { echo "PR #$pr is $state: not merged"; exit 1; }
echo "merged"

git -C "$root" fetch -q --prune origin
if [ "$(git -C "$root" branch --show-current)" = main ] && git -C "$root" diff --quiet && git -C "$root" diff --cached --quiet; then
  git -C "$root" merge -q --ff-only origin/main && echo "main -> $(git -C "$root" rev-parse --short HEAD)"
else
  echo "root checkout not on a clean main: left as it is"
fi

wt="$(git -C "$root" worktree list --porcelain | awk -v b="refs/heads/$branch" '/^worktree /{w=$2} $0=="branch "b{print w}')"
if [ -n "$wt" ]; then
  if [ -z "$(git -C "$wt" status --porcelain)" ]; then
    git -C "$root" worktree remove "$wt" && echo "removed worktree $wt"
  else
    echo "worktree $wt has uncommitted changes: kept"
  fi
fi
git -C "$root" branch -d "$branch" >/dev/null 2>&1 && echo "deleted branch $branch" || true
