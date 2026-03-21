# ai-dev

A CLI tool that scaffolds [Claude Code](https://docs.anthropic.com/en/docs/claude-code) agent definitions, skill definitions, and configuration files into your projects.

## Installation

```bash
pnpm install -g ai-dev
```

Or run directly with:

```bash
pnpx ai-dev install
```

## Usage

Navigate to your project root and run:

```bash
ai-dev install
```

This copies the bundled templates into your project:

```
your-project/
├── CLAUDE.md                   # Project conventions for Claude
└── .claude/
    ├── settings.json           # Claude Code settings
    ├── agents/                 # Agent definitions
    │   └── *.md
    └── skills/                 # Skill definitions (slash commands)
        └── *.md
```

### Options

| Flag | Description |
|------|-------------|
| `-f, --force` | Overwrite existing files |
| `-t, --target <path>` | Target directory (defaults to current directory) |
| `--dry-run` | Preview changes without writing files |

### Examples

```bash
# Preview what would be installed
ai-dev install --dry-run

# Install into a specific directory
ai-dev install --target ./my-project

# Overwrite existing files
ai-dev install --force
```

## Adding Templates

Place your own definitions in the `templates/` directory:

- `templates/agents/*.md` — Agent definitions
- `templates/skills/*.md` — Skill definitions
- `templates/CLAUDE.md` — Base CLAUDE.md
- `templates/settings.json` — Default settings

Any `.md` files added to `templates/agents/` or `templates/skills/` are automatically included in `install` — no code changes required.

## Development

```bash
# Install dependencies
pnpm install

# Build
pnpm run build

# Watch mode
pnpm run dev

# Link globally for local testing
pnpm link --global
```

## License

MIT
