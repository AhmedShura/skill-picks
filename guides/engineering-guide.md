# Engineering guide

Engineering owns how the application is built and operated: technology choices, architecture, dependency boundaries, testing, and operational constraints. Product permissions belong in behavior; stored-data semantics belong in the data model; presentation belongs in the interface.

Use the [engineering template](../templates/engineering.md) for structure and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions. Apply template formatting to new documents and authorized structural alignment; preserve existing structure during targeted updates and resumed drafts, following the [shared structure rules](spec-writing-guide.md#follow-the-template-structure).

## Define meaningful boundaries

Group technologies by the component that uses them, such as a frontend, backend, worker, CLI, mobile application, infrastructure layer, data pipeline, or shared package. For each, explain its responsibility, languages and libraries with meaningful versions, public interfaces, and local constraints. A dependency list without ownership or purpose leaves implementation decisions unresolved.

Describe the architectural style and assign each major component a responsibility. State allowed and forbidden dependency directions, communication mechanisms, and which components may access storage through which boundary. Focus on stable boundaries rather than repeating package names or the physical schema.

## Make engineering rules actionable

Record rules contributors must follow, with enough precision to check compliance:

- Code organization, naming, public APIs, and generated-code ownership.
- Validation boundaries and the authoritative contracts used at each boundary.
- Error representation, retries, and translation into safe caller-facing errors.
- Authentication and authorization mechanisms; product-specific permissions remain in behavior.
- Configuration, secrets, encryption, log redaction, and least-privilege access.
- Constraints on adding or upgrading dependencies, including licensing, size, or maintenance when relevant.
- Prohibited patterns, the approved alternative, and the reason.

Prefer a rule such as "Only the persistence module may import the database client" over an aspiration such as "Keep the architecture clean." Do not prescribe a mechanism the project has not decided to use.

## Specify verification and operation

For each applicable test level—unit, integration, end-to-end, contract, accessibility, performance, or security—name the tools, locations, scope, and expectations. Include workload thresholds where relevant. Retain the template test-level fields: use `Not applicable` with a reason, `None` for intentional absence, or an Open Question for undecided coverage.

Give exact local commands or CI jobs required for acceptance. Describe fixtures, clocks, databases, external services, doubles, cleanup, and isolation when these affect reliability.

Deployment includes local installation, embedded-host distribution, CLI delivery, and library consumption as well as hosting. Keep the template fields without inventing cloud infrastructure. Deployment guidance should let a contributor operate the system without inventing a provider or release strategy. Cover environments, hosting, build artifacts, versioning, release ownership and approvals, configuration and secret management, migration ordering and backfills, backward compatibility, rollback, and observability. Specify essential logs, metrics, traces, audits, alerts, and sensitive-data handling as applicable.

## Review coverage

Check that responsibilities and dependency rules agree, required checks are executable, and operational choices are concrete. Leave unanswered technical choices in Open Questions using the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions). Do not turn undecided infrastructure choices into defaults. Routine implementation details within agreed constraints may use engineering judgment; they do not require new product decisions or spec entries.
