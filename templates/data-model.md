# Data Model

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

## Contents

- [1. Global Data Rules](#1-global-data-rules) — logical rules that apply across every storage technology
- [2. Storage](#2-storage) — each storage system's role, representation, rules, and physical schema
  - **Role** — why the storage exists, what it holds, whether it is authoritative, who owns it, and how long its data is retained
  - **Data Representation** — storage-specific types, encodings, serialization, precision, and naming conventions
  - **Rules** — declarative constraints that apply to the storage system as a whole
  - **Schema** — the physical structures, relationships, value shapes, constraints, access paths, and lifecycle definitions
    - **Structures** — independently addressed stored units such as tables, keys, documents, objects, indexes, or files
    - **Value Schemas** — optional shared type or value definitions referenced by physical structures when their format is defined separately
- [3. Cross-Structure Invariants](#3-cross-structure-invariants) — rules spanning multiple records, entities, physical structures, or storage systems

## 1. Global Data Rules

Define only logical rules that apply across the entire data model regardless of storage technology. A rule belongs here only if it would remain true after adding another storage technology. Put physical types, encodings, retention settings, and other technology-specific choices under the relevant storage. Put structure-specific purpose, ownership, lifecycle, and rules beside that structure in the authoritative storage's schema.

- Time semantics: `[timezone and meaning used throughout the system]`
- Identifier representation at system boundaries: `[API, event, or serialization rule, if universal]`
- Authority policy: `[universal rule for authoritative and derived copies]`
- Tenant or ownership scoping: `[cross-structure rule or not applicable]`
- Sensitive-data handling: `[classification, access, or encryption rule shared by all stores]`

## 2. Storage

Create one subsection for each database, file store, cache, analytics system, or external provider that holds project data. Keep each storage system's physical schema, key patterns, document structures, or object layout inside its subsection.

### [Storage Name]

#### Role

- Technology: `[technology or provider]`
- Data stored: `[categories of data]`
- Source of truth: `[Yes or No]`
- Ownership: `[system, tenant, user, or external party]`
- Retention: `[storage-wide duration or deletion rule]`

#### Data Representation

- Identifiers: `[storage-specific type and encoding]`
- Timestamps: `[storage-specific type, precision, and timezone handling]`
- Encoding or serialization: `[character set, collation, JSON, binary, or other]`
- Naming: `[table, key, bucket, index, or path convention]`

#### Rules

- `[declarative availability, consistency, backup, privacy, rebuild, access, or schema-evolution constraint]`

Keep operation sequences, retry and fallback behavior, invalidation triggers, and concurrency handling in `behavior.md`.

#### Schema

Use this heading for every storage technology. Do not rename it to `DBML Schema`, `Key Schema`, `Document Shape`, or another technology-specific heading.

- Format: `[DBML, JSON Schema, structured Markdown, or provider-native format]`
- Version: `[schema or format version]`
- Structures: `[tables, keys, documents, objects, indexes, or other stored units]`

Put the physical definitions under a `##### Structures` subsection so every storage follows the same hierarchy. Add `##### Value Schemas` after it when structures reference shared schemas that are defined separately.

Use DBML for relational databases. Define relational enums in DBML and record each entity's purpose, ownership, lifecycle, local invariants, enforcement mechanisms, and compatibility requirements in its table and field notes. Distinguish constraints enforced by the storage system from constraints enforced at an application or integration boundary; do not describe an unenforced expectation as a storage invariant.

For other storage technologies, treat every independently addressed stored unit as a physical structure, just as each relational table is a structure. For example, document a cache generation key separately from the entries it selects. List physical structures first, then place shared value schemas or type definitions in a `Value Schemas` subsection and reference them from each structure. Use the most precise standard or provider-native format available. Define allowed values and compatibility behavior inside that schema. When no single notation covers the storage system, use structured Markdown with the following fields for every structure:

- Name: `[stable structure name]`
- Purpose: `[what the structure represents and why it exists]`
- Ownership: `[who owns or manages the stored data]`
- Address: `[table, key pattern, path, bucket, index, or identifier]`
- Shape: `[fields, properties, types, nullability, and defaults]`
- Constraints: `[validation, uniqueness, relationships, size, or consistency rules]`
- Enforcement: `[storage constraint, application boundary, external system, reconciliation process, or explicitly not enforced; map each constraint to its mechanism]`
- Access paths: `[indexes, lookup patterns, or supported queries]`
- Lifecycle: `[expiration, retention, migration, compatibility, and deletion outcomes; define the operations that cause lifecycle changes in behavior.md]`

## 3. Cross-Structure Invariants

Define rules involving more than one record, entity, physical structure, or storage system. These rules must remain true regardless of which capability changes the data. Include cross-storage migration or compatibility sequencing here only when it cannot be owned by one storage schema.

- `[relationship, uniqueness, ownership, ordering, or consistency rule]`
