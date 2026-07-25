# Spec-Driven AI

A lightweight source-of-truth framework for designing, building, and maintaining software with AI coding agents.

Spec-Driven AI describes a project through four focused Markdown files: its engineering constraints, data model, system behavior, and user interface. Together, these files give humans and AI agents a shared, maintainable definition of what the software is and how it should work.

The goal is not to produce exhaustive documentation. It is to provide enough explicit structure that an agent can implement changes without inventing technologies, data, business rules, or interface behavior.

## The four specs

```text
specs/
  engineering.md
  data-model.md
  behavior.md
  interface.md
```

### `engineering.md`

Defines how the software is built:

- Technology stack
- System architecture and dependency boundaries
- Shared engineering rules and prohibited patterns
- Testing requirements and acceptance checks
- Deployment and operational choices
- Unresolved technical decisions

Read it before choosing an implementation approach or adding a dependency.

### `data-model.md`

Defines what data exists and how it is stored:

- Storage locations and sources of truth
- Tables, fields, enums, indexes, and relationships
- Field meanings and ownership rules
- JSON shapes and data constraints
- Cross-structure invariants and migration rules

The sample uses DBML for the relational schema and JSON Schema for cached JSON values. DBML notes keep field meanings, enforcement, and entity rules beside relational structures; structured Markdown records storage rules, key addresses, lifecycle, and cross-structure invariants.

### `behavior.md`

Defines what the system can do:

- Capabilities and their purpose
- Every source that can trigger a capability
- Inputs, context, authorization, and preconditions
- Processing steps and resulting effects
- Emitted events and errors
- Idempotency and concurrency behavior
- Observability and test scenarios

A source is not limited to a user click. It may be any cause, including:

- `user_action`
- `api_request`
- `schedule`
- `webhook`
- `message`
- `internal_event`
- `manual`
- `system_startup`
- `migration`

Each capability follows a consistent shape:

```text
Capability
  Purpose
  Sources
  Input
  Context
  Authorization
  Preconditions
  Process
  Effects
  Emitted Events
  Errors
  Idempotency
  Concurrency
  Observability
  Test Scenarios
```

### `interface.md`

Defines what users see and how they interact with the application:

- Screens and routes
- Layouts, navigation, and components
- Forms and actions
- Loading, empty, error, and loaded states
- Responsive behavior
- Accessibility requirements
- User-facing copy

Interface actions reference capabilities in `behavior.md`; they do not redefine business rules. Interface fields reference data in `data-model.md`; they do not invent new stored data.

## How the specs fit together

```text
engineering.md  -> constrains how the system is implemented
data-model.md   -> defines the information the system owns
behavior.md     -> defines what can happen and under which rules
interface.md    -> defines how users observe and invoke behavior
```

Each file has one clear responsibility:

- Business rules belong in `behavior.md`.
- Data structures and invariants belong in `data-model.md`.
- Presentation and interaction belong in `interface.md`.
- Technology and implementation constraints belong in `engineering.md`.

This separation reduces duplication and makes conflicts easier to identify.

## Getting started

1. Create a `specs/` directory at the root of your project.
2. Copy the four generic files from [`templates/`](templates/) into it.
3. Replace the instructions and placeholders with your project's decisions. Use [`example/`](example/) as a familiar, general-purpose completed example or [`specs/`](specs/) as a more detailed, product-specific example.
4. Add a root-level `AGENTS.md` that directs coding agents to read the relevant specs before making changes.
5. Update the specs whenever a requirement or decision changes.
6. Commit spec changes with the implementation they describe.

A project using the framework might look like this:

```text
my-app/
  AGENTS.md
  specs/
    engineering.md
    data-model.md
    behavior.md
    interface.md
  src/
  tests/
  README.md
```

## Suggested `AGENTS.md`

`AGENTS.md` is the entry point for coding agents. Keep it short and route agents to the specs instead of duplicating them.

```md
# Agent Instructions

The `/specs` directory is the source of truth for this project.

Before making changes, read the relevant files:

- `/specs/engineering.md` for technology and implementation decisions.
- `/specs/data-model.md` for data structures, storage, and invariants.
- `/specs/behavior.md` for capabilities, business rules, permissions, and errors.
- `/specs/interface.md` for screens, components, states, interactions, and copy.

Do not invent technologies, data structures, business rules, or interface behavior.
If required information is missing, identify the gap and propose a spec update.
Keep specifications and implementation synchronized in the same change.
```

## Working with AI agents

For a feature request, give the agent the desired outcome and point it to the relevant specs. For example:

```text
Implement the Publish Flow capability defined in specs/behavior.md.
Use the schema in specs/data-model.md, follow specs/engineering.md,
and implement the interface states described in specs/interface.md.
```

The agent should then:

1. Read the relevant specifications.
2. Identify missing or conflicting requirements.
3. Update the specs when the intended behavior changes.
4. Implement the smallest change that satisfies them.
5. Derive tests from preconditions, effects, errors, invariants, and UI states.
6. Report any assumptions or unresolved gaps.

## Writing principles

- Prefer plain Markdown headings, lists, and code blocks.
- Avoid Markdown tables when a nested list is easier to maintain.
- Keep each fact in one authoritative place.
- Use stable capability names and reference them from the interface spec.
- Describe outcomes and rules, not controller or component internals.
- Make failures, retries, permissions, and edge cases explicit.
- Keep examples concrete enough to generate tests.
- Split files by domain only when a single spec becomes difficult to navigate.

## What this is not

Spec-Driven AI is not a replacement for source code, automated tests, API contracts, or architectural decision records. It is the project-level definition that connects those artifacts and gives agents the context needed to create or change them consistently.

The files in this repository are illustrative samples. Adapt their level of detail to the size and risk of your project.

## Repository contents

- [`templates/`](templates/) — generic, annotated starting files that explain what belongs in every section
- [`example/`](example/) — a general social-app example with users, posts, comments, MySQL, and Redis caching
- [`specs/engineering.md`](specs/engineering.md) — sample engineering constraints
- [`specs/data-model.md`](specs/data-model.md) — sample DBML-backed data model
- [`specs/behavior.md`](specs/behavior.md) — sample capabilities for user actions, schedules, and webhooks
- [`specs/interface.md`](specs/interface.md) — sample screens, forms, components, and UI rules

## Contributing

Contributions are welcome. Keep additions practical, technology-neutral where possible, and consistent with the four-spec model. Examples should demonstrate a reusable pattern rather than prescribe one architecture for every project.

## License

No license has been selected yet. Add one before redistributing or accepting external contributions.
