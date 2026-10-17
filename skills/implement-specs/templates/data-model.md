# Data Model Spec

This file defines the data the application owns, where it is stored, how entities relate, and which data-level rules must always hold. It is the source of truth for storage, fields, relationships, ownership, and invariants.

<!-- Required structure: preserve canonical headings, order, and field labels. Retain inapplicable required sections with a reason. Only explicitly optional sections may be omitted. Resolve placeholders and material Open Questions before dependent implementation. -->

## Global Data Rules

- Time semantics: [rule]
- Identifier representation at system boundaries: [rule]
- Authority policy: [rule]
- Tenant or ownership scoping: [rule]
- Sensitive-data handling: [rule]

## Storage

<!-- Repeat for each persistent store, transient memory store, or external provider holding project data. Provider-owned schemas may be referenced; define app-owned stored/derived shapes separately. -->

### [Storage Name]

#### Role

- Technology: [technology or provider]
- Data stored: [categories of data]
- Source of truth: [Yes or No]
- Ownership: [owner]
- Retention: [duration or deletion rule]

#### Data Representation

- Identifiers: [type and encoding]
- Timestamps: [type, precision, and timezone handling]
- Encoding or serialization: [format and rules]
- Naming: [convention]

#### Rules

- [storage-wide rule]

#### Schema

<!-- Create real schema definitions under schemas/ for application-owned structured data, even when executable schemas exist. Use one <database>.dbml per relational database and an appropriate schema file for nested/non-relational data. Code links are evidence/enforcement, not substitutes. Reference provider-owned contracts without copying their full schemas. Create no empty directory or placeholder schema files. -->
- Format: [schema format and artifact link]
- Version: [version]
- Structures: [stored units]
- Implementation mapping: [runtime schemas or migrations, intended versus observed basis, and consistency check or verification gap]

##### Structures

<!-- Repeat per stored unit. Reference linked definitions without repeating their shape, constraints, or indexes. Keep semantic, lifecycle, and enforcement notes here. Relational physical structures belong in the linked schema. -->

###### [Structure Name]

- Name: [stable name]
- Purpose: [responsibility]
- Ownership: [owner]
- Address: [table/key/path/resource identifier, or not applicable with reason for non-addressable transient values]
- Shape: [reference to the spec-owned definition; omit physical shape for relational storage]
- Constraints: [rules not defined in the linked schema; reference schema-owned constraints]
- Enforcement: [mechanisms]
- Access paths: [non-relational lookups and queries; omit schema-owned indexes]
- Lifecycle: [lifecycle rules]

##### Value Schemas

<!-- Optional: shared shapes referenced by multiple structures. Link the spec-owned schema definitions used by each consumer. -->

- [shared value schema name and link]

## Cross-Structure Invariants

- [cross-structure invariant, or None]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
