# Behavior Specification

This file defines how users read and contribute posts and comments.

# Capability: View Feed

## Purpose

Return the newest posts for the main feed.

## Sources

- Type: `user_action`
  - Trigger: A user opens the feed or requests the next page.
- Type: `api_request`
  - Endpoint: `GET /api/posts`

## Input

- `cursor`: Optional opaque pagination cursor.
- `limit`: Optional integer from 1 to 50; defaults to 20.

## Context

- Redis and MySQL connections.

## Authorization

- Public; authentication is not required.

## Preconditions

- If supplied, the cursor must be valid.

## Process

1. Read the feed cache generation token. If it is missing, atomically initialize it with a new random token that has at least 128 bits of entropy and a 2-minute time to live.
2. Build the page key from the generation token, cursor, and limit.
3. Return the cached page when it exists and validates against the feed-page JSON Schema.
4. Otherwise, read posts and authors from MySQL in descending `created_at`, `id` order.
5. Include each post's comment count and create the next cursor when another page exists.
6. Atomically cache the result for 60 seconds and refresh the generation token's 2-minute time to live only if that token has not changed during the read, then return it. Treat an invalid cached value or unavailable Redis as a cache miss and return the MySQL result without caching it.

## Effects

- The response contains a feed page and optional next cursor.
- A rebuildable Redis cache entry may be created.

## Emitted Events

- None.

## Errors

- `InvalidCursor`: The cursor cannot be decoded or contains invalid values.
- `FeedUnavailable`: MySQL cannot return the feed. This error may be retried.

## Idempotency

- Repeating the same request does not change durable data.

## Concurrency

- Cursor pagination uses both `created_at` and `id` so equal timestamps have stable ordering.
- A read that overlaps cache invalidation must not write its result under the new feed generation token.

## Observability

- Log request ID, result count, duration, and whether the response was a cache hit or miss.
- Record cache-hit, cache-miss, and MySQL-error counters.

## Test Scenarios

- The first page returns newest posts first.
- A valid cursor returns the next non-overlapping page.
- A cache hit and cache miss return the same shape.
- An invalid cached value is ignored and the MySQL result is returned.
- An expired or evicted generation key creates a fresh token and cannot make an older entry reachable again.
- The feed still loads when Redis is unavailable.

# Capability: View Post

## Purpose

Return one post and its conversation.

## Sources

- Type: `user_action`
  - Trigger: A user opens a post from the feed or a direct link.
- Type: `api_request`
  - Endpoint: `GET /api/posts/:postId`

## Input

- `postId`: Required positive post ID.

## Context

- Redis and MySQL connections.

## Authorization

- Public; authentication is not required.

## Preconditions

- The post exists.

## Process

1. Read the post cache generation token. If it is missing, atomically initialize it with a new random token that has at least 128 bits of entropy and a 10-minute time to live.
2. Return `post:v1:{postId}:{generation}` when that entry exists and validates against the post-view JSON Schema.
3. Otherwise, load the post, its author, and its ordered comments with their authors from MySQL.
4. Atomically cache the result for 5 minutes and refresh the generation token's 10-minute time to live only if that token has not changed during the read, then return it. Treat an invalid cached value or unavailable Redis as a cache miss and return the MySQL result without caching it.

## Effects

- The response contains the post and its comments.
- A rebuildable Redis cache entry may be created.

## Emitted Events

- None.

## Errors

- `PostNotFound`: The post does not exist.
- `PostViewUnavailable`: MySQL cannot return the post. This error may be retried.

## Idempotency

- Repeating the same request does not change durable data.

## Concurrency

- A read racing with a committed comment or deletion must not write its result under the new post generation token.

## Observability

- Log request ID, post ID, duration, result, and whether the response was a cache hit or miss.

## Test Scenarios

- An existing post returns its comments oldest first.
- A missing post returns `PostNotFound`.
- A cache hit and cache miss return the same shape.
- An invalid cached value is ignored and the MySQL result is returned.
- An expired or evicted generation key creates a fresh token and cannot make an older entry reachable again.
- The post still loads when Redis is unavailable.
- A concurrent comment or deletion does not leave stale post data cached.

# Capability: Create Post

## Purpose

Publish a new post by the current user.

## Sources

- Type: `user_action`
  - Trigger: The user submits the new-post form.
- Type: `api_request`
  - Endpoint: `POST /api/posts`

## Input

- `body`: Required text. After trimming, it must contain 1 to 500 characters.

## Context

- Authenticated user ID and current UTC time.

## Authorization

- The requester must be authenticated as an existing user.

## Preconditions

- The author still exists.

## Process

