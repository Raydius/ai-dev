import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

export interface FileMapping {
  source: string;
  destination: string;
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

  // Scan agents/*.md
  const agentsDir = path.join(templateDir, "agents");
  if (fs.existsSync(agentsDir)) {
    for (const file of fs.readdirSync(agentsDir)) {
      if (file.endsWith(".md")) {
        mappings.push({
          source: path.join(agentsDir, file),
          destination: path.join(targetDir, ".claude", "agents", file),
        });
      }
    }
  }

  // Scan skills/*.md
  const skillsDir = path.join(templateDir, "skills");
  if (fs.existsSync(skillsDir)) {
    for (const file of fs.readdirSync(skillsDir)) {
      if (file.endsWith(".md")) {
        mappings.push({
          source: path.join(skillsDir, file),
          destination: path.join(targetDir, ".claude", "skills", file),
        });
      }
    }
  }

  // CLAUDE.md → project root
  const claudeMd = path.join(templateDir, "CLAUDE.md");
  if (fs.existsSync(claudeMd)) {
    mappings.push({
      source: claudeMd,
      destination: path.join(targetDir, "CLAUDE.md"),
    });
  }

  // settings.json → .claude/settings.json
  const settingsJson = path.join(templateDir, "settings.json");
  if (fs.existsSync(settingsJson)) {
    mappings.push({
      source: settingsJson,
      destination: path.join(targetDir, ".claude", "settings.json"),
    });
  }

  return mappings;
}
