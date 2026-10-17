---
name: update-specs
description: Maintain established specs when requirements change or compare implementation against them. Use to update Spec-Driven AI documents and delivery gaps; not to silently derive intent from code or implement changes.
---

# Update Specs

Read the [shared writing guide](guides/spec-writing-guide.md) first and follow its context, drafting, ownership, evidence, routing, and completion rules. It links subject guides; read them as needed and read matching templates whenever creating, editing, or reviewing specs. Follow the shared required-structure contract; match the template format exactly and add no unsolicited prose, fields, or headings. Ask before replacing manual or uncertain-origin structural edits unless migration is already authorized. All resource paths are relative to this skill.

Read the project map, existing overview, relevant detailed specs, Open Questions, and delivery progress. Determine whether the request changes intended requirements, assesses implementation alignment, or both; ask only when ambiguity affects the result. If specs are absent, follow shared creation or adoption guidance according to user intent, without requiring sibling skills.

## Changed requirements

For unresolved changes or ambiguous comparison findings, follow the shared [question flow](guides/spec-writing-guide.md#ask-and-save-decisions): use an in-chat question tool when available, ask one focused question, wait for the answer, and adapt each follow-up to it.

1. Maintain the overview when purpose, users, or product scope changes, following the [overview guide](guides/overview-guide.md); check consistency with detailed specs. Identify affected capabilities, data, interfaces, and engineering constraints. Inspect implementation as needed for compatibility or feasibility.
2. Resolve missing decisions and apply settled changes to owning specs and linked schemas together.
3. Preserve capability names when meaning is unchanged; repair references on renames or removal.
4. Record relevant migration, compatibility, and rollout decisions in engineering without executing them.

## Implementation comparison

Establish comparison scope from the request, diff, history, or relevant implementation. Follow the shared comparison and evidence rules, reporting differences with source paths and affected requirements, including missing and unverified areas. Uncommitted changes do not establish intent. An alignment request needs no reconfirmation of settled requirements; confirmed defects remain implementation deviations. Exclude internal details outside spec ownership.

## Reconcile and finish

Use the [progress guide](guides/progress-guide.md) to reconcile affected delivery items or introduce missing tracking. Include newly settled scope and confirmed deviations; mark affected Done items Needs review. Preserve stable IDs, unaffected evidence, and selected ordering, and record unmapped scope. Update routing when destinations change or tracking is introduced, then perform the shared completion review. Settled requirements may remain unchanged while implementation still differs.
