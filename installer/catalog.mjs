export const agents = {
  codex: { name: 'Codex', directory: '.agents' },
  claude: { name: 'Claude Code', directory: '.claude' },
};

const matt = {
  name: 'Matt Pocock', repo: 'mattpocock/skills',
  revision: 'f72828b1963140a33111a18bb3c4c64ebac305bc', license: 'LICENSE',
};
const pstack = {
  name: 'PStack', repo: 'cursor/plugins',
  revision: 'ab87fbc2134ca71833bfb23e44ac4cb398960053', license: 'pstack/LICENSE',
};
const google = {
  name: 'Google Chrome', repo: 'GoogleChrome/modern-web-guidance',
  revision: '9eb7c2884b645e85d6da1731fcaa96f5146f01a6', license: 'LICENSE',
};

export const catalog = new Map();

function add(name, source, root, { tier = 'essential', requires = [], id = name } = {}) {
  catalog.set(id, { name: id, upstreamName: name, source, path: `${root}/${name}`, tier, requires });
}

add('codebase-design', matt, 'skills/engineering');
add('domain-modeling', matt, 'skills/engineering');
add('grill-me', matt, 'skills/productivity', { requires: ['grilling'] });
add('improve-codebase-architecture', matt, 'skills/engineering', {
  requires: ['codebase-design', 'domain-modeling', 'grilling'],
});
add('retro', matt, 'skills/engineering', { requires: ['writing-for-agents'] });
add('wait-what', matt, 'skills/productivity');
add('grilling', matt, 'skills/productivity', { tier: 'dependency' });
add('writing-for-agents', matt, 'skills/productivity', { tier: 'dependency' });

add('bro', pstack, 'pstack/skills');
add('create-verification-skill', pstack, 'pstack/skills');
add('maintain-verification-skill', pstack, 'pstack/skills');
add('recall', pstack, 'pstack/skills', { requires: ['unslop'] });
add('show-me-your-work', pstack, 'pstack/skills', { requires: ['unslop'] });
add('unslop', pstack, 'pstack/skills');

add('modern-web-guidance', google, 'skills');
add('specs', null, 'skills', { tier: 'extra' });

// Keep the selectable catalog tied to the pinned trees. Skills with the same
// upstream name get distinct IDs so both can be installed in the same project.
const mattExtras = {
  engineering: [
    'ask-matt', 'code-review', 'diagnosing-bugs', 'grill-with-docs', 'implement-spec', 'implement',
    'pr', 'prototype', 'research', 'setup-matt-pocock-skills', 'tdd', 'to-spec', 'to-tickets',
    'triage', 'wayfinder', 'wizard',
  ],
  'in-progress': [
    'chief-of-staff', 'claude-handoff', 'loop-me', 'perfect-docs', 'setup-ts-deep-modules',
    'software-factory', 'writing-beats', 'writing-fragments', 'writing-shape',
  ],
  misc: ['git-guardrails-claude-code', 'migrate-to-shoehorn', 'scaffold-exercises', 'setup-pre-commit'],
  productivity: ['handoff', 'teach', 'to-questionnaire'],
};

const pstackExtras = [
  'architect', 'arena', 'automate-me', 'benchmark-checklist', 'blast-radius', 'correct',
  'create-formal-verification-skill', 'figure-it-out', 'how', 'in-your-own-words', 'interrogate',
  'ketchup-video', 'ketchup', 'maintain-formal-verification-skill', 'make-bot-ui', 'no-comments',
  'no-prose', 'poteto-help', 'poteto-mode', 'principle-attack-the-premise', 'principle-boundary-discipline',
  'principle-build-the-lever', 'principle-encode-lessons-in-structure', 'principle-exhaust-the-design-space',
  'principle-experience-first', 'principle-explain-the-number', 'principle-fix-root-causes',
  'principle-foundational-thinking', 'principle-guard-the-context-window', 'principle-laziness-protocol',
  'principle-make-operations-idempotent', 'principle-migrate-callers-then-delete-legacy-apis',
  'principle-minimize-reader-load', 'principle-model-the-domain', 'principle-never-block-on-the-human',
  'principle-outcome-oriented-execution', 'principle-prove-it-works', 'principle-redesign-from-first-principles',
  'principle-separate-before-serializing-shared-state', 'principle-sequence-verifiable-units',
  'principle-subtract-before-you-add', 'principle-test-behavior-not-implementation',
  'principle-type-system-discipline', 'reflect', 'reframe', 'setup-pstack', 'sharpen', 'statechart',
  'swarm', 'tdd', 'teach', 'technical-writing', 'typescript-best-practices', 'why',
];

function addExtras(names, source, root, prefix) {
  for (const name of names) {
    const id = ['tdd', 'teach'].includes(name) ? `${prefix}-${name}` : name;
    add(name, source, root, { id, tier: 'extra' });
  }
}

for (const [category, names] of Object.entries(mattExtras)) {
  addExtras(names, matt, `skills/${category}`, 'matt');
}
addExtras(pstackExtras, pstack, 'pstack/skills', 'pstack');

export const essentials = [...catalog.values()]
  .filter(skill => skill.tier === 'essential')
  .map(skill => skill.name);
