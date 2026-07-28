# Spec-Driven AI

*From intent to specs, and specs to software.*

Spec-Driven AI turns product and engineering intent into four focused specifications and a root-level `AGENTS.md`. These files become the project's source of truth for humans and AI coding agents. When the intent changes, update the specs first, then ask an agent to bring the software into alignment.

## Core files

```text
AGENTS.md
specs/
  engineering.md
  data-model.md
  behavior.md
  interface.md
```

- `AGENTS.md` routes coding agents to the relevant sources of truth.
- `engineering.md` defines the stack, architecture, dependencies, testing, and operational constraints.
- `data-model.md` defines storage, schemas, relationships, ownership, and invariants.
- `behavior.md` defines capabilities, their triggers, requirements, and observable effects.
- `interface.md` defines screens, routes, components, states, interactions, accessibility, and copy.

Each fact should have one owner: implementation constraints belong in engineering, structures in the data model, business rules in behavior, and presentation in the interface.

## Get started

1. Copy the four files in [`templates/`](templates/) into a `specs/` directory.
2. Copy [`templates/AGENTS.md`](templates/AGENTS.md) to the project root.
3. Replace the placeholders with your project's decisions.
4. Use [`guides/`](guides/) for detailed guidance and [`example/`](example/) for a completed social-app example.
5. Keep spec and implementation changes in the same commit.

```sh
mkdir -p specs
cp templates/engineering.md templates/data-model.md templates/behavior.md templates/interface.md specs/
cp templates/AGENTS.md .
```

## From specs to software

Update the specifications when the project's intent changes, then ask an AI coding agent to update the code and tests accordingly. The agent should treat the specs as authoritative and flag missing or conflicting requirements.

A dedicated skill for this workflow is coming soon.

## Writing principles

- Keep each fact in one authoritative place.
- Write plain, testable outcomes and rules rather than implementation details.
- Use stable capability names across behavior and interface specs.
- Keep examples concrete enough to generate tests.
- Split specs by domain only when a single file becomes difficult to navigate.

## Repository

- [`templates/`](templates/) — copy-ready spec files and agent entry point
- [`guides/`](guides/) — section-by-section guidance
- [`example/`](example/) — a completed example using MySQL and Redis

These specifications complement source code, tests, API contracts, and architectural decision records; they do not replace them.

## Contributing

Contributions should be practical, technology-neutral where possible, and consistent with the four-spec model.

## License

No license has been selected yet. Add one before redistributing or accepting external contributions.
