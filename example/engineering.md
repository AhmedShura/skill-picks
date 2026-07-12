# Engineering Specification

This example describes a small social application where users publish posts and comment on them.

## Runtime and Languages

- Runtime: Node.js 22
- Language: TypeScript 5
- Package manager: npm

## Frontend

- Use server-rendered HTML with small amounts of vanilla JavaScript.
- Use plain CSS for styling.
- Do not introduce a frontend framework.

## Backend

- Framework: Express 5
- API style: REST with JSON request and response bodies
- Architecture: One application organized into user, post, comment, and feed modules
- Database queries: Parameterized SQL through `mysql2`

## Data and Storage

- Primary database: MySQL 8
- Cache: Redis 7 through `node-redis`
- MySQL is the source of truth for users, posts, and comments.
- Redis contains only rebuildable copies of data. A Redis failure must not prevent reads or writes from using MySQL.

## Validation

- Use Zod schemas for HTTP input validation.
- Validate path parameters, query parameters, and request bodies before processing them.

## Authentication and Authorization

- Requests that create or delete content receive the current user's ID from trusted authentication middleware.
- Account registration, login, and session storage are outside this example's scope.
- Behavior specifications define which records the current user may change.

## Testing

- Use Vitest for unit tests.
- Use Supertest for HTTP integration tests.
- Integration tests use isolated MySQL and Redis databases.
- Tests must prove that cached and uncached reads return the same result.

## Code and Architecture Rules

- Route handlers translate HTTP requests and responses; business rules belong in services.
- Repositories are the only modules that issue MySQL or Redis commands.
- Write durable data to MySQL before invalidating related Redis keys.
- Do not store business-critical data only in Redis.
- Do not add another database, cache, ORM, or web framework without updating this file.

