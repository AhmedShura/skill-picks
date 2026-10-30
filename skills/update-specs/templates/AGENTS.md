# Agent Instructions

The `/specs` directory records agreed requirements for this project.

## Specification Map

<!-- Include only existing destinations; preserve the project’s actual paths. -->

- `/specs/overview.md` — Purpose, users, and scope.
- `/specs/engineering.md` — Stack, architecture, testing, and operations.
- `/specs/data-model.md` — Data meaning, ownership, lifecycle, and invariants.
- `/specs/schemas/` — Structures and constraints referenced by the data model.
- `/specs/behavior.md` — Capabilities, business rules, and observable outcomes.
- `/specs/interface.md` — Design, interactions, states, accessibility, and copy.

## Working With the Specifications

1. Use the specification map to read only the sections relevant to the task. Reuse context already read unless it has changed.
2. Follow agreed requirements; use engineering judgment for implementation details.
3. If a request conflicts with a spec, explain the difference, suggest a suitable existing option when helpful, and ask before changing it. If the user already explicitly approved replacing that decision, proceed without asking again. Never substitute an alternative silently.
4. Resolve missing decisions before dependent work; continue independent work.
5. Update specs when requirements change, alongside code and relevant tests.
6. Leave specs unchanged for fixes and refactors that preserve requirements.
7. When asked only to edit specs or review alignment, do not change application code.
8. Report implementation gaps and verification limits in chat. Save unresolved requirement questions in the relevant spec.
