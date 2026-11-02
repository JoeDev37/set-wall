#!/usr/bin/env node

import { intro } from "./intro.ts";
import { listDirectoryContents } from "./directory.ts";

intro();
await listDirectoryContents();
