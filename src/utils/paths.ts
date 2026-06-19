import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

export interface FileMapping {
  source: string;
  destination: string;
}

interface TemplateMappingDef {
  source: string;
  destination: string;
  pattern?: "*.md" | "**";
}

/**
 * Template mapping definitions.
 * Each entry maps a template source to its install destination.
 * Edit this array to add/remove/change template mappings.
 */
const TEMPLATE_MAPPINGS: TemplateMappingDef[] = [
  // Agents: templates/agents/*.md → .claude/agents/*.md
  { source: "agents", destination: ".claude/agents", pattern: "*.md" },

  // Skills: templates/skills/<name>/SKILL.md → .claude/skills/<name>/SKILL.md
  // Skills live in per-skill subdirectories, so this must be a recursive
  // copy — a flat "*.md" scan matches nothing and silently installs no skills.
  { source: "skills", destination: ".claude/skills", pattern: "**" },

  // Backlog: templates/backlog/** → docs/TODO/backlog/**
  { source: "backlog", destination: "docs/TODO/backlog", pattern: "**" },

  // Single-file mappings
  { source: "CLAUDE.md", destination: "CLAUDE.md" },
  { source: "settings.json", destination: ".claude/settings.json" },
];

function walkDirRecursive(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDirRecursive(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

export function resolveTemplatePath(): string {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  // From dist/utils/paths.js → up two levels to package root → templates/
  return path.resolve(__dirname, "..", "..", "templates");
}

export function resolveTargetPaths(
  templateDir: string,
  targetDir: string
): FileMapping[] {
  const mappings: FileMapping[] = [];

  for (const def of TEMPLATE_MAPPINGS) {
    const sourcePath = path.join(templateDir, def.source);

    if (!fs.existsSync(sourcePath)) continue;

    if (!def.pattern) {
      // Single-file mapping
      mappings.push({
        source: sourcePath,
        destination: path.join(targetDir, def.destination),
      });
    } else if (def.pattern === "*.md") {
      // Flat scan for .md files
      for (const file of fs.readdirSync(sourcePath)) {
        if (file.endsWith(".md")) {
          mappings.push({
            source: path.join(sourcePath, file),
            destination: path.join(targetDir, def.destination, file),
          });
        }
      }
    } else if (def.pattern === "**") {
      // Recursive copy preserving directory structure
      for (const filePath of walkDirRecursive(sourcePath)) {
        const relPath = path.relative(sourcePath, filePath);
        mappings.push({
          source: filePath,
          destination: path.join(targetDir, def.destination, relPath),
        });
      }
    }
  }

  return mappings;
}
