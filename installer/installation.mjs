import { createHash } from 'node:crypto';
import { cp, lstat, mkdir, mkdtemp, readFile, readdir, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { agents, catalog, essentials } from './catalog.mjs';
import { releaseFor, stageSkills } from './sources.mjs';

const marker = '.skill-picks.json';
const namePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const digestPattern = /^[a-f0-9]{64}$/;

async function stat(path) {
  try { return await lstat(path); } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

// A null fingerprint means the directory includes a link or a special file.
export async function fingerprint(directory) {
  const hash = createHash('sha256');
  async function walk(folder, prefix) {
    for (const name of (await readdir(folder)).sort()) {
      if (!prefix && name === marker) continue;
      const relative = `${prefix}${name}`;
      const path = join(folder, name);
      const entry = await lstat(path);
      if (entry.isDirectory()) {
        hash.update(`directory\0${relative}\0`);
        if (!(await walk(path, `${relative}/`))) return false;
      } else if (entry.isFile()) {
        const bytes = await readFile(path);
        hash.update(`file\0${relative}\0${entry.mode & 0o111}\0${bytes.length}\0`).update(bytes);
      } else {
        return false;
      }
    }
    return true;
  }
  if (!(await stat(directory))?.isDirectory() || !(await walk(directory, ''))) return null;
  return hash.digest('hex');
}

async function readRecord(directory, name) {
  if (!(await stat(join(directory, marker)))?.isFile()) return null;
  try {
    const record = JSON.parse(await readFile(join(directory, marker), 'utf8'));
    if (record?.format === 1 && record.name === name && digestPattern.test(record.digest) &&
        digestPattern.test(record.release) && typeof record.dependency === 'boolean' &&
        Array.isArray(record.requires) && record.requires.every(item => namePattern.test(item))) return record;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  return null;
}

export async function inspectAgent(root, agent) {
  const host = join(root, agents[agent].directory);
  const directory = join(host, 'skills');
  const installed = new Map();
  const existing = new Set();
  for (const path of [host, directory]) {
    const entry = await stat(path);
    if (!entry) return { agent, directory, installed, existing };
    if (!entry.isDirectory()) {
      return { agent, directory, installed, existing, blocked: path };
    }
  }
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    existing.add(entry.name.toLowerCase());
    if (!entry.isDirectory() || !namePattern.test(entry.name)) continue;
    const path = join(directory, entry.name);
    const record = await readRecord(path, entry.name);
    if (record) installed.set(entry.name, { ...record, path });
  }
  return { agent, directory, installed, existing };
}

export function dependencies(names, lookup) {
  const included = new Set(names);
  for (const name of included) {
    for (const requirement of lookup(name)?.requires ?? []) included.add(requirement);
  }
  return included;
}

export async function planChanges(targets, command, names, replaceSelection) {
  const changes = [];
  const warnings = [];
  const releases = new Map();

  for (const target of targets) {
    if (target.blocked) throw new Error(`Choose another agent or use a regular directory at ${target.blocked}.`);
    const { installed, existing } = target;
    const primary = [...installed.values()].filter(record => command === 'update' || !record.dependency)
      .map(record => record.name);
    const requested = command === 'install'
      ? names ?? (installed.size ? primary : essentials)
      : (names ?? primary).filter(name => installed.has(name));
    if (command !== 'install' && !requested.length) continue;
    const removable = new Set();
    const needed = dependencies(command === 'uninstall' ? [] : requested, name => catalog.get(name));

    const warn = (name, reason) => warnings.push(`${agents[target.agent].name} · ${name}: ${reason}`);
    async function canChange(record) {
      if (await fingerprint(record.path) === record.digest) return true;
      warn(record.name, 'kept because its files were changed locally.');
      return false;
    }

    if (command === 'uninstall' || replaceSelection) {
      for (const record of installed.values()) {
        if (replaceSelection && !record.dependency && !requested.includes(record.name) && needed.has(record.name)) {
          warn(record.name, 'kept because a selected skill requires it.');
        }
        const remove = command === 'uninstall'
          ? requested.includes(record.name) || record.dependency
          : !needed.has(record.name);
        if (remove && await canChange(record)) removable.add(record.name);
      }
      const retained = [...installed.keys()].filter(name => !removable.has(name));
      const required = dependencies(retained, name => installed.get(name));
      for (const name of removable) {
        if (required.has(name)) {
          if (command === 'uninstall' && requested.includes(name)) warn(name, 'kept because an installed skill still requires it.');
          continue;
        }
        changes.push({ action: 'remove', name, target, previous: installed.get(name) });
      }
    }

    if (command === 'uninstall') continue;
    for (const name of needed) {
      const skill = catalog.get(name);
      if (!skill) {
        if (command === 'update') warn(name, 'kept because it is absent from this version of the catalog.');
        continue;
      }
      const previous = installed.get(name);
      if (!previous && existing.has(name)) {
        warn(name, 'kept because this installer does not manage the existing path.');
        continue;
      }
      if (!releases.has(name)) releases.set(name, await releaseFor(skill, fingerprint));
      const release = releases.get(name);
      if (!release) throw new Error(`Invalid skill folder for ${name}.`);
      const wasExplicit = !replaceSelection && previous?.dependency === false;
      const isExplicit = command !== 'update' && requested.includes(name);
      const dependency = !wasExplicit && !isExplicit;
      if (previous && ((previous.release === release && previous.dependency === dependency) || !(await canChange(previous)))) continue;
      changes.push({ action: previous ? 'update' : 'add', name, target, previous, release, skill, dependency });
    }
  }

  return { changes, warnings };
}

export async function applyChanges(root, changes, report) {
  if (!changes.length) return;
  const upstream = await mkdtemp(join(tmpdir(), 'skill-picks-'));
  try {
    const selected = new Map(changes.filter(change => change.skill).map(change => [change.name, change.skill]));
    const staged = await stageSkills(selected.values(), upstream, report);
    const digests = new Map();
    for (const [name, path] of staged) {
      const digest = await fingerprint(path);
      if (!digest) throw new Error(`Invalid files in ${name}.`);
      digests.set(name, digest);
    }

    const transaction = join(root, '.skill-picks-install');
    try {
      await mkdir(transaction, { mode: 0o700 });
    } catch (error) {
      if (error.code === 'EEXIST') {
        throw new Error(`Another install may be running. If one was interrupted, inspect ${transaction} for backups before moving it.`);
      }
      throw error;
    }
    const applied = [];
    const created = [];
    let keepBackups = false;
    try {
      // Prepare replacements and recheck every destination before changing any installed skill.
      const current = new Map();
      for (const [index, change] of changes.entries()) {
        const { action, name, target, previous, skill, release, dependency } = change;
        if (!current.has(target.agent)) current.set(target.agent, await inspectAgent(root, target.agent));
        const inventory = current.get(target.agent);
        const record = inventory.installed.get(name);
        if (inventory.blocked || (previous
          ? record?.digest !== previous.digest || record?.release !== previous.release ||
            record?.dependency !== previous.dependency || await fingerprint(previous.path) !== previous.digest
          : inventory.existing.has(name))) {
          throw new Error(`The destination for ${name} changed during this run. Rerun the installer.`);
        }
        if (action === 'remove') continue;
        const replacement = join(transaction, `new-${index}`);
        await cp(staged.get(name), replacement, { recursive: true });
        const metadata = { format: 1, name, digest: digests.get(name), release,
          dependency, requires: skill.requires };
        await writeFile(join(replacement, marker), `${JSON.stringify(metadata, null, 2)}\n`, { flag: 'wx' });
      }

      for (const [index, change] of changes.entries()) {
        const { name, target, previous, action } = change;
        for (const directory of [join(root, agents[target.agent].directory), target.directory]) {
          if (!(await stat(directory))) {
            await mkdir(directory);
            created.push(directory);
          }
        }
        const destination = join(target.directory, name);
        const backup = join(transaction, `old-${index}-${target.agent}-${name}`);
        const step = { destination };
        applied.push(step);
        if (previous) {
          await rename(destination, backup);
          step.backup = backup;
        }
        if (action !== 'remove') {
          await rename(join(transaction, `new-${index}`), destination);
          step.replaced = true;
        }
      }
    } catch (error) {
      try {
        for (const step of applied.reverse()) {
          if (step.replaced) await rm(step.destination, { recursive: true });
          if (step.backup) await rename(step.backup, step.destination);
        }
        for (const path of created.reverse()) await rmEmptyDirectory(path);
      } catch (rollbackError) {
        keepBackups = true;
        throw new Error(`${error.message} Recovery files are in ${transaction}. ${rollbackError.message}`);
      }
      throw error;
    } finally {
      if (!keepBackups) await rm(transaction, { recursive: true, force: true });
    }
  } finally {
    await rm(upstream, { recursive: true, force: true });
  }
}

async function rmEmptyDirectory(path) {
  try { await rmdir(path); } catch (error) {
    if (error.code !== 'ENOTEMPTY') throw error;
  }
}
