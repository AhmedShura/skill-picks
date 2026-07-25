# Engineering

This example describes the technologies, architecture, implementation rules, testing requirements, and deployment scope for a small social application where users publish posts and comment on them.

## Technology Stack

### Frontend

- Purpose: Provides server-rendered pages and browser interactions for publishing posts and comments.
- Technologies: HTML rendered by the server, small amounts of vanilla JavaScript, and plain CSS.
- Interfaces: Receives HTML from the backend and sends HTTP requests to its endpoints.
- Constraints: Do not introduce a frontend framework.

### Backend

- Purpose: Serves the interface and API, enforces business behavior, and manages durable data and cached copies.
- Technologies: TypeScript 5, Node.js 22, Express 5, npm, Zod, MySQL 8 through `mysql2`, and Redis 7 through `node-redis`.
- Interfaces: Serves HTML and exposes REST endpoints with JSON request and response bodies.
- Constraints: Use parameterized SQL for MySQL access; Redis may contain only rebuildable data.

## Architecture

- Architectural style: Modular monolith serving HTML and a REST API.
- Components and responsibilities:
  - Route handlers translate HTTP requests and responses.
  - Services implement business rules.
  - User, post, comment, and feed modules organize the application's capabilities.
  - Repositories isolate access to durable data and cached copies.
- Dependency rules:
  - Route handlers depend on services.
  - Only repositories may issue MySQL or Redis commands.
- Communication: Clients use HTTP; API requests and responses use JSON, while interface pages use server-rendered HTML.
- Data access:
  - MySQL is the source of truth for users, posts, and comments.
  - Redis contains only rebuildable copies of data. A Redis failure must not prevent reads or writes from using MySQL.

## Engineering Rules

- Validate HTTP path parameters, query parameters, and request bodies with Zod before processing them.
- Requests that create or delete content receive the current user's ID from trusted authentication middleware.
- Account registration, login, and session storage are outside this example's scope.
- Behavior specifications define which records the current user may change.
- Write durable data to MySQL before invalidating related Redis keys.
- Do not store business-critical data only in Redis.
- Do not introduce a frontend framework.
- Do not add another database, cache, ORM, or web framework without updating this file.

## Testing

- Use Vitest for unit tests.
- Use Supertest for HTTP integration tests.
- Integration tests use isolated MySQL and Redis databases.
- Tests must prove that cached and uncached reads return the same result.

## Deployment

- Production hosting, release automation, configuration, secrets management, migrations, and observability are outside this example's scope.

## Decision Gaps

- None within the scope of this example.
