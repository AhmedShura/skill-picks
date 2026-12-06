# Agent Instructions

The specifications in this directory record agreed requirements for this example.

## Specification Map

- `/overview.md` — Purpose, users, and scope.
- `/engineering.md` — Stack, architecture, testing, and operations.
- `/data-model.md` — Data meaning, ownership, lifecycle, and invariants.
- `/schemas/*.dbml` — Relational database structures and constraints.
- `/behavior.md` — Capabilities, business rules, and observable outcomes.
- `/interface.md` — Design, interactions, states, accessibility, and copy.

## Working With the Specifications

1. Use the specification map to read only the sections relevant to the task. Reuse context already read unless it has changed.
2. Follow agreed requirements; use engineering judgment for implementation details.
3. A direct request to revise a specified requirement authorizes that edit. If another request conflicts with an agreed spec, explain the difference and ask before replacing the decision. Suggest a suitable existing option when helpful.
4. Resolve missing decisions before dependent work; continue independent work.
5. Update specs when requirements change, alongside code and relevant tests.
6. Leave specs unchanged for fixes and refactors that preserve requirements.
7. Handle direct requests to edit specs or review alignment. Change application code when the user requests implementation.
8. When reviewing alignment, compare verification recipes and results with the agreed specs. Report gaps and verification limits in chat. Save unresolved requirement questions in the relevant spec.
