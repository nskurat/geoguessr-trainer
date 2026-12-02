---
name: ai-sdlc
description: The team's delivery process for this repo — spec (Opus, with the ux-expert, geoguessr-pro and add-country skills), owner gate, implementation (Sonnet and Haiku), QA (Sonnet, browser and phone), review (Opus), PR and CI. Says which model does each stage, which skills are mandatory, the gates, and how to keep token spend down without losing quality. Use at the start of any feature, new country, new study content or multi-file change, and whenever deciding which model or subagent should do a piece of work.
---

# AI SDLC: who does what, and when

Deciding is expensive and must be done once, by the strongest model, in writing. Typing it in
and checking it are cheap. The process exists to stop two failures seen in practice: a cheap
model guessing at an open question, and a QA pass reporting "pass" on a check that cannot see
the problem.

## Full process or light path

- **Full process:** a new country, new study content or a new set, new UI behaviour, or any
  change touching more than ~3 files or other countries' behaviour.
- **Light path:** a one-file fix, a copy or data correction, a skill or doc edit. The current
  session does it inline, runs the checks and opens a PR. No spec, no subagents: a subagent
  starts cold (it reads `AGENTS.md` and its files again; 90–110k tokens per task in the
  Thailand run), so it costs more than small work.

## Stages

| # | Stage | Model | Mandatory skills | Output |
|---|---|---|---|---|
| 1 | Spec | Opus | `ux-expert` for anything players see; `geoguessr-pro` for new learnable content and as reviewer of every new-country spec; `add-country` for a country | Design spec or `RESEARCH.md`, then the plan (`implementation-spec`) |
| A | Gate | owner | — | Approval of the decisions that are theirs |
| 2 | Implementation | Sonnet, Haiku | `implementation-spec` (tasks, dispatch) | Code, data, docs; no commits |
| 3 | QA | Sonnet | `ux-expert` routine, the plan's Gates | A one-page report with screenshot paths |
| 4 | Review | Opus | `review-agent-pr` for PRs from other agents | Fix tasks, or the go-ahead |
| 5 | PR and CI | the session | the feature's skill for the PR body | PR with Auto-fix on |

### 1 · Spec (Opus)

- Load the skills **inline** in the Opus session: a skill is instructions, not a worker, so
  using it costs no extra agent. Settle every question; list the owner's questions (scope, UX
  trade-offs, licences, new dependencies, interface wording) and ask them.
- **Spec review:** for a new country or a large spec, one fresh-context reviewer with a short
  brief and a one-page answer. Use Opus for judgment, e.g. the `geoguessr-pro` review of a
  country brief: do the sets, question kinds, meta and tips make sense for players. Use Sonnet
  for completeness: is every name in the contracts, and does every task have done-when
  commands. Skip the review for small specs.
- **Reviewer brief:** the sources already read and the claims to check; facts from sources it
  cannot reach (Plonk It needs a browser) go in as author-read.
- `ux-expert` writes the screen checklist QA will use: states, widths, languages, and density
  risks such as many small units or long names.

### A · Owner gate

Implementation starts only after the owner has approved the spec, or the decisions that are
theirs. If you ask one decision and assume the rest, say so in the question; never record an
approval the owner did not see. When the owner says to pause after the spec, stop there.

### 2 · Implementation (Sonnet and Haiku)

Follow `implementation-spec` §3–4. In addition:
- Judgment work that looks like typing stays with Opus: geography and sources, data
  selection, tips, Belarusian and Russian wording.
- **Haiku:** batch every mechanical edit into one task with exact old and new strings, and ask
  for as few tool calls as possible. In the Thailand run a four-file Haiku edit made 18 calls
  and used more tokens than a Sonnet script task.
- Edits of a few lines that Opus already has in context are done inline.
- Run tasks in parallel only when their files do not overlap.

### 3 · QA (Sonnet)

Every run, at minimum:
- `typecheck`, `lint`, `test`, `validate:data` and `build`;
- `npm run smoke` for all countries, plus `--shots` for the changed one;
- Playwright at 1280 and 390 px, light and dark, every language, in the states the change
  affects;
- hit targets on the smallest units, label density, and the phone layout.

Rules:
- **Look at every screenshot you report on, or list the ones you did not look at.** A
  screenshot nobody looked at is not a check.
- **For each automated check, say what it cannot detect.** For example, `smoke --compare`
  reads `display`, so a label hidden with `opacity` passes unseen.
- **Shot list:** the brief names the 8–10 risky screens (densest area, phone, longest language,
  dark, new UI); `smoke --shots` covers the matrix.
- Keep the `main` smoke snapshot and the Playwright script in the scratchpad for the re-check.
- Report in one page: pass or fail per command, screenshot paths, and findings, each with its
  screenshot. Do not fix anything.

### 4 · Review (Opus)

- Read the diff, not the reports: always the main logic (services, components, data scripts);
  schema boilerplate and tests by judgement. Say what you skipped and why.
- Look yourself at 3–6 screenshots chosen as the worst cases: the densest area, the phone,
  the longest language, dark mode.
- Re-check anything QA flagged or could not see.
- Fix small things inline. Larger fixes go back to Sonnet as a new task, appended to the
  plan under "Added after QA" or "Added after review", so the record shows what review
  caught. Then QA re-runs only the affected checks, not the whole matrix.
- When a mistake could recur, add it to the relevant skill.

### 5 · PR and CI

Commit in logical steps, open the PR with the body the feature's skill asks for, and turn on
Auto-fix. Merge only on the owner's word: a "merge it if green" covers that PR. If auto mode
blocks Auto-fix or the merge, do not retry or work around it: hand it to the owner.

## Token rules

- **A subagent costs ~90k tokens before it starts.** Delegate only work bigger than that, or
  parallel work that saves real time; small edits stay inline (a 4-file Haiku edit: 110k vs
  ~10k inline).
- Subagents start cold: give them `file:line` pointers, copy the contracts into the prompt,
  give the scratchpad path, and never say "explore the repo".
- Their reports land in Opus's context: ask for short reports, never file dumps.
- Screenshots cost tokens: QA looks at all of them, Opus at a handful.
- A failed task gets one retry with the error. After that, Opus takes it back or re-specs it.
- Never spawn a reviewer for small work, and never re-run the full matrix after a one-line fix.
