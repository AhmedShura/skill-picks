import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFile, cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { test } from 'node:test';
import tar from 'tar-stream';

const repo = fileURLToPath(new URL('../', import.meta.url));
const cli = join(repo, 'installer', 'cli.mjs');

async function workspace(t) {
  const directory = await mkdtemp(join(tmpdir(), 'skill-picks-test-'));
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

test('refreshing a pin validates patches before updating the catalog and links', async t => {
  const root = await workspace(t);
  for (const folder of ['installer', 'scripts']) {
    await cp(join(repo, folder), join(root, folder), { recursive: true });
  }
  await symlink(join(repo, 'node_modules'), join(root, 'node_modules'), 'junction');
  const snapshot = join(root, 'installer', 'upstream.json');
  const originalSnapshot = await readFile(snapshot, 'utf8');
  const { google } = JSON.parse(originalSnapshot);
  const revision = 'a'.repeat(40);
  const skill = google.skills[0];
  const readmePath = join(root, 'README.md');
  const sourceLink = `https://github.com/${google.repo}/tree/${google.revision}/${skill}`;
  const originalReadme = (await readFile(join(repo, 'README.md'), 'utf8'))
    .replace(/^\| `modern-web-guidance` \|.*\n/m, '');
  await writeFile(readmePath, originalReadme);
  const patch = join(root, 'installer', 'patches', 'modern-web-guidance.patch');
  await writeFile(patch, `diff --git a/NOTICE b/NOTICE\nnew file mode 100644\n--- /dev/null\n+++ b/NOTICE\n@@ -0,0 +1 @@\n+${sourceLink}\n`);

  const mock = join(root, 'mock-github.mjs');
  await writeFile(mock, `
    import { readFile } from 'node:fs/promises';
    globalThis.fetch = async input => {
      const url = new URL(input);
      if (url.hostname === 'codeload.github.com') return new Response(await readFile(new URL('./archive.tgz', import.meta.url)));
      if (url.pathname.endsWith('/commits')) return Response.json([{ sha: '${revision}', commit: { tree: { sha: '${'b'.repeat(40)}' } } }]);
      if (url.pathname.includes('/git/trees/')) return Response.json({ tree: [{ type: 'blob', path: '${skill}/SKILL.md' }], truncated: false });
      throw new Error('Unexpected GitHub request: ' + url);
    };
  `);
  const command = ['--import', pathToFileURL(mock).href, join(root, 'scripts', 'update-pins.mjs'), '--source', 'google'];

  async function archive(existingNotice) {
    const pack = tar.pack();
    const prefix = `modern-web-guidance-${revision}`;
    pack.entry({ name: `${prefix}/LICENSE` }, 'Test license\n');
    pack.entry({ name: `${prefix}/${skill}/SKILL.md` }, '---\nname: modern-web-guidance\ndescription: >-\n  Find current guidance for web development.\n  Other details follow.\n---\n');
    if (existingNotice) pack.entry({ name: `${prefix}/${skill}/NOTICE` }, 'Upstream notice\n');
    pack.finalize();
    const chunks = [];
    for await (const chunk of pack) chunks.push(chunk);
    await writeFile(join(root, 'archive.tgz'), gzipSync(Buffer.concat(chunks)));
  }

  await archive(true);
  const conflict = spawnSync(process.execPath, command, { cwd: root, encoding: 'utf8' });
  assert.equal(conflict.status, 1);
  assert.match(conflict.stderr, /Compatibility patch for modern-web-guidance could not be applied/);
  assert.equal(await readFile(snapshot, 'utf8'), originalSnapshot);
  assert.equal(await readFile(readmePath, 'utf8'), originalReadme);

  await archive(false);
  const preview = execFileSync(process.execPath, [...command, '--dry-run'], { cwd: root, encoding: 'utf8' });
  assert.match(preview, /No repository files changed/);
  assert.equal(await readFile(snapshot, 'utf8'), originalSnapshot);
  const applied = execFileSync(process.execPath, command, { cwd: root, encoding: 'utf8' });
  assert.match(applied, /Updated installer\/upstream\.json, README\.md/);
  assert.equal(JSON.parse(await readFile(snapshot, 'utf8')).google.revision, revision);
  const refreshedReadme = await readFile(readmePath, 'utf8');
  assert.ok(refreshedReadme.includes(sourceLink.replace(google.revision, revision)));
  assert.ok(refreshedReadme.includes('| `modern-web-guidance` | Default | Find current guidance for web development. | Google Chrome |'));
  assert.ok((await readFile(patch, 'utf8')).includes(sourceLink.replace(google.revision, revision)));
});
