#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { program } from "commander";

import { intro } from "./intro.ts";
import { listDirectoryContents } from "./directory.ts";

const packageJson = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8")
) as { version: string };

program
  .version(packageJson.version, "-v, --version")
  .parse(process.argv);

intro();
await listDirectoryContents();
