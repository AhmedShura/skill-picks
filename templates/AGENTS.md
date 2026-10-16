# Agent Instructions

The `/specs` directory is the source of truth for this project.

## Specification Map

<!-- Include only destinations that exist. Omit the overview entry for older projects without one. Include only applicable schema destinations; point to existing contracts in place. -->

- `/specs/overview.md` introduces the application, its purpose, users, and product scope. Read it first for context when present; it has no readiness status, and unresolved product context belongs in its optional Open Questions section.
- `/specs/engineering.md` defines the technology stack, architecture, dependency boundaries, engineering rules, testing requirements, deployment approach, and unresolved technical decisions.
- `/specs/data-model.md` defines storage systems, data structures, fields, relationships, ownership, lifecycle rules, and invariants.
- `/specs/schemas/` contains supporting schema files defining data structures and constraints referenced by `/specs/data-model.md`.
- `/specs/behavior.md` defines capabilities, their initiating sources, requirements, business rules, and externally observable effects.
- `/specs/interface.md` defines the design system, layouts, screens, components, UI states, interactions, accessibility requirements, and user-facing copy.

## Delivery Tracking

- `/specs/progress.md` records coverage, current focus, delivery status, remaining work, and verification evidence. Requirements remain in the core specifications.
- Before resuming implementation, read progress and relevant specs, then verify the recorded state against code and tests. Implement only the user-authorized scope; unscheduled items are an inventory, not permission to proceed.
- When `implement-specs` is invoked without a work scope, ask whether to resume current work, take the next eligible item, complete all remaining items, or use another scope. Saved Current Focus does not replace this choice. For multiple selected items, respect dependencies, update progress after each, and stop at the agreed scope.
- Update progress alongside implementation and tests. Mark Done only when the full item scope and required checks are complete; record remaining work, blockers, and the next concrete step before stopping.
- Reconcile progress when specs change. Reassess affected completed items as Needs review, preserve stable IDs and user choices, and keep uninspected or unmapped scope explicit.

## Working With the Specifications

- Before making a change, read every specification relevant to that change. Cross-cutting changes may require the overview and all four detailed specs. A missing overview in an older project does not block unrelated work or require automatic migration.
- Follow references between specifications instead of duplicating their rules. Resolve conflicts between overview scope and detailed requirements before dependent work; placeholders and Open Questions are not requirements.
- Respect product scope and settled decisions. Specifications have no document-level status; placeholders, proposals, and Open Questions are not requirements. Resolve gaps before implementing work that depends on them.
- Do not invent technologies, data structures, business rules, or interface behavior.
- Treat intended requirements as the comparison target for existing code. Preserve verified matches and record implementation gaps in progress; do not rewrite requirements merely to match code. An existing feature omitted from specs needs a scope decision before removal.
- If required information is missing or conflicting, identify the gap and update the appropriate specification before or with the implementation.
- Keep specifications, implementation, and tests synchronized in the same change.
