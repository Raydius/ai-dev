---
id: TASK-XXX
title: ''
investigation: INV-XXX # source investigation that spawned this task
status: PLANNED # PLANNED | IN-PROGRESS | BLOCKED | DONE | FAIL | SUPERSEDED | CANCELLED | OBSOLETE
priority: medium # critical | high | medium | low
blocked_by: [] # e.g. [TASK-001] if this depends on another task
date_created: YYYY-MM-DD
date_completed:
files: # primary files/modules this task touches
  - ''
---

<!--
  TASK TEMPLATE

  A single, self-contained unit of work spawned from an investigation.
  A developer should be able to implement this task by reading ONLY
  this file — no additional context should be needed.

  However, the `investigation` field links back to the full strategic
  analysis for anyone who wants the deeper "why".

  When complete: set status to `DONE`, fill `date_completed`, rename
  the file's status segment, and move into `docs/TODO/pending_qa/tasks/`
  for QA review.
-->

## What

<!-- 1-3 sentences: what this task accomplishes. Be specific about
     the change, not vague.
       ❌ "Fix cache timing"
       ✅ "Move the optimistic cache patch into the mutation's `onMutate`
           callback so it runs before the auth refresh middleware fires" -->

## Why

<!-- Brief context connecting this task to the root cause. Reference
     the investigation for full details. -->

See [INV-XXX](../investigations/INV-XXX_description.md).

## Implementation Steps

<!-- Ordered, checkable steps. Each step should:
     - Be a single completable unit of work
     - Name the specific file(s) or module(s) touched
     - State what the step accomplishes
     - Include how to verify it worked

     Order: dependencies first, then dependents, refactoring before
     feature work, tests last. -->

- [ ] 1.
- [ ] 2.
- [ ] 3.

## Browser Verification (web UI tasks)

<!--
  REQUIRED for any task that touches web UI / user-facing pages.
  Skip this section ONLY for tasks that have zero UI impact (pure
  backend, infra, schema, config changes with no UI consumer).

  Steps:
  1. Ensure the dev server is running (start it if not).
  2. Navigate to the affected page(s).
  3. Verify the page renders without errors (no red console).
  4. Exercise the specific feature changed by this task.
  5. Take a screenshot or accessibility snapshot as evidence.
  6. If ANY runtime error occurs, the task is NOT done — fix it first.

  Browser testing catches: import errors, hydration mismatches,
  wrong API endpoints, missing dependencies, layout breaks, and
  feature regressions that static analysis cannot detect.
-->

- [ ] Dev server started and affected page(s) loaded without errors
- [ ] Changed feature exercised (clicked buttons, verified data displays, etc.)
- [ ] Screenshot or snapshot taken as evidence

## Done When

<!-- Clear, measurable completion criteria. No ambiguity about whether
     this task is finished. -->

- [ ]
