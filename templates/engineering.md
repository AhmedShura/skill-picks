# Engineering

This file defines the technologies, architecture, technical constraints, implementation rules, testing requirements, and deployment approach for the project. It prevents contributors and AI agents from inventing technical decisions.

## Technology Stack

> Organize the selected technologies under the applicable standard sections below. Omit sections that do not apply to the project, or add new sections for meaningful technology boundaries that these standard sections do not represent.

> For each applicable section, record its purpose, technologies, interfaces, and constraints. Add another section only when the project has a meaningful technology boundary that these standard sections do not represent. Replace the following example with the sections and decisions for the project:

### Frontend

- Purpose: Provides the browser interface and client-side interactions.
- Technologies: TypeScript, React, and Vite.
- Interfaces: Calls the backend JSON API over HTTPS.
- Constraints: Must not access databases, external-provider credentials, or other server-side secrets.

### Backend

- Purpose: Enforces business behavior and provides authenticated access to application data.
- Technologies: TypeScript, Node.js, and Fastify.
- Interfaces: Exposes a JSON API to the frontend and accesses storage through repositories.
- Constraints: All authorization and access to secrets occur on the server.

### Shared Core

- Purpose: Shares stable request types and validation schemas between the frontend and backend.
- Technologies: A framework-independent TypeScript workspace package using Zod.
- Interfaces: Imported by both applications through its public package exports.
- Constraints: Must not depend on browser, server, database, or UI framework code.

## Architecture

> Describe the system's overall structure and the rules connecting its major parts. Focus on responsibilities and relationships. Do not repeat technology choices from Technology Stack or data structures from `data-model.md`.

- Architectural style: `[modular monolith, client-server, services, layered application, or other]`
- Components and responsibilities: `[major parts and what each one owns]`
- Dependency rules: `[which parts may depend on or import which other parts]`
- Communication: `[how parts interact through calls, APIs, events, or messages]`
- Data access: `[which parts may access storage and how access is isolated]`

## Engineering Rules

Define implementation rules that apply across the project. Include code organization, validation, error handling, configuration, security, dependency usage, and prohibited patterns. Business permissions and outcomes belong in `behavior.md`.

- Code organization: `[module, directory, or ownership rules]`
- Validation: `[tool, authoritative schemas, and required boundaries]`
- Error handling: `[error representation, propagation, and boundary translation]`
- Authentication and authorization mechanisms: `[technical enforcement approach]`
- Configuration and security: `[configuration access and sensitive-data rules]`
- Dependency rules: `[when dependencies may be added or updated]`
- Prohibited patterns: `Do not use [technology or pattern]; use [approved alternative] because [reason].`

## Testing

Define the testing tools, required test types, test locations, and checks that must pass before a change is accepted.

- Unit tests: `[tool, location, and expectations]`
- Integration tests: `[tool, location, and expectations]`
- End-to-end tests: `[tool, location, and expectations, or none]`
- Test environment: `[fixtures, databases, external services, and isolation rules]`
- Required checks: `[commands or CI jobs]`

## Deployment

Define environments, build and release processes, configuration and secrets management, hosting, migrations, and essential observability.

- Environments: `[local, test, staging, production, and others]`
- Build and release: `[artifact and deployment workflow]`
- Hosting: `[provider or platform]`
- Configuration and secrets: `[management approach]`
- Migrations: `[deployment ordering and compatibility rules]`
- Observability: `[logging, metrics, tracing, error reporting, and sensitive-data rules]`

## Decision Gaps

Record unresolved technical questions that block implementation. Contributors and AI agents must not silently decide anything listed here.

- `[question that needs a decision, owner, and target date if known]`
