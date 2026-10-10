---
name: implement-specs
description: Implement features from established Spec-Driven AI specifications, verify code against requirements, and maintain delivery progress. Use to build or resume a work item or complete an agreed set of remaining items; ask for scope when none is specified. Not for spec-only authoring or alignment reports.
---

# Implement Specs

Turn established requirements into verified implementation, keeping delivery tracking usable across sessions.

## Resources and context

Read project instructions, the specification map, and existing progress. Read the bundled [progress guide](guides/progress-guide.md) for selection, status, evidence, and stopping rules. Follow relevant project specs and linked schemas, including applicable behavior, data, interface, and engineering constraints; do not load unrelated writing guides or templates.

Resources are relative to this installed skill and require neither sibling skills nor the repository example. Preserve compatible project paths and existing user edits. Edit the project, not installed resources. Respect planning and read-only restrictions.

If specs are absent, ask the user to establish intended requirements before implementing; suggest creation or adoption according to intent without requiring those skills to be installed. If progress is missing, use the [progress template](templates/progress.md) to map the selected scope and record unmapped areas. For an all-remaining request, establish the agreed inventory before starting. Merge missing routing into project instructions using the [agent template](templates/AGENTS.md), preserving unrelated instructions.

## Select work

An explicit feature, item ID, next-item request, or broader scope governs the run. Resolve it against progress and specs; ask only when the target is ambiguous. A specified feature missing from tracking can be added from settled requirements without expanding its scope.

When invocation supplies no work scope, inspect progress and always ask the user to choose, even if Current Focus exists. Offer resuming the current item when present, the next eligible item with its ID and title, completing all remaining items, or another scope in free text. Use ordinary chat if structured questions are unavailable. Wait for the choice before implementation; do not infer it from saved focus or inventory order.

Apply the progress guide's implementation-scope rules. Record the selected scope in Current Focus, including the IDs covered by an all-remaining choice. Preserve other inventory items and saved ordering.

## Inspect, implement, and verify

Compare current code and tests with the selected requirements before trusting saved status or next steps. Preserve verified matches, reconcile stale claims, and identify required checks and dependencies. A Needs review item may need verification rather than new code; an already satisfied item should not be rebuilt.

Resolve material missing or conflicting requirements before dependent implementation. Settled draft requirements can be implemented; placeholders and Decision Gaps cannot. Record unresolved decisions in their owning specs and link blocked items to them. When the user resolves a gap or changes intent, save the decision in the owning specs and linked schemas before or with the implementation, consulting the [shared writing guide](guides/spec-writing-guide.md) and subject guides as needed. Never weaken requirements to fit existing code, invent product or technology decisions, or delete omitted existing features without a scope decision.

Implement the chosen scope with its applicable data, interface, behavior, and engineering requirements. Preserve existing correct behavior and unrelated edits. Respect dependency order; a prerequisite outside the selected scope needs a scope decision before implementing it. Do not equate an all-remaining choice with permission for unrelated commits, publication, or production operations.

Run the checks required by project instructions and specs and add or update meaningful tests for changed behavior. Record actual commands or manual checks, results, and verification limits. Unrun checks are not passing evidence; partial implementation or missing required verification cannot be Done.

## Save progress and finish

Update progress alongside code and tests and after each item in a multi-item run. Keep the index and detailed statuses synchronized, preserve stable IDs and parent/slice relationships, and record completed work, remaining work, blockers, evidence, and the next concrete step. Update Current Focus to reflect the selected work's actual state without silently selecting new scope.

Continue within the agreed scope until complete or no authorized work can proceed. When an item is blocked, retain completed work and continue independent eligible items in a multi-item selection. Before stopping or handing off, leave an accurate resumable record; never claim the whole selection is complete while items remain blocked or unverified.

Report implemented or verified items, checks and their results, remaining work or decisions, and the next recommendation. Completing one selected item does not authorize starting another.
