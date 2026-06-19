# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`ai-dev` is a CLI tool (`ai-dev install`) that scaffolds a Claude Code agent
pipeline into other projects. The product is the contents of `templates/` —
agent definitions, skill (slash command) definitions, backlog document
templates, a base CLAUDE.md, and settings. The TypeScript under `src/` is a
thin copier (commander CLI) that maps template sources to install
destinations.

## Commands

- Build: `pnpm run build` (tsc → `dist/`)
- Watch: `pnpm run dev`
- Local testing: `pnpm link --global`, then `ai-dev install --dry-run -t <dir>`

There is no test suite; verify mapping/copier changes with
`node dist/index.js install --dry-run --target /tmp/<scratch>` and inspect the
printed plan, then a real install into a scratch dir.

## Install mappings

`src/utils/paths.ts` → `TEMPLATE_MAPPINGS` is the single source of truth:

| Template source         | Destination               | Pattern |
| ----------------------- | ------------------------- | ------- |
| `templates/agents/`     | `.claude/agents/`         | `*.md`  |
| `templates/skills/`     | `.claude/skills/`         | `**` (skills live in per-skill subdirs: `<name>/SKILL.md`) |
| `templates/backlog/`    | `docs/TODO/backlog/`      | `**`    |
| `templates/CLAUDE.md`   | `CLAUDE.md`               | single  |
| `templates/settings.json` | `.claude/settings.json` | single  |

When adding a template family that uses subdirectories, the pattern MUST be
`**` — the flat `*.md` scan does not recurse and silently installs nothing
(this bug shipped once with skills).

## Template authoring conventions

The templates encode an investigation → task → QA pipeline (task-writer →
task-runner → task-closer, with bomb-squad as a supporting analyst). When
editing them:

- **Templates must stay project-agnostic.** No stack names, product names,
  domain examples, or host-specific paths. Anything project-specific belongs
  in the consuming project's CLAUDE.md — the agents are written to read
  contracts (subsystem tags, dev commands, "must consult docs/X" tripwires,
  binding constraints) from there, with documented fallbacks.
- **Agents are outcome contracts, not lockstep procedures.** State what a
  complete artifact contains and the few hard mechanics (naming, number
  reservation, status-in-filename, checkbox gates); leave the how to the
  model. Keep proportional-effort tiering (trivial/standard/systemic) rather
  than mandating every step for every bug. Do not add "think hard" /
  "write out your reasoning" scaffolding or per-step user-confirmation gates —
  subagents have no mid-run user channel; blocked decisions are recorded in
  the artifact and returned.
- **Frontmatter:** every agent carries `model` (default `inherit`), `color`,
  `memory: project`, a `tools:` allowlist (omitting it inherits every MCP
  server's schemas — a recurring token tax), and a 2–3 sentence `description`
  without `<example>` blocks.
- **Artifact contracts are load-bearing.** task-runner and task-closer parse
  what task-writer emits (frontmatter fields, checkbox sections,
  status-in-filename, `tasks_spawned` ↔ `investigation` links). A change to
  `templates/backlog/*_TEMPLATE.md` must stay consistent with all three
  agents and the skills.
- **Hard separation of duties:** task-writer writes documents, never
  application code; task-runner implements, never re-plans; "deferred" is
  never a status (only DONE/FAIL/BLOCKED/OBSOLETE).

## Testing agent-definition changes

Claude Code caches agent definitions at session start — a session that edits
an agent .md cannot validate it by spawning that agent in the same session.
Validate in a fresh session (or `claude -p` in a fresh process) inside a
project that has the templates installed.
