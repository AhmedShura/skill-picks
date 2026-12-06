# Engineering Spec

This file defines how the application is built and operated, including its technologies, architecture, dependency boundaries, implementation constraints, testing requirements, deployment approach, and unresolved technical decisions. It is the source of truth for technical choices.

<!-- Required structure: preserve canonical headings, order, and field labels. Retain inapplicable required sections with a reason. Only explicitly optional sections may be omitted. Resolve placeholders and material Open Questions before dependent implementation. -->

## Technology Stack

<!-- Repeat for each meaningful technical boundary. -->

### [System or Component Name]

- Purpose: [responsibility]
- Technologies: [languages, frameworks, libraries, and versions]
- Interfaces: [APIs, protocols, packages, or other boundaries]
- Constraints: [component-specific restrictions]
- Supported platforms and compatibility: [platforms, runtime/host versions, compatibility requirements or unresolved choices]

## Architecture

- Architectural style: [style]
- Components and responsibilities:
  - [component]: [responsibility]
- Dependency rules:
  - [component] may depend on [component or abstraction]
  - [component] must not depend on [component or technology]
- Communication: [how components interact]
- Interface and protocol contracts: [owned APIs, tools, commands, messages, or package contracts and their boundaries]
- Runtime lifecycle: [startup, shutdown, background work, resource cleanup, and restart behavior; not applicable with reason for non-runtime artifacts]
- Data access: [which components access storage and through which boundary]

## Engineering Rules

- Code organization: [rule]
- Validation: [rule]
- Error handling: [rule]
- Authentication and authorization mechanisms: [rule]
- Configuration and security: [rule]
- Dependencies: [rule]
- Prohibited patterns: Do not use [technology or pattern]; use [approved alternative] because [reason].

## Testing

- Unit tests: [tool, location, and expectations]
- Integration tests: [tool, location, dependencies, and expectations]
- End-to-end tests: [tool, location, covered journeys, and expectations, or none]
- Contract tests: [tool, producer and consumer scope, and expectations, or none]
- Accessibility tests: [automated and manual tools, scope, and standard, or none]
- Performance tests: [tool, scenario, workload, and threshold, or none]
- Security tests: [static analysis, dependency scanning, dynamic checks, or none]
- Test environment: [fixtures, services, and isolation rules]
- Required checks: [commands or CI jobs]

## Deployment

<!-- Applies to hosted services, local/embedded applications, CLIs, and libraries. Do not invent cloud infrastructure. -->
- Environments: [environments]
- Build and release: [workflow]
- Hosting: [host/platform, local execution, or not applicable with reason]
- Installation and distribution: [how users obtain, install, and start the application or consume the package]
- Upgrades and rollback: [compatibility, upgrade and recovery policy, or unresolved decision]
- Configuration and secrets: [management approach]
- Migrations: [ordering and compatibility rules]
- Observability: [required signals and tools]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
