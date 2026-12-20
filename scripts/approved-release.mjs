import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const approval = JSON.parse(readFileSync('.github/release-approval.json', 'utf8'));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const mode = process.argv[2];
const permanent = new Set(['dev', 'preview', 'main']);
const sha = (value) => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const tag = 'v' + approval.version;
const markerUrl = 'https://sankofa-visual-template-library.vercel.app/release.json';
assert(/^\d+\.\d+\.\d+$/.test(approval.version) && approval.version === pkg.version, 'Invalid release version');
assert(sha(approval.expectedParent) && sha(approval.expectedMain), 'Invalid expected refs');
assert(/^\d{4}-\d{2}-\d{2}$/.test(approval.approvedOn), 'Invalid approval date');
assert(readFileSync('CHANGELOG.md', 'utf8').includes('## [' + pkg.version + ']'), 'Changelog version missing');

for (const [branch, tip] of Object.entries(approval.prune)) {
  assert(!permanent.has(branch) && branch !== 'HEAD' && sha(tip), 'Invalid cleanup entry');
  git('check-ref-format', 'refs/heads/' + branch);
}
if (mode === 'validate') {
  console.log('Valid versioned approval manifest; no changes made.');
  process.exit(0);
}
assert(['tag', 'prune'].includes(mode), 'Use validate, tag, or prune');
assert(process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY === 'Sankofa-Digital-Studio/sankofa-visual-template-library', 'Approved repository Actions runner only');
assert(process.env.GITHUB_REF === 'refs/heads/preview' && process.env.GITHUB_EVENT_NAME === 'push', 'Only the reviewed preview approval push may mutate refs');
assert(process.env.APPROVAL_PUSH_BEFORE === approval.expectedParent, 'Approval push base differs');
const candidate = process.env.GITHUB_SHA;
assert(sha(candidate) && git('rev-parse', 'HEAD') === candidate, 'Checkout differs from approved candidate');
assert(git('rev-parse', 'HEAD^') === approval.expectedParent, 'Candidate parent differs');
const readRefs = () => Object.fromEntries(git('ls-remote', '--heads', 'origin').split('\n').filter(Boolean).map((line) => {
  const [tip, ref] = line.split('\t');
  return [ref.replace(/^refs\/heads\//, ''), tip];
}));
function verifyTag() {
  const lines = git('ls-remote', '--tags', 'origin', 'refs/tags/' + tag, 'refs/tags/' + tag + '^{}').split('\n');
  const raw = lines.find(line => line.endsWith('\trefs/tags/' + tag));
  const peeled = lines.find(line => line.endsWith('\trefs/tags/' + tag + '^{}'));
  assert(raw && peeled?.split('\t')[0] === candidate, 'Remote annotated tag is missing or points elsewhere');
}
function verifyStale(refs) {
  for (const [branch, tip] of Object.entries(refs)) {
    if (permanent.has(branch)) continue;
    assert(approval.prune[branch] === tip, 'Unapproved or changed branch: ' + branch);
    git('merge-base', '--is-ancestor', tip, candidate);
  }
}
if (mode === 'tag') {
  const refs = readRefs();
  assert(refs.dev === candidate && refs.preview === candidate && [approval.expectedMain, candidate].includes(refs.main), 'Permanent branch drift; refusing tag');
  verifyStale(refs);
  if (!git('ls-remote', '--tags', 'origin', 'refs/tags/' + tag)) {
    git('config', 'user.name', 'github-actions[bot]');
    git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
    git('tag', '-a', tag, candidate, '-m', 'Sankofa Visual Template Library ' + tag + ' — owner-approved, verified candidate');
    git('push', 'origin', 'refs/tags/' + tag);
  }
  verifyTag();
  console.log('Verified remote annotated tag ' + tag + ' at ' + candidate + '. Main must be fast-forwarded separately.');
} else {
  verifyTag();
  let hosted = false;
  for (let i = 0; i < 48; i++) {
    try {
      const refs = readRefs();
      assert(refs.dev === candidate && refs.preview === candidate, 'Integration drift');
      if (refs.main === candidate) {
        const response = await fetch(markerUrl, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10000) });
        const data = response.ok ? await response.json() : null;
        if (data?.commit === candidate && data?.version === pkg.version) { hosted = true; break; }
      } else assert(refs.main === approval.expectedMain, 'Unexpected main branch drift');
    } catch (error) {
      console.log('Waiting for tagged production commit: ' + error.message);
    }
    await new Promise(resolve => setTimeout(resolve, 15000));
  }
  assert(hosted, 'Production marker did not verify; no branches deleted');
  git('fetch', 'origin', '--prune');
  const refs = readRefs();
  assert([...permanent].every(branch => refs[branch] === candidate), 'Permanent branch drift; no branches deleted');
  verifyTag();
  verifyStale(refs);
  const stale = Object.keys(refs).filter(branch => !permanent.has(branch));
  if (stale.length) {
    // Compare-and-delete leases prevent deleting a branch that changed after approval.
    // Never force-update a permanent branch. Atomic push stops on any rejection.
    git('push', '--atomic', ...stale.map(branch => '--force-with-lease=refs/heads/' + branch + ':' + approval.prune[branch]), 'origin', ...stale.map(branch => ':refs/heads/' + branch));
  }
  const final = readRefs();
  assert(Object.keys(final).length === 3 && [...permanent].every(branch => final[branch] === candidate), 'Remote branch count or identity differs');
  console.log('Verified production and pruned ' + stale.length + ' reconciled refs; dev, preview and main are aligned.');
}
