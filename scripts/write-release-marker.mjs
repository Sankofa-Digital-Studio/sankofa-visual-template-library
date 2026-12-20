import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const uiPackage = JSON.parse(readFileSync('packages/ui/package.json', 'utf8')).version;
let gitSha = '';
try {
  gitSha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch { /* A hosted checkout may not include .git. */ }
const commit = [process.env.VERCEL_GIT_COMMIT_SHA, process.env.GITHUB_SHA, gitSha]
  .find((value) => /^[0-9a-f]{40}$/.test(value ?? '')) || null;
writeFileSync('dist/release.json', JSON.stringify({ version, uiPackage, commit }) + '\n');
