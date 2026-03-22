---
id: TASK-XXX
title: ''
investigation: INV-XXX # source investigation that spawned this task
status: planned # planned | in-progress | blocked | done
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

  When complete: set status to `done`, fill date_completed, and move
  to archive/.
-->

## What

<!-- 1-3 sentences: what this task accomplishes. Be specific about
     the change, not vague ("Fix block timing" ❌  →  "Refactor
     END_OF_TURN hook to resolve powers by priority instead of
     registration order" ✅) -->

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
  MANDATORY for any task that touch web workflows or interfaces.
  Skip this section ONLY for tasks that have zero console UI impact
  (pure C++, pure ML training, pure config changes with no console consumer).

  Steps:
  1. Ensure the web server is running (start it if not)
  2. Navigate to the affected page(s)
  3. Verify the page renders without errors
  4. Exercise the specific feature changed by this task
  5. Take a screenshot or accessibility snapshot as evidence
  6. If ANY runtime error occurs, the task is NOT done — fix it first

  Browser testing catches: import errors, NiceGUI widget crashes,
  wrong API endpoints, missing dependencies, layout breaks, and
  feature regressions that static analysis cannot detect.
-->

- [ ] Console started and affected page(s) loaded without errors
- [ ] Changed feature exercised (clicked buttons, verified data displays, etc.)
- [ ] Screenshot or snapshot taken as evidence

## Done When

<!-- Clear, measurable completion criteria. No ambiguity about whether
     this task is finished. -->

- [ ]
