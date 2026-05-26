#!/usr/bin/env node

import { program } from 'commander';
import { runFigmaGenerator } from '../src/index.js';

program
  .name('prompt-to-figma')
  .description('Generate a Figma vector layer node tree JSON from a text prompt')
  .version('1.0.0')
  .argument('<prompt>', 'Text prompt describing the UI')
  .action(runFigmaGenerator);

program.parse(process.argv);
