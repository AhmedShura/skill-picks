# Data Model Spec

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

<!-- Keep applicable sections. Resolve placeholders and material Open Questions before implementing dependent work. -->

# Global Data Rules

- Time semantics: [rule]
- Identifier representation at system boundaries: [rule]
- Authority policy: [rule]
- Tenant or ownership scoping: [rule]
- Sensitive-data handling: [rule]

# Storage

<!-- Repeat for each storage system. -->

## [Storage Name]

### Role

- Technology: [technology or provider]
- Data stored: [categories of data]
- Source of truth: [Yes or No]
- Ownership: [owner]
- Retention: [duration or deletion rule]

### Data Representation

- Identifiers: [type and encoding]
- Timestamps: [type, precision, and timezone handling]
- Encoding or serialization: [format and rules]
- Naming: [convention]

### Rules

- [storage-wide rule]

### Schema

<!-- Link existing authoritative contracts in place. For new separate schemas, use schemas/ with an appropriate format (DBML, SQL DDL, JSON Schema, Protobuf, Avro, etc.). Prefer one <database>.dbml per relational database; keep concise non-relational shapes inline. Create no empty directory or placeholder schema files. -->
- Format: [schema format and artifact link]
- Version: [version]
- Structures: [stored units]

#### Structures

<!-- Repeat per stored unit. Reference linked definitions without repeating their shape, constraints, or indexes. Keep semantic, lifecycle, and enforcement notes here. Relational physical structures belong in the linked schema. -->

##### [Structure Name]

- Name: [stable name]
- Purpose: [responsibility]
- Ownership: [owner]
- Address: [physical address]
- Shape: [inline non-relational shape or reference to a linked definition; omit physical shape for relational storage]
- Constraints: [rules not defined in the linked schema; reference schema-owned constraints]
- Enforcement: [mechanisms]
- Access paths: [non-relational lookups and queries; omit schema-owned indexes]
- Lifecycle: [lifecycle rules]

#### Value Schemas

<!-- Optional: shared shapes referenced by multiple structures. Define inline or replace the block with a link to the authoritative schema file. -->

```text
[Shared value schema definitions]
```

## Cross-Structure Invariants

- [cross-structure invariant, or None]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
