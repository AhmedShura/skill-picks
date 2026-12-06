import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { buildCatalog } from '../installer/catalog.mjs';
import { stageSkills } from '../installer/sources.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const snapshotPath = 'installer/upstream.json';
const patchPath = 'installer/patches';
const shaPattern = /^[a-f0-9]{40}$/;
const skillPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function github(endpoint) {
  const response = await fetch(`https://api.github.com/${endpoint}`, {
    headers: { Accept: 'application/vnd.github+json' },
    redirect: 'error',
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status} for ${endpoint}.`);
  return response.json();
}

async function resolveSource(source, revision) {
  const commit = revision
    ? await github(`repos/${source.repo}/commits/${revision}`)
    : (await github(`repos/${source.repo}/commits?per_page=1`))[0];
  const nextRevision = commit?.sha;
  const treeHash = commit?.commit?.tree?.sha;
  if (!shaPattern.test(nextRevision) || !shaPattern.test(treeHash) || (revision && nextRevision !== revision)) {
    throw new Error(`GitHub did not return the requested commit and tree for ${source.repo}.`);
  }
  if (nextRevision === source.revision) return source;

  const { tree, truncated } = await github(`repos/${source.repo}/git/trees/${treeHash}?recursive=1`);
  if (!Array.isArray(tree) || truncated) throw new Error(`GitHub did not return the complete file list for ${source.repo}.`);
  const paths = tree
    .filter(entry => entry.type === 'blob' && entry.path.startsWith(`${source.root}/`) && entry.path.endsWith('/SKILL.md'))
    .map(entry => entry.path.slice(0, -'/SKILL.md'.length))
    .filter(path => !source.only || source.only.includes(path.split('/').at(-1)))
    .sort();
  if (!paths.length || paths.some(path => !skillPattern.test(path.split('/').at(-1)))) {
    throw new Error(`${source.repo} has missing or unsupported skill names at ${nextRevision}.`);
  }
  return { ...source, revision: nextRevision, skills: paths };
}

function updateReferences(text, updates) {
  for (const [before, after] of updates) {
    const pathsByName = new Map(after.skills.map(path => [path.split('/').at(-1), path]));
    for (const path of before.skills) {
      const nextPath = pathsByName.get(path.split('/').at(-1));
      if (nextPath && nextPath !== path) {
        text = text.replaceAll(`${before.repo}/tree/${before.revision}/${path}`, `${after.repo}/tree/${after.revision}/${nextPath}`);
      }
    }
    text = text.replaceAll(before.revision, after.revision)
      .replaceAll(`\`${before.revision.slice(0, 7)}\``, `\`${after.revision.slice(0, 7)}\``);
  }
  return text;
}

async function writeChanges(changes) {
  const transaction = join(root, '.update-pins');
  try {
    await mkdir(transaction, { mode: 0o700 });
  } catch (error) {
    if (error.code === 'EEXIST') {
      throw new Error(`A refresh may already be running. If interrupted, check ${transaction} for backups.`);
    }
    throw error;
  }
  const applied = [];
  let preserveBackup = false;
  try {
    for (const [index, change] of changes.entries()) {
      await writeFile(join(transaction, `old-${index}`), change.before);
      await writeFile(join(transaction, `new-${index}`), change.after);
    }
    for (const [index, change] of changes.entries()) {
      const path = join(root, change.path);
      if (await readFile(path, 'utf8') !== change.before) throw new Error(`${change.path} changed during the refresh. Rerun the command.`);
      await rename(join(transaction, `new-${index}`), path);
      applied.push({ index, path });
    }
  } catch (error) {
    try {
      for (const { index, path } of applied.reverse()) {
        await rename(join(transaction, `old-${index}`), path);
      }
    } catch (rollbackError) {
      preserveBackup = true;
      throw new Error(`${error.message} Backups are in ${transaction}. ${rollbackError.message}`);
    }
    throw error;
  } finally {
    if (!preserveBackup) await rm(transaction, { recursive: true, force: true });
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    'dry-run': { type: 'boolean' },
    source: { type: 'string' },
    revision: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
  } });
  if (values.help) {
    console.log('Usage: npm run update-pins -- [--dry-run] [--source matt|pstack|google] [--revision <40-character commit>]');
    return;
  }

  const previous = await readFile(join(root, snapshotPath), 'utf8');
  const snapshot = JSON.parse(previous);
  const ids = values.source === undefined ? Object.keys(snapshot) : [values.source];
  if (ids.some(id => !Object.hasOwn(snapshot, id))) throw new Error('--source must be matt, pstack, or google.');
  if (values.revision !== undefined && (!values.source || !shaPattern.test(values.revision))) {
    throw new Error('--revision requires --source and a full GitHub commit SHA.');
  }
  const results = await Promise.allSettled(ids.map(id => resolveSource(snapshot[id], values.revision)));
  const failures = results.filter(result => result.status === 'rejected');
  if (failures.length) throw new Error(failures.map(result => result.reason.message).join('\n'));

  const next = { ...snapshot };
  const updates = [];
  for (const [index, id] of ids.entries()) {
    const before = snapshot[id];
    const after = results[index].value;
    if (before === after) continue;
    const added = after.skills.filter(path => !before.skills.includes(path)).length;
    const removed = before.skills.filter(path => !after.skills.includes(path)).length;
    console.log(`${before.repo} ${before.revision.slice(0, 7)} → ${after.revision.slice(0, 7)} (+${added}, −${removed} skill paths)`);
    next[id] = after;
    updates.push([before, after]);
  }
  if (!updates.length) return console.log('Selected pins are already current.');

  const candidate = buildCatalog(next);
  const updatedRepos = new Set(updates.map(([, source]) => source.repo));
  const skills = [...candidate.values()].filter(skill => updatedRepos.has(skill.source?.repo));
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  for (const [before] of updates) {
    if (!readme.includes(`github.com/${before.repo}/tree/${before.revision}`)) {
      throw new Error(`README.md is missing the current source link for ${before.repo}.`);
    }
  }
  const changes = [
    { path: snapshotPath, before: previous, after: JSON.stringify(next, null, 2) + '\n' },
    { path: 'README.md', before: readme, after: updateReferences(readme, updates) },
  ];
  const staging = await mkdtemp(join(tmpdir(), 'spec-driven-pins-'));
  try {
    const patchDirectory = join(staging, 'patches');
    await mkdir(patchDirectory);
    for (const filename of (await readdir(join(root, patchPath))).filter(name => name.endsWith('.patch'))) {
      const path = join(patchPath, filename);
      const before = await readFile(join(root, path), 'utf8');
      const after = updateReferences(before, updates);
      if (before !== after) changes.push({ path, before, after });
      await writeFile(join(patchDirectory, filename), after);
    }
    await stageSkills(skills, staging, console.log, { patchDirectory });
    if (values['dry-run']) console.log('Proposed revisions passed validation. No repository files changed.');
    else {
      await writeChanges(changes);
      console.log(`Updated ${changes.map(change => change.path).join(', ')}.`);
    }
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(`Cannot refresh pins. ${error.message}`);
  process.exitCode = 1;
});
