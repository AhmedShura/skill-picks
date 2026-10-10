---
name: update-specs
description: Maintain established project specifications when intended requirements change or implementation needs comparison with the specs, checking intent before changing requirements. Use with Spec-Driven AI's engineering, data-model, behavior, and interface documents; not to automatically rewrite requirements from code or implement the changes.
---

# Update Specs

Evolve the project's specifications while keeping their ownership and cross-references coherent.

Use this workflow for "My requirements have changed" or "Check whether the code matches my specs." A comparison may leave the requirements unchanged and record only implementation gaps. Creation and adoption establish specs; updates maintain them.

## Resources

First read [the shared writing guide](guides/spec-writing-guide.md). As needed, read the relevant writing guide: [engineering](guides/engineering-guide.md), [data model](guides/data-model-guide.md), [behavior](guides/behavior-guide.md), or [interface](guides/interface-guide.md). Open matching [templates](templates/) only to create documents or add missing structure.

Paths are relative to this installed skill. Its resources are self-contained; the shared writing guide governs drafting, evidence, preservation, and completion.

## Establish the change

Read the project map, relevant specs, saved Decision Gaps, and existing delivery progress. Determine whether the request concerns new intended behavior, reconciliation with changed implementation, or both. Ask only if the distinction is unclear and changes the result.

If no specs exist, select the starting point from user intent: guided creation for desired requirements, or adoption for documenting current implementation. Establish specs within the requested scope using the shared guidance; do not select adoption solely because code exists. The dedicated `create-specs` and `adopt-specs` entry points are optional; preserve existing documentation ownership.

## Requested changes

1. Identify affected requirements, capabilities, data, interfaces, and engineering constraints. Inspect implementation when needed for compatibility or feasibility.
2. Resolve missing decisions using the shared drafting rules. Apply settled changes to the owning specs and linked schemas together.
3. Preserve capability names where meaning is unchanged. Update spec references together when renaming or removing a capability.
4. Record migration, compatibility, and rollout decisions in engineering when relevant; do not execute them.

## Implementation drift

1. Establish comparison scope from the request, diff, history, or relevant implementation. Uncommitted edits are not automatically intentional requirements.
2. Compare using the shared comparison guidance, including missing and unverified scope. Summarize meaningful differences with source paths and affected requirements. Resolve ambiguous intent through the shared evidence rules before changing settled requirements; a clear request to assess code against established specs needs no reconfirmation of those requirements.
3. Keep confirmed defects as implementation deviations. Leave internal details outside the specs' ownership out of the spec update.

Reconcile the delivery inventory using the [progress guide](guides/progress-guide.md), creating it if missing. Account for newly settled scope and confirmed implementation deviations, mark affected completed items Needs review, and repair references when scope changes. Preserve IDs, unaffected evidence, and user-selected ordering; record any scope still awaiting mapping. Update routing when tracking is introduced or destinations change, and perform the shared completion review. Explain when specifications are ready but implementation still differs.
