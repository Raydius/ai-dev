#!/usr/bin/env node
import { Command } from "commander";
import { registerInstallCommand } from "./commands/install.js";

const program = new Command();

program
  .name("ai-dev")
  .description("Deploy Claude agent/skill templates into your project")
  .version("0.1.0");

registerInstallCommand(program);

program.parse();
