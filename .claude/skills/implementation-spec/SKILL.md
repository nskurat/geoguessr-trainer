---
name: implementation-spec
description: Plan a feature with the strongest model (Opus) as an implementation spec that cheaper models (Sonnet for code, Haiku for mechanical edits and checks) can execute task by task with little context and no re-deciding — decisions, exact interfaces, file-by-file tasks with model, inputs, done-when commands and known pitfalls; then dispatch the tasks to subagents and review the result. Use when asked to spec, plan or build a feature or a multi-file change, or when an approved design spec needs an implementation plan.
---

# Implementation spec: plan with Opus, build with Sonnet and Haiku

The expensive part of a feature is **deciding**: what to build, which interfaces, what the
data looks like, what could go wrong. The cheap part is **typing it in**. Opus does the first
once, in writing, so that Sonnet and Haiku can do the second without re-reading the codebase or
re-deciding anything. A good spec makes every task a short, closed, checkable job.

This skill covers the plan (end of stage 1) and the dispatch (stage 2) of the `ai-sdlc`
process; QA (stage 3) and review (stage 4) follow that skill's rules.

The design specs in `docs/specs/` (owner-approved: what and why) stay as they are. This skill
writes the **implementation plan** (how, in which order, by whom) as a final section of the
spec, or as `docs/specs/<feature>-plan.md` when the spec is long.

## 1. Before writing (Opus)

1. Read `AGENTS.md`, `docs/backlog.md`, the design spec if there is one, and the code the
   feature touches. Run `npm test` and note the count so tasks can say "N + k tests".
2. Settle every open question now. Ask the owner the questions that are theirs (scope, UX
   trade-offs, licences, new dependencies, Belarusian wording); decide the rest yourself. A
   question left in the plan becomes a cheap model guessing.
3. Spike anything uncertain (an algorithm, a library, a browser behaviour) before writing
   tasks around it. A plan built on an untested assumption costs more than the spike.

## 2. What the plan contains

Keep it short: decisions and exact facts, not explanations a reader could derive.

- **Decisions:** one line each, with the rejected alternative in a few words so no one
  re-explores it. Include owner decisions with their date.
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
| **Haiku** | Large batches of mechanical edits with every value given: i18n keys in three languages, doc pointer lines, JSON entries, renames, running checks, taking screenshots and reporting | Anything that needs a judgment, an unstated name, or maths; a source, provenance cell or H/M/L mark it did not get word for word |
| **Sonnet** | A service plus its unit tests, a component plus its jsdom test, a build script, wiring a feature through hooks, a review or a QA pass with a checklist | Open design questions, geography or licensing judgments, Belarusian wording |
| **Opus** | The plan, geometry and projection maths, the geoguessr-pro and ux-expert judgments, final review of the whole diff | Typing in what the plan already decides |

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
  - the Contracts and Known pitfalls sections, copied in;
  - "do not commit; report the files changed and the command output";
  - "never run a formatter (the repo has no prettier config) and keep the diff to the lines the
    task changes; report any deviation from the task". A Vietnam task ran prettier and
    re-wrapped five files, which cost the review several repair calls.
- Sources and confidence marks come from Opus, written out in full: never ask a cheaper model to
  fill a "source" column with a plausible value. A Vietnam doc task was told to put
  "skarnik.by" there and so claimed dictionary checks that never happened.
- Run independent tasks in parallel. Run tasks that touch the same file one after another.
- Keep the scratchpad for screenshots and throwaway scripts. Never let a task write outside
  its Change list.
- On failure, give the same model one retry with the error. If it fails again, take the task
  back or re-spec it: the plan was wrong, not the model.

## 5. Review and finish (Opus)

QA and review follow `ai-sdlc` stages 3–4 (every reported screenshot looked at, each check's
blind spots named, Opus views the worst-case shots itself). In short:

1. Read the whole diff, not the reports. Run `npm run typecheck && npm run lint && npm test &&
   npm run validate:data`, then `npm run build && npm run smoke`.
2. With UI changes, look at real screenshots: light and dark, 1280 px and 390 px, every
   language.
3. Optionally ask a Sonnet subagent for an adversarial review and a mobile QA pass, in
   parallel, with the checklist from the plan's Gates.
4. Fix what the reviews confirm. Record what stays open in `docs/backlog.md`. Update
   `AGENTS.md` when the layout or commands change.

## Checklist for the plan

- [ ] No open questions; owner decisions recorded with dates.
- [ ] Every name an implementer needs is written down: types, files, keys with their text, ids.
- [ ] Each task lists what to read, what to change, its tests, its done-when commands and what
      not to touch.
- [ ] A model is assigned to each task; parallel and dependent tasks are marked.
- [ ] Known pitfalls and gates are listed.
- [ ] The plan is shorter than the code it produces.
