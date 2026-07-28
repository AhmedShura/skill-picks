# Data Model Spec

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

<!-- Keep the sections that apply to the project and delete unused optional entries. -->

## 1. Global Data Rules

<!-- Examples: UTC storage, business timezone, clock authority, timestamp meaning, and precision. -->
- Time semantics: [rule]

<!-- Examples: UUID string, ULID, opaque string, decimal string, or provider-native identifier. -->
- Identifier representation at system boundaries: [rule]

<!-- Define how authoritative data, derived copies, caches, replicas, imports, and external ownership relate. -->
- Authority policy: [rule]

<!-- Examples: global, per tenant, per organization, per workspace, per user, shared, or not applicable. -->
- Tenant or ownership scoping: [rule]

<!-- Cover classification, collection, access, encryption, redaction, residency, retention, and deletion. -->
- Sensitive-data handling: [rule]

## 2. Storage

<!--
Copy this entire storage subsection for every system that holds project data.
Examples: relational database, document database, key-value store, cache,
object storage, file system, search index, analytics warehouse, or external provider.
-->

### [Storage Name]

#### Role

<!-- Name the product, service, standard, or provider and its meaningful version. -->
- Technology: [technology or provider]

<!-- List the entities, documents, files, events, cached views, or other data categories held here. -->
- Data stored: [categories of data]

<!-- Allowed values: Yes or No. Explain partial or field-level authority when needed. -->
- Source of truth: [Yes or No]

<!-- Examples: application, platform, tenant, organization, workspace, user, or external provider. -->
- Ownership: [owner]

<!-- Examples: permanent, until account deletion, fixed duration, legal hold, TTL, or inherited from each structure. -->
- Retention: [duration or deletion rule]

#### Data Representation

<!-- Examples: UUID, ULID, integer, decimal string, composite key, provider ID, or content hash. -->
- Identifiers: [type and encoding]

<!-- Include physical type, precision, timezone, serialization, and clock source. -->
- Timestamps: [type, precision, and timezone handling]

<!-- Examples: UTF-8, JSON, JSONL, Avro, Protobuf, binary, image format, collation, or compression. -->
- Encoding or serialization: [format and rules]

<!-- Cover tables, columns, collections, documents, keys, buckets, paths, indexes, and files as applicable. -->
- Naming: [convention]

#### Rules

<!--
Copy the item for storage-wide availability, consistency, backup, privacy,
rebuild, access, size, retention, or schema-evolution rules.
-->

- [storage-wide rule]

#### Schema

<!-- Common formats: DBML, SQL DDL, JSON Schema, Protobuf, Avro, OpenAPI schema, structured Markdown, or provider-native format. -->
- Format: [schema format]

<!-- Use a number, date, semantic version, provider version, or "Unversioned" when intentionally unversioned. -->
- Version: [version]

<!-- List tables, collections, keys, documents, objects, files, indexes, streams, or provider resources. -->
- Structures: [stored units]

##### Structures

<!--
For relational storage, replace the structured fields below with a DBML or SQL
code block containing tables, fields, enums, indexes, references, and notes.

For document, key-value, object, file, search, analytics, or provider storage,
copy the subsection below for every independently addressed stored unit.
-->

###### [Structure Name]

<!-- A stable table, collection, key, object, file, index, stream, or provider-resource name. -->
- Name: [stable name]

<!-- Explain what this structure represents and why it exists. -->
- Purpose: [responsibility]

<!-- Examples: application, tenant, organization, workspace, user, or external provider. -->
- Ownership: [owner]

<!-- Examples: table, collection, key pattern, path, bucket, index, topic, URL, or provider ID. -->
- Address: [physical address]

<!-- Include fields, properties, types, nullability, defaults, allowed values, and nested structures. -->
- Shape: [value shape]

<!-- Include validation, uniqueness, relationships, bounds, ordering, size, and consistency requirements. -->
- Constraints: [rules]

<!-- Map every constraint to a database constraint, application boundary, provider, reconciliation process, or "not enforced." -->
- Enforcement: [mechanisms]

<!-- Examples: primary key, unique index, secondary index, lookup key, range query, full-text search, scan, or provider query. -->
- Access paths: [supported lookups and queries]

<!-- Cover creation, update compatibility, expiration, archival, retention, migration, and deletion outcomes. -->
- Lifecycle: [lifecycle rules]

##### Value Schemas

<!--
Optional. Delete this section when structures fully define their own values.
Otherwise use JSON Schema, Protobuf, Avro, provider-native syntax, or another precise format.
-->

```text
[Shared value schema definitions]
```

## 3. Cross-Structure Invariants

<!--
Copy the item for rules spanning multiple records, structures, or storage systems.
Examples: cross-record uniqueness, ownership, ordering, referential integrity,
authoritative-versus-derived consistency, and migration compatibility.
Write "None" when no cross-structure invariants exist.
-->

- [cross-structure invariant]
