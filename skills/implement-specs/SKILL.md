---
name: implement-specs
description: Implement or resume selected work from established Spec-Driven AI specs, verify requirements, and maintain delivery progress. Ask for scope when none is supplied; not for spec-only authoring or alignment reports.
---

# Implement Specs

## Load context and select work

Read project instructions, the specification map, the existing overview for product context and boundaries, existing progress, and the [progress guide](guides/progress-guide.md). Follow that guide's scope selection, dependency, status, evidence, and stopping rules. Read relevant project specs and linked schemas across behavior, data, interface, and engineering; read the matching templates when editing or reviewing specs, and follow the shared required-structure contract. Match the template format exactly and add no unsolicited prose, fields, or headings. Ask before replacing manual or uncertain-origin structural edits unless migration is already authorized.

Resources are relative to this skill; no sibling skill is required. Preserve compatible project paths and user edits. Edit the project, not installed resources; respect planning and read-only restrictions.

For scope selection and missing decisions, read and follow the shared [question flow](guides/spec-writing-guide.md#ask-and-save-decisions): use an in-chat question tool when available, ask one focused question, wait for the answer, and adapt each follow-up. Continue authorized independent work while an answer is pending; dependent work must wait.

- An older project without an overview can proceed using established requirements; do not automatically create an overview or block unrelated work because it is absent.
- If specs are absent, ask the user to establish intended requirements before implementation; suggest creation or adoption according to intent.
- If tracking is missing, use the [progress template](templates/progress.md) to map selected scope and list unmapped areas. For all remaining work, establish the agreed inventory before starting.
- Merge missing routing using the [agent template](templates/AGENTS.md), preserving existing instructions.
- Follow explicit scope without reconfirmation. When none is supplied, inspect progress and ask one scope-selection question offering current work, the next eligible item by ID and title, all remaining items, or free-text scope. Wait for the choice even if Current Focus exists.

Record selected scope in Current Focus as the progress guide requires.

## Implement and verify

Compare code and tests against selected requirements before trusting saved status or next steps. Preserve verified matches; Needs review may require verification rather than new code. Identify applicable checks and dependencies.

Resolve material missing or conflicting requirements before dependent implementation. Settled draft requirements apply; placeholders and Open Questions do not. Resolve relevant overview questions and conflicts with detailed specs before dependent work. Record unresolved decisions in owning specs and link blocked items. Save resolved or changed requirements and schemas before or with implementation, consulting the [shared writing guide](guides/spec-writing-guide.md) and relevant subject guides as needed. Never weaken requirements to fit code, invent product or technology decisions, or delete omitted features without a scope decision.

Implement selected scope across all applicable spec constraints, preserving correct behavior and unrelated edits. Follow dependency order; prerequisites outside the selection need a scope decision. An all-remaining choice does not authorize unrelated commits, publication, or production operations.

Run project- and spec-required checks; add or update meaningful tests for changed behavior. Record actual commands or manual checks, results, and limits. Partial implementation or missing required verification cannot be Done.

## Save and finish

Update progress alongside code and tests and after each item, following the progress guide's index, detail, evidence, and focus rules. Continue authorized independent work when another selected item is blocked. Stop when selected scope is complete or no authorized work can proceed, leaving remaining work, blockers, and a concrete next step for resumption.

Report implemented or verified items, check results, remaining work or decisions, and the next recommendation. Do not claim completion while selected items remain blocked or unverified, or start another item beyond the selection.
