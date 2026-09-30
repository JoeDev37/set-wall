#!/usr/bin/env  node

// when initiate
import * as p from '@clack/prompts';
import color from 'picocolors';

// accept path
import { Command } from 'commander';
import * as fs from 'node:fs';

async function main(): Promise<any> {

  p.intro(`${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold(`set-wall`)}`))}`)
}
// main();

const program = new Command();

program
  .argument('[path]', 'File or directory path to process')
  .action(async (filePath?: string) => {
    await main();

    if (!filePath) {
      const answer = await p.text({
        message: 'Where is the image or folder?',
        placeholder: './Pictures/wallpapers',
      });

      if (p.isCancel(answer)) {
        p.cancel('Cancelled.');
        process.exit(0);
      }

      filePath = answer;
    }

    console.log('Received Path:', filePath);
  });

await program.parseAsync(process.argv);
