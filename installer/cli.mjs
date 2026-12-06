#!/usr/bin/env node
import { realpath } from 'node:fs/promises';
import { relative } from 'node:path';
import { cwd, stdin, stdout } from 'node:process';
import { parseArgs } from 'node:util';
import { agents, catalog, essentials } from './catalog.mjs';
import { applyChanges, inspectAgent, planChanges } from './installation.mjs';
import { pick } from './picker.mjs';

const usage = `Spec-Driven AI

Usage: spec-driven-ai <install|update|uninstall> [options]

  install    Choose skills. Rerun to revise your selection and get updates.
  update     Refresh installed skills to the collection's pinned revisions.
  uninstall  Choose which installed skills to remove.

Options:
  --agent <codex|claude|both>  Choose the target agent in this project.
  --skill <name>              Target a skill. Repeat for more than one.
  --yes, -y                   Use defaults or explicit options without prompts.
  --dry-run                   Print the plan without fetching or writing files.
  --help, -h                  Show this help.`;

const agentChoices = [
  ...Object.entries(agents).map(([value, agent]) => ({ value, label: agent.name })),
  { value: 'both', label: 'Codex and Claude Code' },
];

async function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    agent: { type: 'string' },
    skill: { type: 'string', multiple: true },
    yes: { type: 'boolean', short: 'y' },
    'dry-run': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  } });
  if (values.help || !positionals.length) return console.log(usage);
  const [command] = positionals;
  if (!['install', 'update', 'uninstall'].includes(command) || positionals.length > 1) {
    throw new Error('Use install, update, or uninstall. Run with --help for options.');
  }
  if (values.agent !== undefined && !agentChoices.some(choice => choice.value === values.agent)) {
    throw new Error('--agent must be codex, claude, or both.');
  }

  const interactive = !values.yes && !values['dry-run'];
  if (interactive && !(stdin.isTTY && stdout.isTTY)) {
    throw new Error('Run in a terminal or pass --yes to apply changes, or --dry-run to preview.');
  }
  if (!interactive && command === 'uninstall' && !values.skill) {
    throw new Error('Pass --skill <name> for each skill to uninstall, or use the interactive picker.');
  }
  const project = await realpath(cwd());
  const inventories = await Promise.all(Object.keys(agents).map(agent => inspectAgent(project, agent)));
  const active = inventories.filter(inventory => inventory.installed.size);
  let destination = values.agent ?? (active.length > 1 ? 'both' : active[0]?.agent ?? 'codex');
  if (interactive && command !== 'update' && !values.agent) {
    destination = await pick('Which agents should this apply to?', agentChoices, { initial: [destination] });
    if (destination === null) return console.log('Cancelled.');
  }
  const targets = inventories.filter(target => destination === 'both' || destination === target.agent);
  const installed = new Map(targets.flatMap(target => [...target.installed]));

  let names = values.skill;
  if (names) {
    for (const name of names) {
      const skill = catalog.get(name);
      if (command === 'install' ? !skill : !installed.has(name)) {
        throw new Error(command === 'install'
          ? `Unknown selectable skill: ${name}.`
          : `${name} is not installed by Spec-Driven AI for the selected agents.`);
      }
    }
  }

  const replaceSelection = interactive && command === 'install' && !names;
  if (replaceSelection) {
    const choices = [...catalog.values()].sort((a, b) => (a.tier !== 'essential') - (b.tier !== 'essential')).map(skill => ({
      value: skill.name,
      label: `${skill.name} · ${skill.source?.name ?? 'Spec-Driven AI'} (${skill.tier === 'essential' ? 'Default' : 'Extra'})`,
    }));
    for (const record of installed.values()) {
      if (!catalog.has(record.name) && !record.dependency) choices.push({ value: record.name, label: record.name });
    }
    names = await pick('Choose skills. Supporting skills are included when required.', choices, {
      initial: installed.size ? [...installed.values()].filter(record => !record.dependency).map(record => record.name) : essentials,
      multiple: true, searchable: true,
    });
  } else if (interactive && command === 'uninstall' && !names) {
    const choices = [...installed.values()].filter(record => !record.dependency)
      .map(record => ({ value: record.name, label: record.name }));
    if (!choices.length) return console.log('No skills managed by Spec-Driven AI for the selected agents.');
    names = await pick('Which skills should be uninstalled?', choices, { multiple: true, searchable: true });
  }
  if (names === null) return console.log('Cancelled.');
  // An empty uninstall selection should leave the project alone.
  if (command === 'uninstall' && !names.length) return console.log('No skills selected.');

  const { changes, warnings } = await planChanges(targets, command, names, replaceSelection);
  for (const warning of warnings) console.log(warning);
  if (!changes.length) return console.log('No changes.');
  console.log(`Project  ${project}`);
  const labels = { add: 'Install', update: 'Update', remove: 'Uninstall' };
  for (const { action, target, name } of changes) {
    console.log(`  ${labels[action]}  ${relative(project, target.directory)}/${name}`);
  }
  if (values['dry-run']) return console.log('Dry run. No files changed.');
  if (interactive) {
    const confirm = await pick('Apply these changes?', [
      { value: 'cancel', label: 'Cancel' }, { value: 'apply', label: 'Apply changes' },
    ]);
    if (confirm !== 'apply') return console.log('Cancelled.');
  }
  await applyChanges(project, changes, console.log);
  console.log(`Applied ${changes.length} ${changes.length === 1 ? 'change' : 'changes'}.`);
}

main().catch(error => {
  console.error(`Spec-Driven AI: ${error.message}`);
  process.exitCode = 1;
});
