# Engineering Spec

This file defines how the application is built and operated, including its technologies, architecture, dependency boundaries, implementation constraints, testing requirements, deployment approach, and unresolved technical decisions. It is the source of truth for technical choices.

<!-- Keep applicable sections. Resolve placeholders and material Open Questions before implementing dependent work. -->

## Technology Stack

<!-- Repeat for each meaningful technical boundary. -->

### [System or Component Name]

- Purpose: [responsibility]
- Technologies: [languages, frameworks, libraries, and versions]
- Interfaces: [APIs, protocols, packages, or other boundaries]
- Constraints: [component-specific restrictions]

## Architecture

- Architectural style: [style]
- Components and responsibilities:
  - [component]: [responsibility]
- Dependency rules:
  - [component] may depend on [component or abstraction]
  - [component] must not depend on [component or technology]
- Communication: [how components interact]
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

- Environments: [environments]
- Build and release: [workflow]
- Hosting: [provider or platform]
- Configuration and secrets: [management approach]
- Migrations: [ordering and compatibility rules]
- Observability: [required signals and tools]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
