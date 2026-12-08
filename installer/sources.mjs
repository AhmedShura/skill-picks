import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createGunzip } from 'node:zlib';

const exec = promisify(execFile);
const packageRoot = fileURLToPath(new URL('../', import.meta.url));
const maxFileSize = 16 * 1024 * 1024;
const maxArchiveSize = 256 * 1024 * 1024;
const reservedMarker = '.skill-picks.json';

// Keep the caller's Git worktree and index out of patch application.
const gitEnv = Object.fromEntries(Object.entries(process.env)
  .filter(([key]) => !key.startsWith('GIT_')));

const bundledPatches = join(packageRoot, 'installer', 'patches');
const patchPath = (skill, directory = bundledPatches) => join(directory, `${skill.name}.patch`);

async function applyPatch(skill, destination, patchDirectory) {
  const patch = patchPath(skill, patchDirectory);
  try { await access(patch); } catch (error) {
    if (error.code === 'ENOENT') return;
    throw error;
  }
  try {
    await exec('git', ['apply', '--whitespace=nowarn', patch], { cwd: destination, env: gitEnv });
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('Git is required to apply the skill compatibility patches.');
    throw new Error(`Compatibility patch for ${skill.name} could not be applied. ${error.stderr?.trim() || error.message}`);
  }
}

export async function releaseFor(skill, fingerprint) {
  const hash = createHash('sha256').update(JSON.stringify([skill.name, skill.path, skill.tier, skill.requires]));
  if (!skill.source) {
    const digest = await fingerprint(join(packageRoot, skill.path));
    return digest ? hash.update(digest).digest('hex') : null;
  }
  const patch = await readFile(patchPath(skill)).catch(error => {
    if (error.code === 'ENOENT') return '';
    throw error;
  });
  return hash.update(JSON.stringify(skill.source)).update(patch).digest('hex');
}

function validatePath(relative) {
  for (const part of relative.split('/')) {
    if (!part || part === '.' || part === '..' || part.toLowerCase() === '.git' ||
        /[\\:*?"<>|\x00-\x1f]|[ .]$/.test(part) ||
        /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(part)) {
      throw new Error(`Unsupported upstream path: ${relative}`);
    }
  }
  if (relative.toLowerCase() === reservedMarker) {
    throw new Error(`Reserved installer filename: ${relative}`);
  }
}

async function readRegularFile(header, stream) {
  if (header.type !== 'file' || header.size > maxFileSize) {
    throw new Error(`Unsupported upstream file: ${header.name}`);
  }
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return Buffer.concat(chunks);
}

async function exportSource(source, skills, skillDirectory, patchDirectory) {
  const { default: tar } = await import('tar-stream');
  const targets = skills.map(skill => ({
    skill, destination: join(skillDirectory, skill.name), files: new Set(),
  }));
  const revisionDirectory = `${source.repo.split('/')[1]}-${source.revision}/`;
  let license;
  const extractor = tar.extract();

  async function readEntry(header, stream) {
    if (!header.name.startsWith(revisionDirectory)) throw new Error(`Unexpected archive path: ${header.name}`);
    const path = header.name.slice(revisionDirectory.length);
    if (path === source.license) {
      if (license) throw new Error(`More than one license file in ${source.repo}.`);
      license = await readRegularFile(header, stream);
      return;
    }

    const target = targets.find(({ skill }) => path.startsWith(`${skill.path}/`));
    if (!target || header.type === 'directory') {
      for await (const chunk of stream) {
        // Drain unselected entries while keeping the rest of the archive in the stream.
      }
      return;
    }

    const relative = path.slice(target.skill.path.length + 1);
    validatePath(relative);
    if (target.files.has(relative.toLowerCase())) throw new Error(`Duplicate upstream file: ${path}`);
    target.files.add(relative.toLowerCase());
    const bytes = await readRegularFile(header, stream);
    const destination = join(target.destination, relative);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, bytes, { mode: (header.mode & 0o111) ? 0o755 : 0o644, flag: 'wx' });
  }

  extractor.on('entry', (header, stream, next) => {
    readEntry(header, stream).then(() => next(), next);
  });
  let size = 0;
  const limit = new Transform({
    transform(bytes, _encoding, done) {
      size += bytes.length;
      if (size > maxArchiveSize) return done(new Error('The unpacked archive exceeds the size limit.'));
      done(null, bytes);
    },
  });
  try {
    const response = await fetch(`https://codeload.github.com/${source.repo}/tar.gz/${source.revision}`, {
      redirect: 'error', signal: AbortSignal.timeout(90_000),
    });
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}.`);
    await pipeline(Readable.fromWeb(response.body), createGunzip(), limit, extractor);
  } catch (error) {
    throw new Error(`Cannot read ${source.repo} at ${source.revision.slice(0, 7)}. ${error.message}`);
  }
  if (!license) throw new Error(`Missing license for ${source.repo}.`);
  for (const { skill, destination, files } of targets) {
    if (!files.has('skill.md')) throw new Error(`Missing SKILL.md for ${skill.name} at its pinned revision.`);
    if (!files.has('license')) await writeFile(join(destination, 'LICENSE'), license, { flag: 'wx' });
    if (source.attribution && !files.has('attribution')) {
      const upstream = `https://github.com/${source.repo}/tree/${source.revision}/${skill.path}`;
      const attribution = [...source.attribution, '', upstream, ''].join('\n');
      await writeFile(join(destination, 'ATTRIBUTION'), attribution, { flag: 'wx' });
    }
    await applyPatch(skill, destination, patchDirectory);
    if (skill.name !== skill.upstreamName) {
      const entrypoint = join(destination, 'SKILL.md');
      const original = await readFile(entrypoint, 'utf8');
      const from = `---\nname: ${skill.upstreamName}\n`;
      if (!original.startsWith(from)) throw new Error(`Cannot assign the skill name ${skill.name}.`);
      await writeFile(entrypoint, `---\nname: ${skill.name}\n` + original.slice(from.length));
    }
  }
}

export async function stageSkills(skills, staging, report, { patchDirectory } = {}) {
  const installed = new Map();
  const sources = new Map();
  const skillDirectory = join(staging, 'skills');
  await mkdir(skillDirectory);
  for (const skill of skills) {
    const destination = join(skillDirectory, skill.name);
    installed.set(skill.name, destination);
    if (skill.source) {
      if (!sources.has(skill.source)) sources.set(skill.source, []);
      sources.get(skill.source).push(skill);
    } else {
      await cp(join(packageRoot, skill.path), destination, { recursive: true });
    }
  }
  const exports = await Promise.allSettled([...sources].map(([source, selection]) => {
    report(`Fetching ${source.name}…`);
    return exportSource(source, selection, skillDirectory, patchDirectory);
  }));
  const failure = exports.find(result => result.status === 'rejected');
  if (failure) throw failure.reason;
  return installed;
}
