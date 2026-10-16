# Engineering Spec

This file defines how the application is built and operated, including its technologies, architecture, dependency boundaries, implementation constraints, testing requirements, deployment approach, and unresolved technical decisions. It is the source of truth for technical choices.

## Technology Stack

### Web Interface

- Purpose: Provides server-rendered pages and browser interactions for reading, publishing, commenting on, and deleting posts.
- Technologies: Server-rendered HTML, plain CSS, and small amounts of vanilla JavaScript.
- Interfaces: Receives HTML from the backend and sends HTTP requests to backend endpoints.
- Constraints: Runs in the browser, contains no secrets, and does not use a frontend framework.

### Application Server

- Purpose: Serves the web interface and REST API, enforces the capabilities in `behavior.md`, and coordinates durable data with cached views.
- Technologies: TypeScript 5, Node.js 22, Express 5, npm, Zod, MySQL 8 through `mysql2`, and Redis 7 through `node-redis`.
- Interfaces: Serves HTML and exposes REST endpoints with JSON request and response bodies.
- Constraints: Runs on the server; uses parameterized SQL for MySQL access; stores only rebuildable data in Redis.

## Architecture

- Architectural style: Modular monolith with a server-rendered web interface and REST API.
- Components and responsibilities:
  - Route handlers: Translate HTTP requests into service calls and service results into HTML or JSON responses.
  - User, post, comment, and feed services: Implement the capabilities and business rules defined in `behavior.md`.
  - MySQL repositories: Read and write authoritative users, posts, and comments.
  - Redis cache repositories: Read, write, and invalidate rebuildable feed-page and post-view entries.
  - Web views: Render the layouts, screens, states, and components defined in `interface.md`.
- Dependency rules:
  - Route handlers may depend on services and web views.
  - Services may depend on repository interfaces.
  - Repository implementations may depend on `mysql2` or `node-redis`.
  - Route handlers, services, and web views must not issue MySQL or Redis commands directly.
  - MySQL repositories must not depend on Redis cache repositories.
- Communication: Browser clients use HTTP; route handlers call services in process; services access storage through repository interfaces.
- Data access: Only repository implementations access MySQL or Redis. MySQL is authoritative; a Redis miss or failure falls back to MySQL without preventing authoritative reads or writes.

## Engineering Rules

- Code organization: Organize code by the user, post, comment, and feed feature modules; keep HTTP translation, business rules, storage access, and view rendering in their owning layers.
- Validation: Zod schemas are authoritative for HTTP path parameters, query parameters, and request bodies and run before a route handler calls a service.
- Error handling: Services return stable typed failures; route handlers translate them into safe HTML or JSON responses and never expose stack traces, SQL, or cache details.
- Authentication and authorization mechanisms: Trusted authentication middleware supplies the current user ID; services enforce the actor and ownership requirements defined in `behavior.md`.
- Configuration and security: Read configuration from validated environment variables, keep secrets out of source control and logs, use parameterized SQL, and never trust a caller-supplied user ID as the current actor.
- Dependencies: Add or upgrade a runtime dependency only when the existing stack cannot meet the requirement and update this file when the change introduces a new technology or architectural boundary.
- Prohibited patterns: Do not access MySQL or Redis outside repositories; use repository interfaces so storage behavior remains isolated and testable.
- Prohibited patterns: Do not write cached data before its authoritative MySQL transaction commits; commit the durable change first and then invalidate related cache namespaces.
- Prohibited patterns: Do not store business-critical data only in Redis; use MySQL because Redis is disposable and rebuildable.
- Prohibited patterns: Do not introduce a frontend framework; use server-rendered HTML and vanilla JavaScript because the example intentionally demonstrates a minimal web stack.
- Product scope: See [overview.md](overview.md) for the authentication features excluded from this example.

## Testing

- Unit tests: Vitest tests service rules, validation schemas, cursor handling, and cache-key construction under `tests/unit` without networked dependencies.
- Integration tests: Vitest and Supertest exercise HTML and JSON endpoints under `tests/integration` against isolated MySQL and Redis databases, including the authorization, validation, ordering, deletion, and cache-invalidation outcomes in `behavior.md`.
- End-to-end tests: None; browser-level automation is outside this example.
- Contract tests: None; the application has no independently deployed producer or consumer.
- Accessibility tests: Axe-core checks under `tests/accessibility` cover each ready, empty, loading, error, and confirmation state; keyboard and screen-reader behavior is also checked manually against WCAG 2.2 AA.
- Performance tests: None; no performance threshold is defined for this example.
- Security tests: `npm audit` checks published dependencies; authorization cases under `tests/integration` cover unauthenticated and non-owner write attempts.
- Test environment: Each integration-test worker receives isolated MySQL and Redis namespaces, creates fixtures through repositories, clears its data after each test, and does not depend on execution order. Tests must prove that cached and uncached reads return the same result.
- Required checks: `npm run lint`, `npm run typecheck`, `npm test`, and `npm audit`.

## Deployment

- Environments: Local development and automated test only.
- Build and release: `npm run build` produces the application artifact; production release automation and rollback are outside this example.
- Hosting: None selected; production hosting is outside this example.
- Configuration and secrets: Local development and tests use validated environment variables; a production secret manager and rotation policy are outside this example.
- Migrations: MySQL schema changes use forward migrations that are applied before code requiring the new schema; production zero-downtime and rollback policies are outside this example.
- Observability: Application logs include request and stable failure identifiers and exclude post bodies, credentials, secrets, SQL, and Redis values; production metrics, tracing, dashboards, and alerting are outside this example.

## Open Questions

- None within the scope of this example.
