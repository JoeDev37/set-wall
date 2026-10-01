import os from 'node:os';
import path from 'node:path';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';

const configDir = path.join(os.homedir(), '.config', 'set-wall');
const configPath = path.join(configDir, 'config.json');

async function checkPath(targetPath: string): Promise<boolean> {
  try {
    await access(targetPath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function loadConfig() {
  if (!(await checkPath(configPath))) {
    const defaults = { wallpaperDir: '' };
    await mkdir(configDir, { recursive: true });
    await writeFile(configPath, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  return JSON.parse(await readFile(configPath, 'utf8'));
}
