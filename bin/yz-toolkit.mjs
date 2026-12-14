#!/usr/bin/env node
import { copyFileSync, constants, existsSync, mkdirSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {lifecycle} from './project-lifecycle.mjs';
const usage = 'Usage: yz-toolkit init <folder> [--dry-run] | update|archive <folder> [--apply]';
const args = process.argv.slice(2);
try {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log(usage);
  } else if (['update','archive'].includes(args[0])) {
    if (!args[1] || args[1].startsWith('-') || args.length>3 || (args.length===3&&args[2]!=='--apply')) throw Error(usage);
    console.log(JSON.stringify(lifecycle(args[1],args[0],args[2]==='--apply'),null,2));
  } else {
    if (args[0] !== 'init' || !args[1] || args[1].startsWith('-') || args.length > 3 || (args.length === 3 && args[2] !== '--dry-run')) throw Error(usage);
    const root = realpathSync(resolve(args[1]));
    if (!statSync(root).isDirectory()) throw Error('Select an existing project folder.');
    const destination = join(root, 'YZ-Creator-Studio');
    const markers = ['project.godot', 'package.json', 'Assets', 'GameMaker'];
    const detected = markers.filter(name => existsSync(join(root, name)));
    const files = ['index.html', 'project.json', 'START-HERE.txt'];
    const plan = { destination, detected, files, dryRun: args[2] === '--dry-run' };
    if (!plan.dryRun) {
      const studio = fileURLToPath(new URL('../studio/index.html', import.meta.url));
      if (!statSync(studio).isFile()) throw Error('Studio file is missing.');
      // Exclusive mkdir: never overwrite an existing installation or project folder.
      mkdirSync(destination);
      copyFileSync(studio, join(destination, 'index.html'), constants.COPYFILE_EXCL);
      writeFileSync(join(destination, 'project.json'), JSON.stringify({ schema: 1, mode: 'offline', export: 'manual', detected }, null, 2) + '\n', { flag: 'wx' });
      writeFileSync(join(destination, 'START-HERE.txt'), 'Open index.html in a compatible desktop browser. Create or import frames, preview and export ZIP. Extract the assets into your chosen game folder manually. Existing game files were not modified.\n', { flag: 'wx' });
    }
    console.log(JSON.stringify(plan, null, 2));
  }
} catch (error) {
  console.error(String(error.message));
  process.exitCode = 1;
}
