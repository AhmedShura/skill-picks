---
name: adopt-specs
description: Create engineering, data-model, behavior, and interface specifications from what an existing codebase does, using code, tests, schemas, and documentation as evidence. Use when the user wants to document the existing implementation or resume adoption; flag defects and uncertain intent without silently redesigning or implementing the product.
---

# Adopt Specs

Establish an evidence-backed baseline of an existing project using Spec-Driven AI.

Use this workflow for "Document what this code already does." Create the spec documents directly; no create-specs or blank-template run is needed first. If the user wants to define the intended product themselves, follow the shared creation guidance even when code exists. For maintenance of established specs, follow the shared update guidance.

## Resources

First read [the shared writing guide](guides/spec-writing-guide.md). As needed, read the relevant writing guide: [engineering](guides/engineering-guide.md), [data model](guides/data-model-guide.md), [behavior](guides/behavior-guide.md), or [interface](guides/interface-guide.md). Open matching [templates](templates/) only to create documents or add missing structure.

Paths are relative to this installed skill. Its resources are self-contained; the shared writing guide governs drafting, evidence, preservation, and completion.

## Establish a current baseline

1. Establish scope and documentation ownership using the shared writing guide. Inspect manifests, entry points, architecture boundaries, tests, schemas and migrations, API contracts, UI routes and components, and operational configuration as applicable.
2. Build an inventory of components, storage, capabilities and initiating sources, and interface destinations. Track inspected and uninspected areas. In a large repository, agree a bounded application or domain and proceed incrementally.
3. Present supported findings and important contradictions. Ask about intent the evidence cannot establish, following the shared evidence rules. Document confirmed defects as implementation deviations, without changing code.
4. Progressively draft the four specs and applicable schema documents. Retain useful source paths and outstanding coverage gaps in their owning documents so adoption can resume.
5. Build or reconcile the delivery inventory using the [progress guide](guides/progress-guide.md). Account for settled scope across all four specs, explicitly list unmapped areas, and record implementation evidence. Mark unverified coverage Needs review; do not infer Done from code presence or spec readiness.
6. Integrate routing and perform the shared completion review, reporting baseline coverage and remaining deviations.

If no meaningful implementation exists, or the user chooses to define requirements from their intent, use the guided creation workflow from the shared writing guide. If adoption is already complete, perform the requested targeted reconciliation instead of regenerating the baseline. `create-specs` and `update-specs` are the dedicated entry points when available; no sibling skill is required.
