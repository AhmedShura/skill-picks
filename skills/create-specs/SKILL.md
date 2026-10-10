---
name: create-specs
description: Create engineering, data-model, behavior, and interface specifications from the user's intended product through a guided conversation, for new or existing codebases, or scaffold blank templates when requested. Use when requirements should come from the user, including resuming a draft; compare existing code against settled specs without implementing the application.
---

# Create Specs

Turn the user's intended product into project-owned specifications using Spec-Driven AI, whether or not code already exists.

Use this workflow for "Help me describe what the product should do," including "I have code, but I want to define the requirements myself." Use adoption when the user wants requirements derived from the existing implementation, and updates when maintaining established specs. Follow the shared workflow-selection guidance; existing code alone is not a reason to switch to adoption.

## Resources

First read [the shared writing guide](guides/spec-writing-guide.md). As needed, read the relevant writing guide: [engineering](guides/engineering-guide.md), [data model](guides/data-model-guide.md), [behavior](guides/behavior-guide.md), or [interface](guides/interface-guide.md). Open matching [templates](templates/) only to create documents or add missing structure.

Paths are relative to this installed skill. Its resources are self-contained; the shared writing guide governs drafting, evidence, preservation, and completion.

## Create or resume intent-led specifications

1. Establish context using the shared writing guide. Develop purpose, audience, core outcomes, scope, and constraints from the user's intent. In an existing project, inspect documentation ownership and relevant compatibility constraints without inferring desired behavior from code. Do not require a new-project/existing-project menu when the user's intent is clear.
2. Work through behavior, data, interface, and engineering decisions as their dependencies become clear. Save settled decisions progressively into the four specs; use their Decision Gaps to continue across sessions.
3. Once the target requirements for the agreed scope are settled, assess existing implementation against them using the shared comparison guidance. Preserve verified matches; record partial matches, conflicts, missing functionality, and unverified areas with evidence. Surface existing features outside the target specs for a scope decision rather than assuming they should be retained or deleted. With no implementation, skip the comparison.
4. Create or reconcile the delivery inventory using the [progress guide](guides/progress-guide.md). Cover settled scope across all four specs, including unscheduled work, and record comparison findings and remaining mapping gaps. Leave current focus unselected unless the user has chosen work.
5. Add supporting schema files where needed, using suitable formats and preserving existing authoritative contracts, integrate project routing, and perform the shared completion review. Report readiness and the next decision or implementation task without starting application development.

If the user instead wants to document what the code already does, use the shared adoption evidence rules. `adopt-specs` is the dedicated entry point when available; no sibling skill or preliminary blank-template run is required. Preserve established specs and use the shared update rules for targeted changes rather than recreating them.

## Templates only

For an explicit request for blank templates, copy the four spec templates plus the empty [progress scaffold](templates/progress.md), and create or merge project routing without an interview. Preserve existing files and add only missing documents. Keep Draft status and placeholders, and do not fabricate a database, empty schema directory, or placeholder schema file. Report the result as a scaffold requiring decisions, not a finished specification.
