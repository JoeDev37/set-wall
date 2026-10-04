#!/usr/bin/env  node

// when initiate
import * as p from '@clack/prompts';
import color from 'picocolors';

// accept path

async function intro(): Promise<any> {

  p.intro(`${color.bgBlue(color.black(`Hello, Welcome to the ${color.bold(`set-wall`)}`))}`)
}
intro()
