# Data model guide

The data model owns stored-data meaning, ownership, lifecycle, relationships, and invariants. Supporting schemas own separately defined structures and constraints; physical relational structures live in these files. Ordered workflows belong in behavior, and implementation boundaries belong in engineering.

Use the [data-model template](../templates/data-model.md) for structure and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions.

## Separate global rules from storage details

A global rule should remain true when the project adds a different storage technology. Cover time semantics, identifiers at system boundaries, authority between source data and derived copies, tenant or owner scoping, and sensitive-data classification and handling. Include collection, access, redaction, residency, retention, and deletion policies where applicable.

Physical types, encodings, collation, retention settings, and technology-specific conventions belong under the storage they govern. Do not confuse an application-wide time rule with a database's timestamp precision or serialization.

## Describe every storage system

Include databases, caches, file and object stores, search indexes, analytics systems, and external providers that hold project data.

For each, establish its role, technology and meaningful version, data categories, authority, ownership, and retention. `Source of truth` is Yes or No; explain partial or field-level authority explicitly. Describe identifiers and encodings, timestamps and clock source, serialization or compression, and naming conventions.

State storage-wide constraints declaratively: availability, consistency, backup, privacy, access, size, rebuild, retention, and schema evolution. Ordered fallback or recovery sequences belong in behavior.

## Keep schema ownership unambiguous

Every storage system uses a `Schema` section recording its format, version, and structures. Name a precise format such as DBML, SQL DDL, JSON Schema, Protobuf, Avro, structured Markdown, or a provider-native contract. Use an explicit version or `Unversioned` when intentional.

The optional `schemas/` directory holds separate schema definitions in DBML, SQL DDL, JSON Schema, Protobuf, Avro, or another appropriate format. Link each file from the relevant storage's Format entry or shared value schema. Preserve existing authoritative contracts at their current locations and reference them rather than copying them into `schemas/`. Create the directory only when adding a real schema file; do not add placeholders.

For non-relational storage, keep concise shapes inline in the data model. Use linked files for reusable definitions or contracts maintained separately, such as `schemas/event.schema.json` or `schemas/message.proto`.

For relational databases, prefer DBML with one file per independently managed database under `schemas/`. Link it from the storage's Format entry, for example `schemas/application.dbml`. Do not embed DBML or SQL in the Markdown document. The schema file owns tables, columns, enums, indexes, and references; the data model owns purpose, ownership, lifecycle, local invariants, enforcement, and compatibility notes. Preserve an established authoritative schema contract and make its relationship to any documentation explicit.

For other technologies, document each independently addressed unit: collection, key, document, object, file, index, stream, or provider resource. Record:

- Stable name, purpose, owner, and address, such as a key pattern, path, bucket, or provider identifier.
- Shape: fields, nesting, types, nullability, defaults, and allowed values.
- Constraints: validation, uniqueness, relationships, bounds, size, ordering, and consistency.
- Enforcement: which database, application boundary, provider, or reconciliation process enforces each constraint; say `not enforced` when appropriate.
- Access paths: indexes, lookups, range queries, scans, searches, and provider queries.
- Lifecycle: creation, update compatibility, expiration, retention, migration, archival, and deletion.

For any linked schema, reference its definitions instead of repeating their shape, constraints, or indexes in Markdown. For relational structures, omit physical Shape and schema-owned Access paths entries. Keep semantic, lifecycle, and enforcement notes in the data model, along with rules the schema does not express.

Use `Value Schemas` only when multiple structures share a separately defined shape. Choose a precise schema syntax, define the shape inline or link its authoritative file, and reference it from each consumer rather than duplicating it.

## State cross-structure invariants

Record rules spanning records, entities, structures, or storage systems that must remain true regardless of which capability changes the data. Examples include cross-record uniqueness, ownership relationships, ordering, referential integrity, authoritative-versus-derived consistency, and migration compatibility. Use `None` if none apply.

Distinguish storage-enforced constraints from rules enforced at application or integration boundaries. An unenforced expectation must not be presented as an enforced invariant.

## Review before marking ready

Check authority and ownership for every stored unit, the enforcement of each invariant, lifecycle outcomes, and schema links. Ensure the same schema definition is not maintained in two places. Record unresolved choices or missing coverage using the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions).
