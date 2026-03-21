import fs from "fs";
import path from "path";
import type { FileMapping } from "./paths.js";

const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const RESET = "\x1b[0m";

export interface CopyOptions {
  force: boolean;
  dryRun: boolean;
}

export function copyTemplates(
  mappings: FileMapping[],
  options: CopyOptions
): void {
  const prefix = options.dryRun ? "[dry-run] " : "";
  let created = 0;
  let skipped = 0;
  let overwritten = 0;

  for (const { source, destination } of mappings) {
    const relPath = path.relative(process.cwd(), destination);
    const exists = fs.existsSync(destination);

    if (exists && !options.force) {
      console.log(
        `${YELLOW}${prefix}SKIP${RESET} ${relPath} (already exists, use --force to overwrite)`
      );
      skipped++;
      continue;
    }

    if (exists && options.force) {
      if (!options.dryRun) {
        fs.copyFileSync(source, destination);
      }
      console.log(`${YELLOW}${prefix}OVERWRITE${RESET} ${relPath}`);
      overwritten++;
      continue;
    }

    if (!options.dryRun) {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(source, destination);
    }
    console.log(`${GREEN}${prefix}CREATE${RESET} ${relPath}`);
    created++;
  }

  console.log(
    `\n${prefix}Done: ${created} created, ${skipped} skipped, ${overwritten} overwritten`
  );
}
