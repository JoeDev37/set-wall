#!/usr/bin/env  node

// when initiate
import * as p from '@clack/prompts';
import color from 'picocolors';

// accept path
import { Command } from 'commander';
import * as fs from 'node:fs';
import path from 'node:path/posix';
import { access } from 'fs/promises';
import { constants } from 'fs';
import type { promises } from 'node:timers';
import { fileURLToPath } from 'node:url';

async function intro(): Promise<any> {

  p.intro(`${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold(`set-wall`)}`))}`)
}

const program = new Command();

program
  .argument('[path]', 'File or directory path to process')
  .action(async (filePath?: string) => {
    await intro();

    if (!filePath) {
      const answer = await p.text({
        message: 'the image thing...',
        placeholder: './Pictures/wallpapers',
      });

      if (p.isCancel(answer)) {
        p.cancel('Cancelled.');
        process.exit(0);
      }

      filePath = answer;
    }


    // list what's in the path or say not found



    async function checkPath(targetPath: string): Promise<boolean> {

      try {
        await access(targetPath, constants.F_OK);
        return true;
      }
      catch {
        return false;
      }
    }

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const configPath = path.join(__dirname, 'config.json');

    const pathExists = await checkPath(configPath);

    // const pathExists = await checkPath('./config.json');
    if (pathExists) {
      console.log('file is ready.')
    } else {
      console.log('file not found.')
    }





    // if (filePath) {
    //   console.log(`your path: ${filePath}`)
    // } else if (!filePath) {
    //   console.log(`${filePath} not found`);
    // }

    // console.log('Received Path:', filePath);
  });

await program.parseAsync(process.argv);
