---
name: ai-sdlc
description: The team's delivery process for this repo — spec (Opus, with the ux-expert, geoguessr-pro and add-country skills), owner gate, implementation (Sonnet and Haiku), QA (Sonnet, browser and phone), review (Opus), PR and CI. Says which model does each stage, which skills are mandatory, the gates, and how to keep token spend down without losing quality. Use at the start of any feature, new country, new study content or multi-file change, and whenever deciding which model or subagent should do a piece of work.
---

# AI SDLC: who does what, and when

Deciding is expensive: the strongest model does it once, in writing. Typing it in and checking
it are cheap. The process stops two failures seen in practice: a cheap model guessing at an open
question, and QA reporting "pass" on a check that cannot see the problem.

## Full process or light path

- **Full:** a new country, new study content or set, new UI behaviour, or a change to more than
  ~3 files or to other countries' behaviour.
- **Light:** a one-file fix, a copy or data correction, a skill or doc edit. Done inline, checks
  run, PR opened; no spec, no subagents (see Token rules).

## Stages

| # | Stage | Model | Mandatory skills | Output |
|---|---|---|---|---|
| 1 | Spec | Opus | `ux-expert` for anything players see; `geoguessr-pro` for new learnable content and as reviewer of every new-country spec; `add-country` for a country | Design spec or `RESEARCH.md`, then the plan (`implementation-spec`) |
| A | Gate | owner | — | Approval of the decisions that are theirs |
| 2 | Implementation | Sonnet, Haiku | `implementation-spec` | Code, data, docs; no commits |
| 3 | QA | Sonnet | `ux-expert` routine, the plan's Gates | One-page report with screenshot paths |
| 4 | Review | Opus | `review-agent-pr` for other agents' PRs | Fix tasks, or the go-ahead |
| 5 | PR and CI | the session | the feature's skill for the PR body | PR with Auto-fix on |

### 1 · Spec (Opus)

- Load skills inline: a skill is instructions, not a worker. Settle every question; ask the
  owner theirs (scope, UX trade-offs, licences, dependencies, interface wording).
- **Spec review** (a new country or a large spec): one fresh-context reviewer, one-page answer.
  - Use Opus for judgement (the `geoguessr-pro` review of a country) and Sonnet for
    completeness (names in the contracts, done-when commands).
  - Brief it with the sources already read and the claims to check. Facts from sources it
    cannot reach (Plonk It needs a browser) go in as author-read.
- `ux-expert` writes QA's screen checklist: states, widths, languages, density risks.

### A · Owner gate

Implementation starts only after the owner approves the spec or their decisions. If you ask one
decision and assume the rest, say so in the question; never record an approval the owner did not
see. When the owner says to pause after the spec, stop there.

### 2 · Implementation

Follow `implementation-spec`. Judgement that looks like typing stays with Opus: geography,
sources, data selection, tips, Belarusian and Russian wording. A few lines Opus already has in
context are done inline. Parallel tasks only when their files do not overlap.

### 3 · QA (Sonnet)

- **Run:** `typecheck`, `lint`, `test`, `validate:data`, `build`, then `smoke` on all countries
  with `--compare` against a `main` snapshot, plus `--shots` for the changed country.
- **Shoot:** `smoke --shots` covers every set × language × width. Playwright adds the brief's
  shot list: the 8–10 risky screens in the states the change affects, always including the
  densest area, the phone layout, the longest language, dark, and the smallest units tapped.
- **Look at every screenshot you report on**, or list the ones you did not.
- **For each automated check, say what it cannot detect** (e.g. `smoke --compare` reads
  `display`, so an opacity-hidden or overlapping label passes).
- **A probe that finds nothing proves nothing** until it has found a known case (an overlap
  probe with a wrong selector reports "no overlaps").
- Keep the `main` snapshot and the Playwright script in the scratchpad for the re-check.
- Report in one page: pass or fail per command, findings each with a screenshot, what was not
  checked. Fix nothing.

### 4 · Review (Opus)

- **Read the diff, not the reports:** always the main logic (services, components, data
  scripts); schema boilerplate and tests by judgement. Say what you skipped and why.
- **Look yourself** at 3–6 worst-case screenshots (the densest area, the phone, the longest
  language, dark). Re-check what QA flagged or could not see.
- **Fixes:** small ones inline. Larger ones go back to Sonnet as a task under "Added after QA"
  or "Added after review" in the plan; then QA re-runs only the affected checks.
- A mistake that could recur goes into the relevant skill.

### 5 · PR and CI

Commit in logical steps, open the PR with the body the feature's skill asks for, and turn on
Auto-fix. Merge only on the owner's word: "merge it if green" covers that PR, data PRs
included (owner, 2026-12-03). If auto mode blocks
Auto-fix or the merge, do not retry or work around it: hand it to the owner.

## Token rules

- **A subagent costs ~90k tokens before it starts.** Delegate only work bigger than that, or
  parallel work that saves real time; small edits stay inline (a 4-file Haiku edit: 110k vs
  ~10k inline).
- Brief subagents with `file:line` pointers, the copied contracts and the scratchpad path, never
  "explore the repo". Ask for short reports, never file dumps.
- Screenshots cost tokens: QA looks at all of its own, Opus at a handful.
- A failed task gets one retry with the error, then Opus takes it back or re-specs it.
- No reviewer for small work; no full matrix after a one-line fix.
