// Pin the complete official SDK peer graph to one release; caret peers otherwise mix RCs.
import { spawnSync } from 'node:child_process';
import { collectCohort } from './cohort.js';

const version = process.env.DSH_VERSION;
const { selected, skipped, cordisRange } = await collectCohort(version);
if (skipped.length) console.log(`Skipping ${skipped.length} package(s) not available on ${process.platform}/${process.arch}: ${skipped.join(', ')}`);
const specs = selected.map(name => `${name}@${version}`);
if (cordisRange) specs.push(`@deepseek-ai/cordis@${cordisRange}`);
console.log(`Installing ${selected.length} official packages at ${version}${cordisRange ? ` (cordis ${cordisRange})` : ''}`);
const result = spawnSync('npm', ['install', '--no-save', '--no-package-lock', '--no-audit', '--no-fund', ...specs], { stdio: 'inherit', shell: process.platform === 'win32' });
process.exit(result.status ?? 1);
