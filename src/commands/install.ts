import type { Command } from "commander";
import { resolveTemplatePath, resolveTargetPaths } from "../utils/paths.js";
import { copyTemplates } from "../utils/copy.js";

export function registerInstallCommand(program: Command): void {
  program
    .command("install")
    .description(
      "Install Claude agent/skill templates into the current project"
    )
    .option("-f, --force", "Overwrite existing files", false)
    .option("-t, --target <path>", "Target project directory", process.cwd())
    .option("--dry-run", "Show what would be done without doing it", false)
    .action((options) => {
      const templateDir = resolveTemplatePath();
      const mappings = resolveTargetPaths(templateDir, options.target);

      if (mappings.length === 0) {
        console.log("No templates found to install.");
        return;
      }

      copyTemplates(mappings, {
        force: options.force,
        dryRun: options.dryRun,
      });
    });
}
