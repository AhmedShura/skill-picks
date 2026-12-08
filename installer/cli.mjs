#!/usr/bin/env node
import { realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { relative } from 'node:path';
import { cwd, stdin, stdout } from 'node:process';
import { parseArgs } from 'node:util';
import { agents, catalog, essentials } from './catalog.mjs';
import { applyChanges, dependencies, inspectAgent, planChanges } from './installation.mjs';
import { pick, pickSkills } from './picker.mjs';

const usage = `Skill Picks

Usage: skill-picks <install|update|uninstall> [options]

  install    Choose skills. Rerun to revise your selection and get updates.
  update     Refresh installed skills to the collection's pinned revisions.
  uninstall  Choose which installed skills to remove.

Options:
  --global, -g                Use the skill folders in your home directory (default).
  --project, -p               Use the skill folders in the current directory.
  --agent <codex|claude|both>  Choose the target skill folders.
  --skill <name>              Target a skill. Repeat for more than one.
  --yes, -y                   Use defaults or explicit options without prompts.
  --dry-run                   Print the plan without fetching or writing files.
  --help, -h                  Show this help.`;

const agentIds = Object.keys(agents);
const scopeChoices = [
  { value: 'global', label: 'Global (all projects for your user account)' },
  { value: 'project', label: 'Project (current directory)' },
];

function requiredBy(selected) {
  const parentsBySkill = new Map();
  for (const parent of selected) {
    for (const name of dependencies([parent], skill => catalog.get(skill))) {
      if (name === parent) continue;
      if (!parentsBySkill.has(name)) parentsBySkill.set(name, []);
      parentsBySkill.get(name).push(parent);
    }
  }
  return parentsBySkill;
}

async function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    agent: { type: 'string' },
    skill: { type: 'string', multiple: true },
    global: { type: 'boolean', short: 'g' },
    project: { type: 'boolean', short: 'p' },
    yes: { type: 'boolean', short: 'y' },
    'dry-run': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  } });
  if (values.help || !positionals.length) return console.log(usage);
  const [command] = positionals;
  if (!['install', 'update', 'uninstall'].includes(command) || positionals.length > 1) {
    throw new Error('Use install, update, or uninstall. Run with --help for options.');
  }
  if (values.agent !== undefined && values.agent !== 'both' && !agentIds.includes(values.agent)) {
    throw new Error('--agent must be codex, claude, or both.');
  }
  if (values.global && values.project) throw new Error('Choose either --global or --project.');

  const interactive = !values.yes && !values['dry-run'];
  if (interactive && !(stdin.isTTY && stdout.isTTY)) {
    throw new Error('Run in a terminal or pass --yes to apply changes, or --dry-run to preview.');
  }
  if (!interactive && command === 'uninstall' && !values.skill) {
    throw new Error('Pass --skill <name> for each skill to uninstall, or use the interactive picker.');
  }
  let scope = values.project ? 'project' : 'global';
  if (interactive && !values.global && !values.project) {
    scope = await pick('Installation scope', scopeChoices, { initial: [scope] });
    if (scope === null) return console.log('Cancelled.');
  }
  const root = await realpath(scope === 'global' ? homedir() : cwd());
  const inventories = await Promise.all(agentIds.map(agent => inspectAgent(root, agent)));
  let destinations;
  if (values.agent) {
    destinations = values.agent === 'both' ? agentIds : [values.agent];
  } else if (interactive && command !== 'update') {
    const prefix = scope === 'global' ? '~/' : '';
    const agentChoices = Object.entries(agents).map(([value, agent]) => ({
      value,
      label: `${agent.name} (${prefix}${agent.directory}/skills/)`,
    }));
    destinations = await pick('Which agents should this apply to?', agentChoices, {
      initial: agentIds,
      multiple: true,
    });
    if (destinations === null) return console.log('Cancelled.');
    if (!destinations.length) return console.log('No agents selected.');
  } else {
    const active = inventories.filter(inventory => inventory.installed.size);
    destinations = active.length ? active.map(inventory => inventory.agent) : ['codex'];
  }
  const targets = inventories.filter(target => destinations.includes(target.agent));
  const installed = new Map(targets.flatMap(target => [...target.installed]));

  let names = values.skill;
  if (names) {
    for (const name of names) {
      const skill = catalog.get(name);
      if (command === 'install' ? !skill : !installed.has(name)) {
        throw new Error(command === 'install'
          ? `Unknown selectable skill: ${name}.`
          : `${name} is not installed by Skill Picks for the selected agents.`);
      }
    }
  }

  const replaceSelection = interactive && command === 'install' && !names;
  if (replaceSelection) {
    const choices = [...catalog.values()].sort((a, b) => (a.tier !== 'essential') - (b.tier !== 'essential')).map(skill => ({
      value: skill.name,
      label: `${skill.name} · ${skill.source?.name ?? 'Skill Picks'} (${skill.tier === 'essential' ? 'Recommended' : 'Extra'})`,
      requires: skill.requires,
    }));
    for (const record of installed.values()) {
      if (!catalog.has(record.name) && !record.dependency) choices.push({ value: record.name, label: record.name });
    }
    names = await pickSkills('Choose skills', choices, {
      initial: installed.size ? [...installed.values()].filter(record => !record.dependency).map(record => record.name) : essentials,
      requiredBy,
    });
  } else if (interactive && command === 'uninstall' && !names) {
    const choices = [...installed.values()].filter(record => !record.dependency)
      .map(record => ({ value: record.name, label: record.name }));
    if (!choices.length) return console.log('No skills managed by Skill Picks for the selected agents.');
    names = await pickSkills('Which skills should be uninstalled?', choices);
  }
  if (names === null) return console.log('Cancelled.');
  if (command === 'uninstall' && !names.length) return console.log('No skills selected.');

  const { changes, warnings } = await planChanges(targets, command, names, replaceSelection);
  for (const warning of warnings) console.log(warning);
  if (!changes.length) return console.log('No changes.');
  console.log(`${scope === 'global' ? 'Global' : 'Project'}  ${root}`);
  const labels = { add: 'Install', update: 'Update', remove: 'Uninstall' };
  for (const { action, target, name, dependency } of changes) {
    const note = dependency ? ' (automatically included)' : '';
    console.log(`  ${labels[action]}  ${relative(root, target.directory)}/${name}${note}`);
  }
  if (values['dry-run']) return console.log('Dry run. No files changed.');
  if (interactive) {
    const confirm = await pick('Apply these changes?', [
      { value: 'cancel', label: 'Cancel' }, { value: 'apply', label: 'Apply changes' },
    ]);
    if (confirm !== 'apply') return console.log('Cancelled.');
  }
  await applyChanges(root, changes, console.log);
  console.log(`Applied ${changes.length} ${changes.length === 1 ? 'change' : 'changes'}.`);
}

main().catch(error => {
  console.error(`Skill Picks: ${error.message}`);
  process.exitCode = 1;
});
