# Data Model Spec

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

## 1. Global Data Rules

- Time semantics: All timestamps represent UTC.
- Identifier representation at system boundaries: IDs are serialized as positive decimal strings in HTML, JSON, and cursors so large MySQL IDs are not rounded by clients.
- Authority policy: MySQL is authoritative for users, posts, and comments; non-authoritative or derived data must never override its authoritative source.
- Tenant or ownership scoping: The application is not multi-tenant. Users own their profiles and authored content as defined by each MySQL table, while all visitors share the public feed and post views.
- Sensitive-data handling: This example stores only public profile and authored-content fields. Credentials, sessions, email addresses, and other private account data are outside its scope and must not be added to cached views.

## 2. Storage

### MySQL

#### Role

- Technology: MySQL 8
- Data stored: Users, posts, and comments
- Source of truth: Yes
- Ownership: Application
- Retention: Defined by each entity's lifecycle

#### Data Representation

- Identifiers: Primary IDs use `BIGINT UNSIGNED AUTO_INCREMENT`; foreign keys use the same unsigned `BIGINT` representation.
- Timestamps: Timestamps use `DATETIME(3)`, contain UTC values, and are supplied by the application clock.
- Encoding or serialization: Text uses the `utf8mb4` character set and `utf8mb4_0900_ai_ci` collation.
- Naming: Table, column, index, and foreign-key names use `snake_case`.

#### Rules

- A successful write is not reported until MySQL commits it.
- Foreign keys enforce relationships between records.
- MySQL runs in strict SQL mode so values that exceed column limits are rejected rather than truncated.

#### Schema

- Format: DBML
- Version: `1`
- Structures: `users`, `posts`, and `comments` tables and their indexes and references

##### Structures

```dbml
Project social_example {
  database_type: 'MySQL'

  Note: '''
  MySQL is the source of truth for users, posts, and comments.
  IDs are unsigned auto-incrementing BIGINT values.
  DATETIME(3) values contain UTC timestamps.
  '''
}

Table users {
  id bigint [pk, increment, note: 'Unsigned user ID.']
  username varchar(50) [not null, note: 'Unique lowercase public username. Contains 3 to 50 lowercase letters, numbers, or underscores.']
  display_name varchar(100) [not null, note: 'Trimmed name shown in the interface. Contains 1 to 100 characters.']
  created_at datetime(3) [not null, note: 'UTC creation time.']

  indexes {
    username [unique, name: 'users_username_unique']
  }

  Note: '''
  Purpose:
  Represents a person who can publish posts and comments.

  Ownership:
  The user owns their profile identity and authored content.

  Lifecycle:
  User deletion is outside this example's scope.

  Enforcement:
  - MySQL enforces the primary key, required fields, username uniqueness, and maximum column lengths.
  - The application boundary enforces the lowercase username format, trims display_name, enforces minimum character lengths, and supplies the UTC creation timestamp.
  '''
}

Table posts {
  id bigint [pk, increment, note: 'Unsigned post ID.']
  author_id bigint [not null, note: 'Unsigned ID of the user who wrote the post.']
  body varchar(500) [not null, note: 'Trimmed post text.']
  created_at datetime(3) [not null, note: 'UTC creation time.']
  updated_at datetime(3) [not null, note: 'UTC time of the latest update.']

  indexes {
    author_id [name: 'posts_author_id_index']
    (created_at, id) [name: 'posts_feed_index']
  }

  Note: '''
  Purpose:
  Represents content published by one user.

  Ownership:
  The author owns the post.

  Lifecycle:
  Posts are hard-deleted. Deleting a post also hard-deletes its comments.

  Rules:
  - A post belongs to exactly one author.
  - body is trimmed and contains 1 to 500 characters.
  - updated_at equals created_at when the post is first created.

  Enforcement:
  - MySQL enforces the primary key, required fields, author foreign key, and maximum body length.
  - The application boundary trims body, enforces its minimum character length, supplies UTC timestamps, and sets updated_at equal to created_at on creation.
  '''
}

Table comments {
  id bigint [pk, increment, note: 'Unsigned comment ID.']
  post_id bigint [not null, note: 'Unsigned ID of the parent post.']
  author_id bigint [not null, note: 'Unsigned ID of the user who wrote the comment.']
  body varchar(300) [not null, note: 'Trimmed comment text.']
  created_at datetime(3) [not null, note: 'UTC creation time.']

  indexes {
    (post_id, created_at, id) [name: 'comments_post_index']
    author_id [name: 'comments_author_id_index']
  }

  Note: '''
  Purpose:
  Represents a response written by one user on one post.

  Ownership:
  The author owns the comment; its lifecycle is also governed by its parent post.

  Lifecycle:
  Direct comment deletion is outside this example's scope. Deleting the parent post hard-deletes the comment.

  Rules:
  - A comment belongs to exactly one post and one author.
  - body is trimmed and contains 1 to 300 characters.
  - Comments are read oldest first, ordered by created_at and then id.

  Enforcement:
  - MySQL enforces the primary key, required fields, post and author foreign keys, cascade behavior, and maximum body length.
  - The application boundary trims body, enforces its minimum character length, and supplies the UTC creation timestamp.
  - Repository queries enforce the required created_at, id read ordering.
  '''
}

Ref: posts.author_id > users.id [delete: restrict]
Ref: comments.post_id > posts.id [delete: cascade]
Ref: comments.author_id > users.id [delete: restrict]
```

