# Guide to `data-model.md`

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

> Place this definition immediately below the `# Data Model Spec` title. It tells people and LLMs that this file owns the project's stored data and data-level rules.
>
> The template also contains HTML comments with common storage types, schema formats, ownership models, and lifecycle choices. Those comments are editing guidance: they are visible in the Markdown source but hidden when rendered. Keep applicable entries, delete unused optional entries, and duplicate storage or structure sections as needed.

> ## Global Data Rules
>
> Include only logical rules that apply across every storage technology. A rule belongs here if it would remain true after adding another database, cache, file store, or external provider.
>
> Typical global rules cover:
>
> - Time semantics
> - Identifier representation at system boundaries
> - Authority between source data and derived copies
> - Tenant or ownership scoping
> - Sensitive-data classification and handling
>
> Physical types, encodings, retention settings, and technology-specific rules belong under the relevant storage system.

> ## Storage
>
> Create one subsection for every database, cache, file store, search index, analytics system, object store, or external provider that holds project data.

> ### Role
>
> Explain why the storage exists, what it contains, whether it is authoritative, who owns its data, and how long that data is retained.

> ### Data Representation
>
> Record storage-specific types and conventions, including identifiers, timestamp precision and timezone handling, encodings or serialization, compression, collation, and naming conventions.

> ### Rules
>
> State declarative constraints that apply to the storage system as a whole. Examples include consistency, availability, backup, privacy, rebuild, access, size, retention, and schema-evolution requirements.
>
> Do not put ordered workflows or fallback sequences here; those are behaviors.

> ### Schema
>
> Use the `Schema` heading for every storage technology. Record:
>
> - **Format** — DBML, SQL DDL, JSON Schema, Protobuf, Avro, structured Markdown, or a precise provider-native format.
> - **Version** — the schema or format version.
> - **Structures** — the tables, collections, keys, documents, objects, files, indexes, streams, or provider resources.
>
> Use DBML for relational databases when possible. Define relational enums in DBML and keep each entity's purpose, ownership, lifecycle, local invariants, enforcement, and compatibility notes close to its table and fields.
>
> For other technologies, treat every independently addressed unit as a structure. Describe each structure with:
>
> - **Name** — its stable name.
> - **Purpose** — what it represents and why it exists.
> - **Ownership** — who owns or manages it.
> - **Address** — its table, collection, key pattern, path, bucket, index, stream, or provider identifier.
> - **Shape** — fields, properties, types, nullability, defaults, allowed values, and nesting.
> - **Constraints** — validation, uniqueness, relationships, size, ordering, and consistency rules.
> - **Enforcement** — the mechanism that enforces each constraint.
> - **Access paths** — indexes, lookup patterns, range queries, searches, or provider queries.
> - **Lifecycle** — creation, expiration, retention, migration, compatibility, archival, and deletion outcomes.
>
> Add `Value Schemas` when multiple structures refer to a shared JSON Schema, provider type, or other separately defined value shape.
>
> Distinguish constraints enforced by storage from rules enforced at an application or integration boundary. Do not describe an unenforced expectation as an invariant.

> ## Cross-Structure Invariants
>
> Record rules involving more than one record, entity, structure, or storage system. These rules must remain true regardless of which capability changes the data.
>
> Examples include cross-record uniqueness, ownership relationships, ordering guarantees, referential integrity, authoritative-versus-derived consistency, and migration compatibility that cannot be owned by a single structure. Write `None` when no cross-structure invariants exist.
