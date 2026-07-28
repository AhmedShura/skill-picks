# Guide to `engineering.md`

This file defines how the application is built and operated, including its technologies, architecture, dependency boundaries, implementation constraints, testing requirements, deployment approach, and unresolved technical decisions. It is the source of truth for technical choices.

> Place this definition immediately below the `# Engineering Spec` title. It tells people and LLMs what this specification owns.
>
> The template also contains HTML comments with common choices and examples. Those comments are editing guidance: they are visible in the Markdown source but hidden when rendered. Keep applicable entries, delete unused optional entries, and add project-specific boundaries or rules when necessary.

> ## Technology Stack
>
> Create one subsection for each meaningful system or component boundary, such as a frontend, backend, worker, mobile application, CLI, data pipeline, infrastructure layer, or shared package.
>
> For each boundary, record:
>
> - **Purpose** — the responsibility the component owns.
> - **Technologies** — languages, frameworks, libraries, runtimes, package managers, and meaningful versions.
> - **Interfaces** — how other components or external systems interact with it.
> - **Constraints** — restrictions that apply specifically to this component.
>
> Avoid listing dependencies without explaining where and why they are used.

> ## Architecture
>
> Describe the system's overall shape and the rules connecting its major parts:
>
> - **Architectural style** names the organizing approach, such as a modular monolith, client-server system, layered application, event-driven system, or set of services.
> - **Components and responsibilities** assign clear ownership to the major parts.
> - **Dependency rules** state which parts may and must not depend on one another.
> - **Communication** records whether parts interact through calls, APIs, events, messages, files, or scheduled work.
> - **Data access** identifies which parts may access storage and how that access is isolated.
>
> Focus on stable responsibilities and boundaries. Do not repeat the technology list or physical data model.

> ## Engineering Rules
>
> Record implementation rules that apply across the project:
>
> - Code and module organization
> - Validation boundaries and authoritative schemas
> - Error representation and boundary translation
> - Authentication and authorization mechanisms
> - Configuration, secrets, and security requirements
> - Rules for adding or upgrading dependencies
> - Prohibited technologies or patterns and their approved alternatives
>
> Describe the technical mechanisms used to enforce authentication and authorization without restating product-specific permissions or outcomes.

> ## Testing
>
> Name the tools, locations, environments, and expectations for every applicable test level. The template includes unit, integration, end-to-end, contract, accessibility, performance, and security testing; delete types that do not apply or explicitly record `None` when the absence is an intentional decision.
>
> Include exact local commands or CI jobs required before a change is accepted. Describe fixtures, clocks, databases, external services, test doubles, cleanup, and isolation rules when contributors need them for reliable tests.

> ## Deployment
>
> Record environments, build and release workflow, hosting, configuration and secrets management, migration ordering, compatibility and rollback rules, and essential observability.
>
> Keep operational requirements concrete enough that an implementation does not silently choose a provider, release strategy, or logging policy.

> ## Decision Gaps
>
> List unresolved technical questions that block or materially change implementation. Include an owner and target date when known, or write `None` when there are no gaps.
>
> Contributors and AI agents should surface these gaps instead of silently deciding them. Remove an item once its decision has been incorporated into the appropriate section.