1. Trim and validate the body.
2. Insert the post into MySQL.
3. After the transaction commits, atomically replace the feed cache generation token with a new random token and a 2-minute time to live. If Redis is unavailable, preserve the committed post and allow older feed entries to expire within 60 seconds.
4. Return the created post.

## Effects

- One post is stored in MySQL.
- New feed reads use the replacement generation token when Redis is available.

## Emitted Events

- None.

## Errors

- `InvalidPostBody`: The body is empty or longer than 500 characters.
- `AuthorNotFound`: The authenticated user no longer exists.
- `PostCreateFailed`: MySQL cannot store the post. No success is reported.

## Idempotency

- The capability is not idempotent; each successful submission creates one post.
- The interface disables duplicate submission while a request is pending.

## Concurrency

- Concurrent valid submissions create separate posts.

## Observability

- Log request ID, author ID, created post ID, duration, and result. Do not log the post body.

## Test Scenarios

- A signed-in user creates a valid post.
- Empty and overlong bodies are rejected.
- An unauthenticated requester is rejected.
- A Redis failure does not undo a committed MySQL write.

# Capability: Add Comment

## Purpose

Add a comment to an existing post.

## Sources

- Type: `user_action`
  - Trigger: The user submits the comment form on a post.
- Type: `api_request`
  - Endpoint: `POST /api/posts/:postId/comments`

## Input

- `postId`: Required positive post ID.
- `body`: Required text. After trimming, it must contain 1 to 300 characters.

## Context

- Authenticated user ID and current UTC time.

## Authorization

- The requester must be authenticated as an existing user.

## Preconditions

- The target post exists.

## Process

1. Validate the post ID and trimmed body.
2. Insert the comment into MySQL.
3. After the transaction commits, atomically replace the post and feed cache generation tokens with new random tokens and set their respective TTLs to 10 and 2 minutes. If Redis is unavailable, preserve the committed comment and allow older post and feed entries to expire within 5 minutes and 60 seconds respectively.
4. Return the created comment.

## Effects

- One comment is stored in MySQL.
- New post and feed reads use the replacement generation tokens when Redis is available.

## Emitted Events

- None.

## Errors

- `InvalidCommentBody`: The body is empty or longer than 300 characters.
- `PostNotFound`: The target post does not exist.
- `CommentCreateFailed`: MySQL cannot store the comment.

## Idempotency

- The capability is not idempotent; each successful submission creates one comment.

## Concurrency

- Concurrent valid comments are stored separately and ordered by `created_at`, then `id`.
- A comment racing with post deletion fails with `PostNotFound`.

## Observability

- Log request ID, author ID, post ID, comment ID, duration, and result. Do not log the comment body.

## Test Scenarios

- A signed-in user comments on an existing post.
- An unknown post and invalid body are rejected.
- Two simultaneous comments are both retained in stable order.
- A Redis failure does not undo a committed MySQL write.

# Capability: Delete Post

## Purpose

Let an author remove their own post and its comments.

## Sources

- Type: `user_action`
  - Trigger: The author confirms deletion.
- Type: `api_request`
  - Endpoint: `DELETE /api/posts/:postId`

## Input

- `postId`: Required positive post ID.

## Context

- Authenticated user ID.

## Authorization

- Only the post's author may delete it.

## Preconditions

- The post exists.

## Process

1. Load the post from MySQL.
2. Verify that the current user is its author.
3. Delete the post in MySQL; its comments are deleted by the foreign key rule.
4. After the transaction commits, atomically replace the post and feed cache generation tokens with new random tokens and set their respective TTLs to 10 and 2 minutes. If Redis is unavailable, preserve the committed deletion and allow older post and feed entries to expire within 5 minutes and 60 seconds respectively.

## Effects

- The post and all its comments are removed from MySQL.
- New post and feed reads use the replacement generation tokens when Redis is available.

## Emitted Events

- None.

## Errors

- `PostNotFound`: The post does not exist.
- `PostDeleteForbidden`: The current user is not the author.
- `PostDeleteFailed`: MySQL cannot complete the deletion.

## Idempotency

- Repeating a successful deletion returns `PostNotFound` and makes no further change.

## Concurrency

- Only one concurrent deletion can succeed.
- A comment that races with deletion either commits before the cascade or fails because the post no longer exists.

## Observability

- Log request ID, actor ID, post ID, duration, and result.
- Record successful, forbidden, and failed deletion counters.

## Test Scenarios

- An author deletes their post and its comments.
- Another user cannot delete the post.
- Deleting an unknown post returns `PostNotFound`.
- A Redis failure does not undo a committed deletion.
