---
name: create-specs
description: Create or resume product specs from user intent, for new or existing codebases. Use for guided requirements discovery or explicitly requested blank templates; not implementation-derived adoption or maintenance of established specs.
---

# Create Specs

Read the [shared writing guide](guides/spec-writing-guide.md) first and follow its context, drafting, ownership, evidence, routing, and completion rules. It links subject guides; read them as needed and read matching templates whenever creating, editing, or reviewing specs. Follow the shared required-structure contract; match the template format exactly and add no unsolicited prose, fields, or headings. Ask before replacing manual or uncertain-origin structural edits unless migration is already authorized. All resource paths are relative to this skill.

## Create or resume

Run discovery as a continuous conversation, one focused question at a time. If the product idea is not yet explained, start with a simple invitation such as “What would you like your app to do?” Do not combine audience, outcomes, scope, and constraints into an opening questionnaire. If the user already supplied the idea or is resuming, ask about the next material gap instead.

Follow the shared guide's [question flow](guides/spec-writing-guide.md#ask-and-save-decisions): use an in-chat question tool when available, wait for the answer, and adapt each follow-up.

1. Establish purpose, users, outcomes, scope, and constraints from user intent. Save purpose, users, and product scope progressively in the overview using the [overview guide](guides/overview-guide.md). Existing code informs compatibility, not desired requirements; code presence alone does not select adoption.
2. Develop behavior, data, interface, and engineering decisions in dependency order. For visual UIs, follow the interface guide's [visual-direction checkpoint](guides/interface-guide.md#settle-visual-direction) before treating appearance as settled. Save settled decisions and Open Questions progressively in their owning specs.
3. Once target requirements for the agreed scope are settled, compare existing implementation using the shared guide. Record matches, partial matches or conflicts, missing functionality, and unverified areas. Surface omitted existing features for a scope decision. Skip comparison when no implementation exists.
4. Create or reconcile delivery tracking using the [progress guide](guides/progress-guide.md), covering settled scope and recording unmapped areas. Leave Current Focus unselected unless the user has chosen work.
5. Create spec-owned schemas for application-owned structured data using the [data model guide](guides/data-model-guide.md#keep-schema-ownership-unambiguous); existing executable schemas are not a substitute. Integrate project routing and perform the shared completion review. Report reviewed coverage, gaps, and the next decision or implementation task.

If the request instead derives specs from code or maintains established specs, follow the shared guide's adoption or update rules; sibling skills are optional.

## Templates only

For an explicit blank-template request, copy missing spec templates, including the [overview](templates/overview.md), and the empty [progress scaffold](templates/progress.md), then create or merge project routing without an interview. Preserve existing files and placeholders. None of the spec templates has a document-level status; the overview uses optional Open Questions and the four detailed specs use Open Questions. Do not fabricate a database or placeholder schema files or directories. Report the result as a scaffold requiring decisions.
