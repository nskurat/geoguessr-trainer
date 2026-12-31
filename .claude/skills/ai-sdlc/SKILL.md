---
name: ai-sdlc
description: The delivery process for this repo — spec (Opus, with ux-expert, geoguessr-pro, add-country), owner gate, implementation (Sonnet, Haiku), QA (Sonnet, browser and phone), review (Opus), PR and CI; which model does each stage, the gates and the token rules. Use at the start of any feature, new country, new study content or multi-file change, and when choosing a model or subagent for a piece of work.
---

# AI SDLC: who does what, and when

Deciding is expensive: the strongest model does it once, in writing. Typing it in and checking
it are cheap. The process stops two failures seen in practice: a cheap model guessing at an open
question, and QA reporting "pass" on a check that cannot see the problem.

## Full process or light path

- **Full:** a new country, new study content or set, new UI behaviour, or a change to more than
  ~3 files or to other countries' behaviour.
- **Staged:** a full-process job too big for one PR (a large country, a set needing an engine
  change) is split at the spec into PRs that each pass the gates; `add-country` "Delivery split"
  says when and how. One spec, one local plan per stage.
- **Light:** a one-file fix, a copy or data correction, a skill or doc edit. Done inline, checks
  run, PR opened; no spec, no subagents (see Token rules).

## Stages

| # | Stage | Model | Mandatory skills | Output |
|---|---|---|---|---|
| 1 | Spec | Opus | `ux-expert` for anything players see; `geoguessr-pro` for new learnable content and as reviewer of every new-country spec; `add-country` for a country | Committed spec (`docs/specs/` or `RESEARCH.md`), then a local plan in `.cache/plans/` (`implementation-spec`) |
| A | Gate | owner | — | Approval of the spec's decisions that are theirs |
| 2 | Implementation | Sonnet, Haiku | `implementation-spec` | Code, data, docs; no commits |
| 3 | QA | Sonnet | `ux-expert` routine, the plan's Gates | One-page report with screenshot paths |
| 4 | Review | Opus | `review-agent-pr` for other agents' PRs | Fix tasks, or the go-ahead |
| 5 | PR and CI | the session | the feature's skill for the PR body | PR with Auto-fix on |

### 1 · Spec (Opus)

- Load skills inline: a skill is instructions, not a worker. Settle every question; ask the
  owner theirs (scope, UX trade-offs, licences, dependencies, interface wording).
- **Every decision lands in the committed spec**, never only in the plan, a chat or a PR comment.
  The spec's shape (one or two pages; examples: `docs/specs/landscape.md`, `successors.md`):
  1. a **status** line: proposed / approved (owner, date) / built (date, PR);
  2. **why**: the player need, in a few lines;
  3. **decisions**, one line each with the rejected alternative, owner decisions dated;
  4. **rules** a later change must keep (UX, data, licences);
  5. **open**: questions for the owner, and what is left for later (also in the backlog).
  No tasks, models, baselines or code contracts: those are the local plan's.
- A country's spec is its `RESEARCH.md`; a small feature without a spec section puts its
  decision in `docs/backlog.md` "Settled decisions".
- **Spec review** (a new country or a large spec): one fresh-context reviewer, one-page answer.
  - Use Opus for judgement (the `geoguessr-pro` review of a country) and Sonnet for
    completeness (names in the contracts, done-when commands).
  - Brief it with the sources already read and the claims to check. Facts from sources it
    cannot reach (Plonk It needs a browser) go in as author-read.
- `ux-expert` writes QA's screen checklist: states, widths, languages, density risks.

### A · Owner gate

Implementation starts only after the owner approves the spec or their decisions. If you ask one
decision and assume the rest, say so in the question; never record an approval the owner did not
see. Write each answer into the spec as soon as it is given (the decision and its date).
Approval covers the whole build of what was approved: implement, check, commit, push, open the PR and turn on
Auto-fix, without asking again (owner, 2026-12-30). Only merging waits for the owner's word; something the
build turns up that the owner did not see goes in the PR and the report, or back to them if it changes a decision. When the
owner says to pause after the spec, stop there; resume in the same checkout, where the local plan is.

### 2 · Implementation

Follow `implementation-spec`. Judgement that looks like typing stays with Opus: geography,
sources, data selection, tips, Belarusian and Russian wording. A few lines Opus already has in
context are done inline. Parallel tasks only when their files do not overlap.

### 3 · QA (Sonnet)

- **Run:** `npm run check` (typecheck, lint, test, `validate:data`, build), then
  `npm run smoke:main -- --shots <country>`: it builds the branch, smoke-tests every country and compares
  Learn with the commit the branch left `main` at (that baseline is built once and cached for every
  worktree). About two minutes: name the affected countries while iterating, run it whole once before the PR.
  Explain every changed or removed set it prints. For a new country, or a change to the map or to touch,
  also `npm run smoke:tap [-- <id>]`: taps every unit on a phone and checks the card.
  - Run them one after the other: `check`, `smoke:main` and any build rewrite `dist/`, which `smoke` and `smoke:tap` read.
  - CI (`ci.yml`, job `smoke`) runs the same on every PR for France and India only, with
    `--compare` against the base branch and screenshots as the `smoke-shots` artifact: the
    all-countries regression above stays local (owner, 2026-12-18).
  - An intended Learn change in France or India fails that job unless the PR description has a line
    `Learn changes: france/nom` (comma-separated `<country>/<set>`; owner, 2026-12-31). Write it before the push: a re-run
    keeps the old description. A named set that did not change fails too. CI prints each named difference: read it before merging.
