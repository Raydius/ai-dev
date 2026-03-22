---
id: INV-XXX
title: ''
reported_bug: ''
date: YYYY-MM-DD
source_evolution: # EVO-XXX if this investigation was created based on a recommendation from an EVO report
status: active # active | tasks-created | superseded
superseded_by: # INV-XXX if this investigation was replaced
tasks_spawned: [] # e.g. [TASK-001, TASK-002]
gemini_reviewed: false
root_cause_category: '' # wrong-mental-model | architectural-shortcoming | order-of-operations | missing-edge-case | wrong-abstraction | silent-failure
affects: # high-level systems impacted
  - ''
---

<!--
  INVESTIGATION TEMPLATE

  This document captures the full strategic analysis of a bug report.
  It follows the task-writer's Steps 1–5 and serves as the permanent
  record of WHY a problem exists, what else it touches, and how to
  fix it holistically.

  Tasks spawned from this investigation live in ../tasks/ and link
  back here via their `investigation` frontmatter field.

  Do NOT delete completed investigations — move them to archive/.
  They are institutional knowledge the task-writer's memory references.
-->

## Bug Report

### Observed Behavior

<!-- What is the negative or incomplete experience that needs addressing?

     Fully capture the detrimental user experience: slow performance,
     inaccurate gameplay, etc.

     What actually happened during interactive testing. Be specific about
     the game state: cards played, relics held, enemy state, ascension level, etc. -->

### Expected Behavior

<!-- What the real Slay the Spire game does in this situation.
     Cite sources if you looked anything up (wiki, game code, video). -->

### Reproduction Context

<!-- Deterministic or conditional? Which characters, ascension levels,
     or game states trigger this? -->

---

## Root Cause Analysis

**Category:** <!-- one of: wrong-mental-model | architectural-shortcoming | order-of-operations | missing-edge-case | wrong-abstraction | silent-failure -->

### Diagnosis

<!-- The deep "why" — not just what's broken, but the conceptual or
     architectural error that made this bug possible. Name specific files,
     functions, data structures. Explain the reasoning, not just the conclusion. -->

### Diagnostic Questions Considered

<!-- Which of the standard diagnostic questions from the task-writer workflow
     were relevant? What did you reason through? Keep this brief but show your work. -->

- **Wrong mental model?**
- **Architectural shortcoming?**
- **Incorrect order of operations?**
- **Missing edge case?**
- **Wrong abstraction?**
- **Silent failure?**

---

## Blast Radius

<!-- Every area affected by the same root cause. There is always at least one
     beyond the reported bug. List them with a brief explanation of HOW each
     is affected. Think across: cards, relics, potions, powers, enemies, events,
     characters, ascension levels, combat vs out-of-combat. -->

1. **[Area]** — [How it's affected by the same root cause]
2. **[Area]** — [How it's affected by the same root cause]
3. **[Area]** — [How it's affected by the same root cause]

---

## UX / Requirements Specification

<!--
  CONDITIONAL SECTION — include when the user provided design decisions,
  behavioral specifications, UX requirements, or explicit rejections during
  the conversation that launched this investigation.

  This section is the SOURCE OF TRUTH for user-facing design. The Holistic
  Solution section covers architecture and implementation. This section covers
  what the user sees and how it behaves. Tasks must reproduce the content here
  exactly — the task-runner must not need to invent any user-facing text.

  Delete this section (including the heading) if the investigation is purely
  internal with no user-facing changes.
-->

### Purpose

<!-- What is the user trying to accomplish? Frame from the user's perspective,
     not the implementation. -->

### User-Stated Design Decisions

<!-- Every design decision the user provided, with their rationale.
     These are requirements, not suggestions.

     Example:
     - **Per-phase handler dropdowns** — each game phase gets its own handler
       selector because the user needs to isolate which phase is failing.
     - **"AlphaZero (instinct)" not "Neural Network (single forward pass)"** —
       named by the training pipeline stage it validates, not the implementation. -->

1. **[Decision]** — [Rationale]

### Display Labels and Option Values

<!-- Exact user-facing strings. The task-runner copies these verbatim.
     Use code blocks for option dicts, exact label text, descriptions, etc. -->

### Behavioral Specifications

<!-- What happens when X? What's disabled when Y? What's visible when Z?
     Capture every conditional behavior the user specified. -->

### Explicit Rejections

<!-- What the user said NOT to do, and why. These prevent regression.

     Example:
     - Do NOT use a single engine dropdown — it hides which phase is failing.
     - Do NOT show filenames as checkpoint labels — meaningless to the user. -->

---

## Holistic Solution

<!-- A unified fix strategy that addresses the OBSERVED BEHAVIOR from above
     AND every blast radius item. This is not a list of independent fixes —
     it's a coherent plan where changes reinforce each other. Reference
     specific files, functions, classes, data structures. -->

### Approach

### Expected Outcomes

<!-- For each blast radius item, what does "fixed" look like? -->

### Risks and Tradeoffs

<!-- What could go wrong with this approach? What are you trading off? -->

---

## Gemini Review

**Reviewed:** <!-- yes | no -->
**Date:**

### Gemini's Feedback

<!-- Paste or summarize Gemini's response to the three validation questions:
     1. Is there a better approach to fixing the root cause?
     2. Did I miss any affected areas in the blast radius?
     3. Are there any risks or edge cases my plan doesn't account for? -->

### Revisions Made

<!-- What changed in the solution as a result of Gemini's input?
     If nothing changed, explain why the original plan held up. -->

---

## Game Documentation Updates

<!-- Did this investigation reveal incorrect or missing game mechanic
     documentation in docs/GAME/? List files updated. -->

- [ ] No updates needed
- [ ] Updated: <!-- list files -->
