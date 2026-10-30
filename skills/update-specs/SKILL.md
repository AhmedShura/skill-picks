---
name: update-specs
description: Revise established requirements without implementing them, or review implementation alignment with specs. Use for requirements-only edits and alignment reviews; ordinary coding does not require this skill.
---

# Update Specs

Read the [shared writing guide](guides/spec-writing-guide.md) first and follow its context, drafting, ownership, evidence, routing, and completion rules. It links subject guides; read them as needed. Use matching templates for new documents, requested structural reviews, and authorized structural alignment. Preserve existing structure during targeted updates and resumed drafts; consult templates only when needed to express the change. Structural reviews report deviations without authorizing repairs. Follow the shared rules for resolving structural obstacles and preserving custom content. All resource paths are relative to this skill.

Use the project map to read task-relevant sections and Open Questions, consulting the overview when product context is needed. Reuse unchanged context instead of rereading whole documents. Determine whether the request changes intended requirements, assesses implementation alignment, or both; ask only when ambiguity affects the result. If specs are absent, follow shared creation or adoption guidance according to user intent, without requiring sibling skills.

This skill handles documentation and review requests without changing application code. Ordinary coding follows the project’s `AGENTS.md` rules and synchronizes approved spec changes in the same task; do not turn it into a separate prerequisite workflow.

## Changed requirements

For unresolved changes or ambiguous comparison findings, follow the shared [question flow](guides/spec-writing-guide.md#ask-and-save-decisions): use an in-chat question tool when available, ask one focused question, wait for the answer, and adapt each follow-up to it.

1. Maintain the overview when purpose, users, or product scope changes, following the [overview guide](guides/overview-guide.md); check consistency with detailed specs. Identify affected capabilities, data, interfaces, and engineering constraints. Inspect implementation as needed for compatibility or feasibility.
2. Resolve missing decisions and apply settled changes to owning specs and linked schemas together.
3. Preserve capability names when meaning is unchanged; repair references on renames or removal.
4. Record relevant migration, compatibility, and rollout decisions in engineering without executing them.

## Implementation comparison

Establish comparison scope from the request, diff, history, or relevant implementation. Follow the shared comparison and evidence rules, reporting differences with source paths and affected requirements, including missing and unverified areas. Uncommitted changes do not establish intent. An alignment request needs no reconfirmation of settled requirements; confirmed defects remain implementation deviations. Exclude internal details outside spec ownership.

## Review and finish

Report implementation discrepancies, evidence, remaining work, and verification limits in chat. Preserve settled requirements during alignment reviews; do not silently change them to fit code. Keep unresolved requirement questions in their owning specs without introducing a delivery tracker. Refresh root project routing and everyday coding rules when needed, preserving unrelated instructions and existing tracking files, then perform the shared completion review. Settled requirements may remain unchanged while implementation still differs.