### Redis

#### Role

- Technology: Redis 7
- Data stored: Cached feed pages and individual post views
- Source of truth: No
- Ownership: Application
- Retention: Every cached value has a time to live

#### Data Representation

- Identifiers: MySQL IDs embedded in keys and JSON values use positive decimal strings; cache-generation identifiers use opaque random tokens with at least 128 bits of entropy.
- Timestamps: Cached timestamps use RFC 3339 UTC strings with millisecond precision and are derived from MySQL `DATETIME(3)` values.
- Encoding or serialization: Keys are UTF-8 strings, values are JSON encoded, and expiration is expressed in seconds.
- Naming: Keys use colon-separated, lowercase segments beginning with the stable structure version.

#### Rules

- Every cached value must be reproducible from MySQL.
- Redis data is disposable and must never be required to restore or interpret authoritative MySQL records.
- Staleness is bounded by each entry type's time to live.

#### Schema

- Format: Structured Markdown keyspace definitions with JSON Schema 2020-12 values
- Version: `1`
- Structures: Feed generation key, feed page entry, post generation key, and post view entry

##### Structures

###### Feed Generation Key

- Name: Feed generation key
- Purpose: Identify the current namespace for feed page entries.
- Ownership: Application-managed derived metadata.
- Address: `feed:v1:generation`
- Shape: Redis string containing an opaque random token with at least 128 bits of entropy
- Constraints: The token must not use a reusable fixed default.
- Enforcement: The cache repository enforces token shape; Redis enforces expiration.
- Access paths: Exact-key lookup
- Lifecycle: Expires after 2 minutes and leaves no permanent data.

###### Feed Page Entry

- Name: Feed page entry
- Purpose: Cache one page of recent posts for an exact pagination request.
- Ownership: Application-managed derived data; MySQL remains authoritative.
- Address: `feed:v1:{generation}:{limit}:{cursor-or-first}`
- Shape: JSON value that validates against `#/$defs/feedPage` in the value schemas
- Constraints:
  - The key is derived from the current generation token, exact opaque cursor, and validated limit used to produce the page.
  - IDs inside the JSON value are decimal strings.
- Enforcement:
  - The cache repository validates values against `#/$defs/feedPage`, with `date-time` format assertion enabled, and constructs keys from validated request values.
  - Redis enforces expiration.
- Access paths: Exact-key lookup using the current generation token, requested limit, and cursor
- Lifecycle: Expires after 60 seconds; entries not addressed by the current generation token expire normally.

###### Post Generation Key

- Name: Post generation key
- Purpose: Identify the current namespace for one post's view entries.
- Ownership: Application-managed derived metadata.
- Address: `post:v1:{postId}:generation`
- Shape: Redis string containing an opaque random token with at least 128 bits of entropy
- Constraints:
  - `postId` is the positive decimal-string ID of the related MySQL post.
  - The token must not use a reusable fixed default.
