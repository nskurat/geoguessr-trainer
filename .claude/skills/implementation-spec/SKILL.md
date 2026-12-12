---
name: implementation-spec
description: Plan a feature with the strongest model (Opus) as a local implementation plan (from a committed spec) that cheaper models (Sonnet for code, Haiku for mechanical edits and checks) can execute task by task with little context and no re-deciding — exact interfaces, file-by-file tasks with model, inputs, done-when commands and known pitfalls; then dispatch the tasks to subagents and review the result. Use when asked to spec, plan or build a feature or a multi-file change, or when an approved design spec needs an implementation plan.
---

# Implementation spec: plan with Opus, build with Sonnet and Haiku

Opus decides once, in writing (interfaces, data, pitfalls), so Sonnet and Haiku can type it in
without re-reading the codebase or re-deciding. Every task becomes a short, closed, checkable
job. This skill is the plan (end of `ai-sdlc` stage 1) and the dispatch (stage 2); QA and review
follow `ai-sdlc`.

**Two documents, two homes:**
- **The spec is committed and holds every decision:** `docs/specs/<feature>.md`, or a country's
  `RESEARCH.md`. What the owner approves and what a later change must keep.
- **The plan is local and never committed:** `.cache/plans/<feature>.md` (`.cache/` is git-ignored)
  in the checkout where the work runs. How, in which order and by whom: tasks, contracts, pitfalls,
  gates. It dies with the checkout; resume a paused feature in the same checkout, or rebuild the
  plan from the spec.

**Decision first, then task.** A plan never decides. Anything the owner, a reviewer or a later
change would want to know (behaviour, data, UX, a rejected alternative, a rule, an owner answer)
goes into the spec first; the plan's tasks then point at it (`spec §3`). Names that only the code
needs (a helper, a test file) stay in the plan, since the code becomes their record.

## 1. Before writing (Opus)

1. Read `AGENTS.md`, `docs/backlog.md`, the spec, and the code the feature touches. No spec yet
   (a multi-file change without a design stage): write a short one first (`ai-sdlc` stage 1 gives
   its shape). Run `npm test` and note the count so tasks can say "N + k tests".
2. Settle every open question in the spec (the owner's go to the gate): a question left open
   becomes a cheap model guessing.
3. Spike anything uncertain (an algorithm, a library, a browser behaviour) before writing tasks
   around it.

## 2. What the plan contains

Keep it short: exact facts, not explanations a reader could derive, and no decisions (they are in
the spec).

- **Spec pointer:** the spec's path and the sections each task implements; copy into the
  subagent header only the lines a task needs.
- **Contracts:** the exact types, function signatures, file names, JSON shapes, settings
  fields, i18n keys **with their text in every language**, DOM ids, CSS tokens and class
  names. Implementers copy them; they do not invent names.
- **Patterns to copy:** point to an existing example by `file:line` ("validate like
  `LocatorSchema`, `services/country/schema.ts:217`") instead of describing it.
- **Known pitfalls:** traps you found or expect, each with the fix. Examples from this repo:
  - SVG outline paths may start with a relative `m`, so they cannot be joined into one `d`;
  - an element with `clip-path` is an isolated group, so `mix-blend-mode` must sit on its parent;
  - a Playwright `addInitScript` that writes localStorage runs again on every reload;
  - "hide with `display`" layers still fetch images;
  - `useId` output needs escaping before it goes into `url(#…)`.

  The plan is thrown away, so a pitfall that could hit another feature goes into the relevant
  skill (this list, `add-country`, `ux-expert`) before the PR.
- **Tasks:** see section 3.
- **Gates:** what the owner or Opus must look at before merge, such as alignment on the map,
  wording, licences or performance numbers.

## 3. Tasks: each one a closed job

Write each task so it can be pasted alone into a subagent prompt. A task has:

```markdown
### T3 · <imperative title>  — model: sonnet | haiku · depends on: T1 · parallel with: T4
Read: <the 2–5 files or line ranges it needs; nothing else>
Change: <files to create or edit>
Do:
1. <concrete step with the exact names from Contracts>
2. …
Tests: <the cases as input → expected output, and the test file they go in>
Done when: `npm run typecheck && npm run lint && npx vitest run <file>` pass; <a visible check>
Do not: <files or behaviour to leave alone; no new dependencies; no refactors>
```

Sizing and the choice of model:

| Model | Give it | Never give it |
|---|---|---|
| **Haiku** | Large batches of mechanical edits in one task, exact old and new strings, as few tool calls as possible: i18n keys in three languages, doc pointer lines, JSON entries, renames, running checks, taking screenshots and reporting | Anything that needs a judgment, an unstated name, or maths; any source or confidence mark |
| **Sonnet** | A service plus its unit tests, a component plus its jsdom test, a build script, wiring through hooks, a QA pass with a checklist | Open design questions, geography or licensing judgments, Belarusian or Russian wording |
| **Opus** | The plan, geometry and projection maths, data and sources, wording, the geoguessr-pro and ux-expert judgments, the review | Typing in what the plan already decides |

- Each task touches about 1–4 files and finishes in one sitting. Split anything bigger.
- Put pure logic first (services and tests), then wiring, then the UI, then docs. Mark the
  tasks that can run in parallel: no shared files, no dependency between them.
- Give the test cases yourself. A cheap model writes good code against fixed tests and weak
  tests against vague goals.
- Every task ends with commands that prove it, never "check it works".

## 4. Dispatching (Opus)

- Use the Agent tool with `model: "sonnet"` or `model: "haiku"`. The prompt is a shared header
  plus one task:
  - repo path;
  - "read `AGENTS.md`";
  - the spec lines the task implements, and the Contracts and Known pitfalls sections, copied in;
  - "do not commit; keep the diff to the task's lines (no formatter); report the files changed,
    any deviation from the task, and the command output".
- Sources and confidence marks come only from Opus: never have a cheaper model fill a source
  column.
- Run independent tasks in parallel. Run tasks that touch the same file one after another.
- Keep the scratchpad for screenshots and throwaway scripts. Never let a task write outside
  its Change list.
- On failure, give the same model one retry with the error. If it fails again, take the task
  back or re-spec it: the plan was wrong, not the model.

## 5. Finish

QA and review follow `ai-sdlc` stages 3–4. Record what stays open in `docs/backlog.md`; update
`AGENTS.md` when the layout or commands change.

**Before the PR, check the spec against what was built.** Every "Added after QA" or "Added after
review" task and every deviation a subagent reported: if it changed behaviour, data, UX or a rule,
the spec says so now (with the owner's date if they decided it). Then set the spec's status line
(built, date, PR). The plan stays in `.cache/plans/`; never commit it or copy its tasks into `docs/`.

## Checklist for the plan

- [ ] Every decision is in the committed spec, owner decisions with dates; the plan only points at them.
- [ ] The plan is at `.cache/plans/<feature>.md`, not under `docs/`.
- [ ] Every name an implementer needs is written down: types, files, keys with their text, ids.
- [ ] Each task lists what to read, what to change, its tests, its done-when commands and what
      not to touch.
- [ ] A model is assigned to each task; parallel and dependent tasks are marked.
- [ ] Known pitfalls and gates are listed.
- [ ] The plan is shorter than the code it produces.
