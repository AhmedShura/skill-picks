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
3. A direct request to revise a specified requirement authorizes that edit. If another request conflicts with an agreed spec, explain the difference and ask before replacing the decision. Suggest a suitable existing option when helpful.
4. Resolve missing decisions before dependent work; continue independent work.
5. Update specs when requirements change, alongside code and relevant tests.
6. Leave specs unchanged for fixes and refactors that preserve requirements.
7. Handle direct requests to edit specs or review alignment. Change application code when the user requests implementation.
8. When reviewing alignment, compare verification recipes and results with the agreed specs. Report gaps and verification limits in chat. Save unresolved requirement questions in the relevant spec.
