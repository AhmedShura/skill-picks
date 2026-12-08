import upstream from './upstream.json' with { type: 'json' };

export const agents = {
  codex: { name: 'Codex and compatible agents', directory: '.agents' },
  claude: { name: 'Claude Code', directory: '.claude' },
};

const defaults = [
  ['matt', 'code-review'],
  ['matt', 'codebase-design'],
  ['matt', 'domain-modeling'],
  ['matt', 'grill-me', ['grilling']],
  ['matt', 'grill-with-docs', ['grilling', 'domain-modeling']],
  ['matt', 'grilling'],
  ['matt', 'improve-codebase-architecture', ['codebase-design', 'domain-modeling', 'grilling']],
  ['matt', 'retro', ['writing-for-agents']],
  ['matt', 'wait-what'],
  ['pstack', 'bro'],
  ['pstack', 'create-verification-skill'],
  ['pstack', 'maintain-verification-skill'],
  ['pstack', 'recall', ['unslop']],
  ['pstack', 'show-me-your-work', ['unslop']],
  ['pstack', 'unslop'],
  ['google', 'modern-web-guidance'],
];
const supporting = [['matt', 'writing-for-agents']];
const aliases = {
  matt: { tdd: 'matt-tdd', teach: 'matt-teach' },
  pstack: { tdd: 'pstack-tdd', teach: 'pstack-teach' },
};

export function buildCatalog(snapshot) {
  const skills = new Map();
  const sources = new Map();
  for (const [id, { name, repo, revision, license, attribution, skills: paths }] of Object.entries(snapshot)) {
    const pathsByName = new Map();
    for (const path of paths) {
      const name = path.split('/').at(-1);
      if (pathsByName.has(name)) throw new Error(`Duplicate upstream skill name ${name} in ${repo}.`);
      pathsByName.set(name, path);
    }
    sources.set(id, { source: { name, repo, revision, license, attribution }, pathsByName });
  }

  function add(sourceId, upstreamName, tier, requires = []) {
    const entry = sources.get(sourceId);
    const name = Object.hasOwn(aliases[sourceId] ?? {}, upstreamName) ? aliases[sourceId][upstreamName] : upstreamName;
    const path = sourceId ? entry?.pathsByName.get(upstreamName) : `skills/${name}`;
    if (!path) throw new Error(`Missing ${tier} skill ${sourceId}/${upstreamName}.`);
    if (skills.has(name)) throw new Error(`Skill name collision: ${name}. Add an explicit alias before updating the pins.`);
    skills.set(name, { name, upstreamName, source: entry?.source ?? null, path, tier, requires });
    entry?.pathsByName.delete(upstreamName);
  }

  for (const [id, name, requires] of defaults) add(id, name, 'essential', requires);
  for (const [id, name] of supporting) add(id, name, 'dependency');
  add(null, 'specs', 'extra');
  for (const [id, { pathsByName }] of sources) {
    for (const name of pathsByName.keys()) add(id, name, 'extra');
  }
  return skills;
}

export const catalog = buildCatalog(upstream);
export const essentials = defaults.map(([, name]) => name);