- **Shoot:** `smoke --shots` covers every set × language × width. Playwright adds the brief's
  shot list: the 8–10 risky screens in the states the change affects, always including the
  densest area, the phone layout, the longest language, dark, and the smallest units tapped.
- **Look at every screenshot you report on**, or list the ones you did not.
- **For each automated check, say what it cannot detect** (e.g. `smoke:main` reads
  `display`, so an opacity-hidden or overlapping label passes).
- **A probe that finds nothing proves nothing** until it has found a known case (an overlap
  probe with a wrong selector reports "no overlaps").
- Keep the Playwright script in the scratchpad for the re-check.
- Report in one page: pass or fail per command, findings each with a screenshot, what was not
  checked. Fix nothing.

### 4 · Review (Opus)

- **Read the diff, not the reports:** always the main logic (services, components, data
  scripts); schema boilerplate and tests by judgement. Say what you skipped and why.
- **Look yourself** at 3–6 worst-case screenshots (the densest area, the phone, the longest
  language, dark). Re-check what QA flagged or could not see.
- **Fixes:** small ones inline. Larger ones go back to Sonnet as a task under "Added after QA"
  or "Added after review" in the local plan; then QA re-runs only the affected checks. A fix that
  changes a decision (behaviour, data, UX) edits the spec first, then gets its task.
- **Spec matches the build:** before the go-ahead, the spec's decisions and rules describe what the
  diff does, and its status line says built. No plan file in the diff.
- A mistake that could recur goes into the relevant skill.

### 5 · PR and CI

The checkout may be shared with other sessions: run `git status` before branching or
committing, commit only your own files, and never switch branches with someone else's
uncommitted changes in the tree (they move with you); do branch work in a worktree instead.
Commit in logical steps, open the PR with the body the feature's skill asks for, and turn on
Auto-fix. Merge only on the owner's word: "merge it if green" covers that PR, data PRs
included (owner, 2026-12-03); then **`npm run land -- <PR>`** does the rest in one step: waits for
the checks, merges the commit they passed on, fast-forwards the root checkout's `main` when it is clean, waits for
the Pages deploy, removes the PR's worktree and deletes the branch. Run it in the background, and never merge by hand instead:
a session that goes on with more batches in the same worktree adds `--keep`. Without `--keep` your shell's folder
is gone afterwards, so do the close-out steps below first.
If auto mode blocks Auto-fix or the merge, do not retry or work around it: hand it to the owner.

### Close-out

When the owner says to land and close, or asks whether anything is left (owner, 2026-12-30), in this order:
1. `git status --short` and `git log origin/main..HEAD`: commit what is useful, name what is not.
2. What would be lost with the session: an undecided idea or question goes to the backlog or project memory, a helper
   script worth keeping into `scripts/`, plans and outputs in `.cache/` only if someone will need them.
3. `npm run land -- <PR>`; report its merge and deploy lines.
4. Say in a few lines what is left and where it is recorded, then archive the session if the owner asked for that.

`.agents/` is another tool's copy of these skills, ignored by git: not yours to read, compare or commit.

## Long jobs and shared checkouts

- **Work in your own worktree** (`git worktree add .claude/worktrees/<feature> -b <branch>`), never
  in the shared root checkout: other sessions switch its branch (2026-12-15: four commits of a
  feature landed on local `main`). Check `git branch --show-current` before each commit.
- **Keep resumable state in `.cache/`**, not the scratchpad: a status table at the top of the local
  plan (step, state, where its output is), updated after every step; subagents' outputs written
  or copied there. Name that folder in the brief as the one place a "don't edit the repo"
  subagent may write.
- Parallel research agents share the Commons API's rate limit: give them the scripts (`npm run
  photo`, `photos:find`; they back off on 429), and say in the brief "no helper scripts of your own".
- **Previewing a worktree:** `preview_start` reads the root checkout's `.claude/launch.json` (not
  committed, shared). Add one entry named after the branch, `npm --prefix <worktree> run dev --
  --port <free port> --strictPort`, and remove it when the preview stops.
- **Before you delete or reset anything in the root checkout**, check other sessions' uncommitted
  work there (`git status`); keep it in a named stash plus a patch in `.cache/backup/`.

## Token rules

- **A subagent costs ~90k tokens before it starts.** Delegate only work bigger than that, or
  parallel work that saves real time; small edits stay inline (a 4-file Haiku edit: 110k vs
  ~10k inline).
- Brief subagents with `file:line` pointers, the copied contracts and the scratchpad path, never
  "explore the repo". Ask for short reports, never file dumps.
- Screenshots cost tokens: QA looks at all of its own, Opus at a handful.
- A failed task gets one retry with the error, then Opus takes it back or re-specs it.
- No reviewer for small work; no full matrix after a one-line fix.
