---
name: adopt-specs
description: Create or resume specs from an existing implementation using code, tests, schemas, and docs as evidence. Use to document current behavior while flagging defects and uncertain intent; not to redesign or implement the product.
---

# Adopt Specs

Read the [shared writing guide](guides/spec-writing-guide.md) first and follow its context, drafting, ownership, evidence, routing, and completion rules. It links subject guides; read them as needed. Use matching templates for new documents, requested structural reviews, and authorized structural alignment. Preserve existing structure during targeted updates and resumed drafts; consult templates only when needed to express the change. Structural reviews report deviations without authorizing repairs. Follow the shared rules for resolving structural obstacles and preserving custom content. All resource paths are relative to this skill.

## Establish a baseline

When evidence leaves a material decision unresolved, follow the shared [question flow](guides/spec-writing-guide.md#ask-and-save-decisions): use an in-chat question tool when available, ask one focused question, wait for the answer, and adapt each follow-up to it.

1. Establish scope and documentation ownership. Inspect relevant manifests, entry points, architecture boundaries, tests, schemas and migrations, API contracts, UI routes and components, and operational configuration.
2. Inventory components, storage, capabilities and initiating sources, and interface destinations. Track inspected and uninspected areas. For large repositories, agree a bounded application or domain and proceed incrementally.
3. Present supported findings and contradictions. Ask about intent evidence cannot establish; use the shared evidence rules for suspected and confirmed defects.
4. Draft the overview using the [overview guide](guides/overview-guide.md), deriving supported context from evidence and asking about purpose, users, or exclusions evidence cannot establish. Keep unresolved context in Open Questions; missing features do not establish non-goals. Progressively draft the four detailed specs and applicable schemas, retaining useful source paths and coverage gaps in their owning documents for resumption.
5. Integrate routing and perform the shared completion review, reporting baseline coverage, evidence, verification limits, and remaining deviations in chat.

Create documents directly; no preliminary template run is needed. If no meaningful implementation exists or the user wants to define requirements themselves, follow shared creation guidance. If adoption is complete, reconcile the requested changes using shared update guidance. Neither requires a sibling skill.
