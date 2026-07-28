# Guide to `AGENTS.md`

The `/specs` directory is the source of truth for this project.

> Copy [`templates/AGENTS.md`](../templates/AGENTS.md) to the project root, next to the `specs/` directory. Place this source-of-truth declaration immediately below the `# Agent Instructions` title.
>
> Keep the filename uppercase so tools that discover `AGENTS.md` automatically can recognize it. Keep the file short: it routes agents to authoritative information but does not duplicate that information or introduce product decisions.

> ## Specification Map
>
> Map each specification to the information it owns:
>
> - `/specs/engineering.md` defines the technology stack, architecture, dependency boundaries, engineering rules, testing requirements, deployment approach, and unresolved technical decisions.
> - `/specs/data-model.md` defines storage systems, data structures, fields, relationships, ownership, lifecycle rules, and invariants.
> - `/specs/behavior.md` defines capabilities, their initiating sources, requirements, business rules, and externally observable effects.
> - `/specs/interface.md` defines the design system, layouts, screens, components, UI states, interactions, accessibility requirements, and user-facing copy.
>
> Use project-root-relative paths so every destination is unambiguous. If a project renames, moves, or splits a specification, update this map at the same time.
>
> Add another entry only when the project has an authoritative file that agents must know how to find, such as an API contract, glossary, architectural decision directory, generated-code policy, or package-specific instruction file. State what that file owns and when to read it.

> ## Working With the Specifications
>
> Define how agents use the specifications:
>
> - Before making a change, read every specification relevant to that change. Cross-cutting changes may require all four files.
> - Follow references between specifications instead of duplicating their rules.
> - Do not invent technologies, data structures, business rules, or interface behavior.
> - If required information is missing or conflicting, identify the gap and update the appropriate specification before or with the implementation.
> - Keep specifications, implementation, and tests synchronized in the same change.
>
> These are project-wide instructions, not feature-specific implementation details. Do not copy schemas, capabilities, interface rules, framework choices, or commands into `AGENTS.md`; keep each fact in its owning specification.
