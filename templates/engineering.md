# Engineering Spec

This file defines how the application is built and operated, including its technologies, architecture, dependency boundaries, implementation constraints, testing requirements, deployment approach, and unresolved technical decisions. It is the source of truth for technical choices.

<!-- Keep the sections that apply to the project and delete unused optional entries. -->

## Technology Stack

<!--
Copy this subsection for every meaningful technical boundary.
Common boundaries: Web Frontend, Mobile App, Backend API, Worker,
CLI, Shared Core, Infrastructure, Data Pipeline, or Browser Extension.
-->

### [System or Component Name]

<!-- State the single responsibility this boundary owns. -->
- Purpose: [responsibility]

<!-- Include languages, runtimes, frameworks, libraries, package managers, and meaningful versions. -->
- Technologies: [languages, frameworks, libraries, and versions]

<!-- Examples: HTTP API, events, messages, package exports, command line, files, or provider SDK. -->
- Interfaces: [APIs, protocols, packages, or other boundaries]

<!-- Examples: browser-only, server-only, offline-capable, no secrets, or no framework dependency. -->
- Constraints: [component-specific restrictions]

## Architecture

<!-- Common styles: modular monolith, client-server, layered application, hexagonal, event-driven, services, or serverless. -->
- Architectural style: [style]

<!-- Copy the nested item for every major component, module, service, application, or worker. -->
- Components and responsibilities:
  - [component]: [responsibility]

<!-- State allowed directions and prohibited dependencies. Copy the nested item as needed. -->
- Dependency rules:
  - [component] may depend on [component or abstraction]
  - [component] must not depend on [component or technology]

<!-- Examples: in-process calls, HTTP, GraphQL, gRPC, WebSocket, events, queues, shared files, or scheduled jobs. -->
- Communication: [how components interact]

<!-- Identify direct access, repository boundaries, ORM or query layers, and components prohibited from accessing storage. -->
- Data access: [which components access storage and through which boundary]

## Engineering Rules

<!-- Examples: feature modules, packages, layers, naming, public APIs, generated code, or ownership boundaries. -->
- Code organization: [rule]

<!-- Name authoritative schemas and required boundaries: UI, API, message, environment, database, or external integration. -->
- Validation: [rule]

<!-- Examples: typed results, exceptions, error codes, retries, boundary translation, and safe caller-facing messages. -->
- Error handling: [rule]

<!-- Name mechanisms such as sessions, tokens, middleware, policy checks, role checks, ownership checks, or service identity. -->
- Authentication and authorization mechanisms: [rule]

<!-- Cover environment configuration, secret storage, encryption, logging redaction, and least-privilege access. -->
- Configuration and security: [rule]

<!-- State when dependencies may be added or upgraded and any approval, license, size, or maintenance constraints. -->
- Dependencies: [rule]

<!-- Name disallowed technologies or patterns, the approved alternative, and the reason. Copy as needed. -->
- Prohibited patterns: Do not use [technology or pattern]; use [approved alternative] because [reason].

## Testing

<!-- For every applicable test type, name its tool, location, scope, and expectations. Delete unused optional entries. -->

- Unit tests: [tool, location, and expectations]
- Integration tests: [tool, location, dependencies, and expectations]
- End-to-end tests: [tool, location, covered journeys, and expectations, or none]
- Contract tests: [tool, producer and consumer scope, and expectations, or none]
- Accessibility tests: [automated and manual tools, scope, and standard, or none]
- Performance tests: [tool, scenario, workload, and threshold, or none]
- Security tests: [static analysis, dependency scanning, dynamic checks, or none]

<!-- Describe fixtures, clocks, databases, external services, test doubles, cleanup, and parallel isolation. -->
- Test environment: [fixtures, services, and isolation rules]

<!-- Use exact local commands or CI job names. -->
- Required checks: [commands or CI jobs]

## Deployment

<!-- Examples: local, test, preview, development, staging, production, region-specific, or tenant-specific. -->
- Environments: [environments]

<!-- Describe build artifacts, versioning, CI/CD, approvals, rollout, rollback, and release ownership. -->
- Build and release: [workflow]

<!-- Examples: cloud provider, container platform, serverless platform, app store, on-premises, or static hosting. -->
- Hosting: [provider or platform]

<!-- Describe environment variables, secret manager, rotation, access, and environment-specific overrides. -->
- Configuration and secrets: [management approach]

<!-- State ordering, backward compatibility, rollback, data backfill, and zero-downtime requirements. -->
- Migrations: [ordering and compatibility rules]

<!-- Cover structured logs, metrics, traces, audit logs, dashboards, alerts, error reporting, and sensitive-data rules. -->
- Observability: [required signals and tools]

## Decision Gaps

<!--
Record questions that block or materially change implementation.
Include an owner and target date when known. Write "None" when there are no gaps.
-->

- [unresolved technical question, owner, and target date]