- Enforcement: The cache repository enforces the post ID and token shapes; Redis enforces expiration.
- Access paths: Exact-key lookup using the post ID
- Lifecycle: Expires after 10 minutes and leaves no permanent data after its related post is deleted.

###### Post View Entry

- Name: Post view entry
- Purpose: Cache one post together with its author and ordered comments.
- Ownership: Application-managed derived data; MySQL remains authoritative.
- Address: `post:v1:{postId}:{generation}`
- Shape: JSON value that validates against `#/$defs/postView` in the value schemas
- Constraints:
  - The post ID encoded in the key must match the post ID in the cached value.
  - Comments are ordered by creation time, then ID.
  - IDs inside the JSON value are decimal strings.
- Enforcement:
  - The cache repository validates values against `#/$defs/postView`, with `date-time` format assertion enabled, and verifies that the key and value post IDs match.
  - The MySQL repository query supplies the required comment ordering.
  - Redis enforces expiration.
- Access paths: Exact-key lookup using the post ID and current generation token
- Lifecycle: Expires after 5 minutes; entries not addressed by the current generation token expire normally.

##### Value Schemas

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://example.test/schemas/redis-cache-v1.json",
  "title": "Redis cache value schemas",
  "$defs": {
    "id": {
      "type": "string",
      "pattern": "^[1-9][0-9]*$"
    },
    "utcTimestamp": {
      "type": "string",
      "format": "date-time",
      "pattern": "Z$"
    },
    "author": {
      "type": "object",
      "additionalProperties": false,
      "required": ["id", "username", "displayName"],
      "properties": {
        "id": { "$ref": "#/$defs/id" },
        "username": {
          "type": "string",
          "minLength": 3,
          "maxLength": 50,
          "pattern": "^[a-z0-9_]+$"
        },
        "displayName": {
          "type": "string",
          "minLength": 1,
          "maxLength": 100
        }
      }
    },
    "feedPost": {
      "type": "object",
      "additionalProperties": false,
      "required": ["id", "body", "createdAt", "author", "commentCount"],
      "properties": {
        "id": { "$ref": "#/$defs/id" },
        "body": { "type": "string", "minLength": 1, "maxLength": 500 },
        "createdAt": { "$ref": "#/$defs/utcTimestamp" },
        "author": { "$ref": "#/$defs/author" },
        "commentCount": { "type": "integer", "minimum": 0 }
      }
    },
    "comment": {
      "type": "object",
      "additionalProperties": false,
      "required": ["id", "body", "createdAt", "author"],
      "properties": {
        "id": { "$ref": "#/$defs/id" },
        "body": { "type": "string", "minLength": 1, "maxLength": 300 },
        "createdAt": { "$ref": "#/$defs/utcTimestamp" },
        "author": { "$ref": "#/$defs/author" }
      }
    },
    "feedPage": {
      "type": "object",
      "additionalProperties": false,
      "required": ["posts", "nextCursor"],
      "properties": {
        "posts": {
          "type": "array",
          "items": { "$ref": "#/$defs/feedPost" },
          "maxItems": 50
        },
        "nextCursor": {
          "type": ["string", "null"],
          "minLength": 1
        }
      }
    },
    "postView": {
      "type": "object",
      "additionalProperties": false,
      "required": ["post", "comments"],
      "properties": {
        "post": {
          "type": "object",
          "additionalProperties": false,
          "required": ["id", "body", "createdAt", "updatedAt", "author"],
          "properties": {
            "id": { "$ref": "#/$defs/id" },
            "body": { "type": "string", "minLength": 1, "maxLength": 500 },
            "createdAt": { "$ref": "#/$defs/utcTimestamp" },
            "updatedAt": { "$ref": "#/$defs/utcTimestamp" },
            "author": { "$ref": "#/$defs/author" }
          }
        },
        "comments": {
          "type": "array",
          "items": { "$ref": "#/$defs/comment" }
        }
      }
    }
  }
}
```

## 3. Cross-Structure Invariants

- MySQL is authoritative for users, posts, and comments; Redis contains only derived data.
- Every Redis value must be reproducible entirely from committed MySQL data.
- Cached data must never be written to MySQL or used to restore missing MySQL records.
- IDs and relationships represented in Redis must correspond to the same entities and relationships in MySQL.
