# Project Overview

<!-- Describe your project here -->

# Architecture

<!-- Describe the project architecture and key components.

     For any subsystem with non-obvious constraints, prefer the
     invariant + tripwire pattern: state the durable rule here in one
     or two sentences, then point at the full write-up with
     "MUST consult docs/<topic>.md". The agents below are instructed
     to follow these pointers before touching a flagged subsystem. -->

# Conventions

<!-- List coding conventions, naming patterns, and style guidelines.

     Call out BINDING constraints explicitly (mandatory choke-points,
     destructive upstream APIs, import-layering rules). The task-writer
     quotes these inline in any task that touches them. -->

# Development

<!-- Commands for building, testing, and running the project. The
     task-runner uses these as its verification floor — name them
     explicitly, e.g.:

     - Dev server: `make dev` (or `pnpm dev`, …)
     - Typecheck:  `…`
     - Lint:       `…`
     - Tests:      `…`
-->

# Agent workflow

This project uses a documented investigation → task → QA pipeline driven by
three agents and three slash commands:

- **`/inv <bug or change request>`** → the **task-writer** agent investigates
  the root cause, assesses blast radius, gets the plan peer-reviewed, and
  writes an investigation plus implementation tasks. It writes documents,
  never application code.
- **`/run <inv-NNN | task-NNN>`** → the **task-runner** agent implements a
  task file step-by-step with verification at each step, then moves it to
  pending QA.
- **`/qa <inv-NNN | task-NNN>`** → the **task-closer** agent audits completed
  work (implemented, reachable, tested, optimal) before it graduates to
  completed. The **bomb-squad** agent supports investigations by hunting
  latent defects that share a root cause.

## Backlog lifecycle

Artifacts live under `docs/TODO/` and move through four stages as a unit:

```
docs/TODO/backlog/ → pending_qa/ → completed/ → archived/
        (each containing investigations/ and tasks/)
```

- Investigations: `INV-###_{LOW|MEDIUM|HIGH|CRITICAL}_{TAG}_{title}.md`
- Tasks: `TASK-###_{STATUS}_{TAG}_{title}.md` with status
  `PLANNED | IN-PROGRESS | BLOCKED | DONE | FAIL | SUPERSEDED | CANCELLED | OBSOLETE`
  (status appears in BOTH frontmatter and filename, always in lockstep)
- Templates: `docs/TODO/backlog/investigations/_TEMPLATE.md` and
  `docs/TODO/backlog/tasks/_TEMPLATE.md`

## Subsystem tags

<!-- Customize this tag set for your project; the agents fall back to this
     default when no list is defined here. -->

`APP` (application code) · `API` (services/backend) · `DEVENV` (dev loop) ·
`INFRA` (deploy/runtime) · `SHARED` (cross-cutting libraries/types) ·
`DOCS` (docs-only) · `OTHER`
