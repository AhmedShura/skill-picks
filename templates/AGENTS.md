# Agent Instructions

The `/specs` directory is the source of truth for this project.

## Specification Map

- `/specs/engineering.md` defines the technology stack, architecture, dependency boundaries, engineering rules, testing requirements, deployment approach, and unresolved technical decisions.
- `/specs/data-model.md` defines storage systems, data structures, fields, relationships, ownership, lifecycle rules, and invariants.
- `/specs/behavior.md` defines capabilities, their initiating sources, requirements, business rules, and externally observable effects.
- `/specs/interface.md` defines the design system, layouts, screens, components, UI states, interactions, accessibility requirements, and user-facing copy.

## Working With the Specifications

- Before making a change, read every specification relevant to that change. Cross-cutting changes may require all four files.
- Follow references between specifications instead of duplicating their rules.
- Do not invent technologies, data structures, business rules, or interface behavior.
- If required information is missing or conflicting, identify the gap and update the appropriate specification before or with the implementation.
- Keep specifications, implementation, and tests synchronized in the same change.
