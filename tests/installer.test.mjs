import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFile, cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const repo = fileURLToPath(new URL('../', import.meta.url));
const cli = join(repo, 'installer', 'cli.mjs');

async function workspace(t) {
  const directory = await mkdtemp(join(tmpdir(), 'spec-driven-test-'));
  t.after(() => rm(directory, { force: true, recursive: true }));
  return directory;
}

function run(cwd, args, { entry = cli, env = process.env } = {}) {
  return execFileSync(process.execPath, [entry, ...args], { cwd, env, encoding: 'utf8' });
}

test('a default dry run previews the curated Essentials and dependencies without writing', async t => {
  const project = await workspace(t);
  const preview = run(project, ['install', '--dry-run']);
  const names = [...preview.matchAll(/^  Install  \.agents\/skills\/(.+)$/gm)].map(match => match[1]);
  assert.deepEqual(names.sort(), [
    'bro', 'codebase-design', 'create-verification-skill', 'domain-modeling', 'grill-me', 'grilling',
    'improve-codebase-architecture', 'maintain-verification-skill', 'modern-web-guidance', 'recall',
    'retro', 'show-me-your-work', 'unslop', 'wait-what', 'writing-for-agents',
  ]);
  assert.deepEqual(await readdir(project), []);
});

test('install, update, and uninstall preserve manual skills and local edits', async t => {
  const project = await workspace(t);
  const packageDir = await workspace(t);
  const entry = join(packageDir, 'installer', 'cli.mjs');
  for (const folder of ['installer', 'skills/specs']) {
    await cp(join(repo, folder), join(packageDir, folder), { recursive: true });
  }
  const codex = join(project, '.agents', 'skills');
  const claude = join(project, '.claude', 'skills');
  await mkdir(join(codex, 'manual'), { recursive: true });
  const manual = join(codex, 'manual', 'SKILL.md');
  await writeFile(manual, 'Manual skill.\n');
  const args = ['install', '--agent', 'both', '--skill', 'specs', '--yes'];
  assert.match(run(project, args, { entry }), /Applied 2 changes/);
  assert.match(run(project, args, { entry }), /No changes/);

  const codexSpec = join(codex, 'specs', 'SKILL.md');
  const claudeSpec = join(claude, 'specs', 'SKILL.md');
  await appendFile(codexSpec, '\nPersonal notes.\n');
  await appendFile(join(packageDir, 'skills', 'specs', 'SKILL.md'), '\nNew release.\n');
  const refreshed = run(project, ['update', '--yes'], { entry });
  assert.match(refreshed, /kept because its files were changed locally/);
  assert.match(await readFile(codexSpec, 'utf8'), /Personal notes/);
  assert.match(await readFile(claudeSpec, 'utf8'), /New release/);
  const removed = run(project, ['uninstall', '--skill', 'specs', '--yes'], { entry });
  assert.match(removed, /Applied 1 change/);
  assert.deepEqual(await readdir(claude), []);
  assert.deepEqual((await readdir(codex)).sort(), ['manual', 'specs']);
  assert.equal(await readFile(manual, 'utf8'), 'Manual skill.\n');
});

test('a colliding unmanaged skill and a linked agent directory are preserved', async t => {
  const project = await workspace(t);
  const path = join(project, '.agents', 'skills', 'specs');
  await mkdir(path, { recursive: true });
  await writeFile(join(path, 'SKILL.md'), 'Existing skill.\n');
  const output = run(project, ['install', '--skill', 'specs', '--yes']);
  assert.match(output, /does not manage the existing path/);
  assert.deepEqual(await readdir(path), ['SKILL.md']);

  const linked = join(project, '.claude');
  await symlink(path, linked, 'junction');
  const result = spawnSync(process.execPath, [cli, 'install', '--skill', 'specs', '--agent', 'claude', '--yes'], {
    cwd: project, encoding: 'utf8',
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /use a regular directory/);
  assert.deepEqual(await readdir(path), ['SKILL.md']);
});
