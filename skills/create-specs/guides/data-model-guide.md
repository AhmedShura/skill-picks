# Data model guide

The data model owns stored-data meaning, ownership, lifecycle, relationships, and invariants. Supporting schemas own separately defined structures and constraints; physical relational structures live in these files. Ordered workflows belong in behavior, and implementation boundaries belong in engineering.

Use the [data-model template](../templates/data-model.md) for structure and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions. Apply template formatting to new documents and authorized structural alignment; preserve existing structure during targeted updates and resumed drafts, following the [shared structure rules](spec-writing-guide.md#follow-the-template-structure).

## Separate global rules from storage details

A global rule should remain true when the project adds a different storage technology. Cover time semantics, identifiers at system boundaries, authority between source data and derived copies, tenant or owner scoping, and sensitive-data classification and handling. Include collection, access, redaction, residency, retention, and deletion policies where applicable.

Physical types, encodings, collation, retention settings, and technology-specific conventions belong under the storage they govern. Do not confuse an application-wide time rule with a database's timestamp precision or serialization.

## Describe every storage system

Include databases, caches, file and object stores, search indexes, analytics systems, and external providers that hold project data.

For each, establish its role, technology and meaningful version, data categories, authority, ownership, and retention. `Source of truth` is Yes or No; explain partial or field-level authority explicitly. Describe identifiers and encodings, timestamps and clock source, serialization or compression, and naming conventions.

State storage-wide constraints declaratively: availability, consistency, backup, privacy, access, size, rebuild, retention, and schema evolution. Ordered fallback or recovery sequences belong in behavior.

## Keep schema ownership unambiguous

Every storage system uses a `Schema` section recording its format, version, and structures. Name a precise format such as DBML, SQL DDL, JSON Schema, Protobuf, Avro, structured Markdown, or a provider-native contract. Use an explicit version or `Unversioned` when intentional.

Create readable schema files for application-owned structured data under `schemas/` beside the data model (normally `specs/schemas/`), including when SQL, ORM models, Zod validators, or types already exist in application code. Link each file from the relevant storage's Format entry or shared value schema. Code links identify evidence and enforcement; they do not replace schema definitions in the specs. Reuse existing spec-owned schema files rather than creating duplicates. Create the directory only when adding a real schema file; do not add placeholders or invent storage for stateless products or blank-template requests.

For relational databases, use one DBML file per independently managed database, for example `schemas/application.dbml`. Preserve another schema format when explicitly required by the user or an established specification contract. Do not embed DBML or SQL in the Markdown document. The schema file owns tables, columns, enums, indexes, and references; the data model owns purpose, ownership, lifecycle, enforcement, compatibility, and constraints the schema syntax cannot express.

For non-relational structures, use an appropriate separate schema format: JSON Schema for nested JSON documents, Protobuf or Avro for corresponding contracts, or structured Markdown field tables when no suitable machine-readable format fits. Define fields, nesting, types, requiredness, defaults, variants, and expressible constraints. A relational JSON column also needs its payload schema; do not flatten nested data into fictional tables or stop at a generic JSON/text field. Keep semantic explanations in the data model rather than repeating field definitions.

Distinguish specification ownership from runtime enforcement. Intent-led creation records settled intended structures; adoption derives observed structures from implementation evidence and flags contradictions or unknowns. Leave executable schemas and migrations in place. Record their relationship to spec schemas and how consistency is checked (generation, tests, or an explicit comparison); do not claim automatic synchronization without a mechanism. Record unsupported constraints and unresolved differences in the owning spec rather than silently discarding them. Spec authoring does not authorize changing runtime schemas or migrating data.

External providers' full schemas remain provider-owned; reference their contracts and define only the application-owned stored or derived subset. For targeted updates, create or reconcile schema files for affected data scope without migrating unrelated documentation. An implementation comparison reports missing spec schemas as coverage gaps; it does not infer new intended requirements from code.

For other technologies, document each independently addressed unit: collection, key, document, object, file, index, stream, or provider resource. Record:

- Stable name, purpose, owner, and address, such as a key pattern, path, bucket, or provider identifier.
- Shape: fields, nesting, types, nullability, defaults, and allowed values.
- Constraints: validation, uniqueness, relationships, bounds, size, ordering, and consistency.
- Enforcement: which database, application boundary, provider, or reconciliation process enforces each constraint; say `not enforced` when appropriate.
- Access paths: indexes, lookups, range queries, scans, searches, and provider queries.
- Lifecycle: creation, update compatibility, expiration, retention, migration, archival, and deletion.

For any linked schema, reference its definitions instead of repeating their shape, constraints, or indexes in Markdown. For relational structures, omit physical Shape and schema-owned Access paths entries. Keep semantic, lifecycle, and enforcement notes in the data model, along with rules the schema does not express.

Use `Value Schemas` only when multiple structures share a separately defined shape. Choose a precise schema syntax, define the shape in a spec-owned schema file, and reference it from each consumer rather than duplicating it.

## State cross-structure invariants

Record rules spanning records, entities, structures, or storage systems that must remain true regardless of which capability changes the data. Examples include cross-record uniqueness, ownership relationships, ordering, referential integrity, authoritative-versus-derived consistency, and migration compatibility. Use `None` if none apply.

Distinguish storage-enforced constraints from rules enforced at application or integration boundaries. An unenforced expectation must not be presented as an enforced invariant.

## Review coverage

Check authority and ownership for every stored unit, the enforcement of each invariant, lifecycle outcomes, and schema links. Check that application-owned structures have real spec schema files with concrete definitions, including nested payloads, and can be understood without opening implementation code. Keep one owner within the specs for each definition and verify or explicitly report the consistency limits between spec schemas and runtime enforcement. Record unresolved choices or missing coverage using the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions).
