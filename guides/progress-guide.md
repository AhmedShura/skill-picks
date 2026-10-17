# Implementation progress guide

Use `specs/progress.md` to track all settled specification scope, including work the user has not scheduled. It is a supporting delivery document, not a requirements specification. The standard document set also includes an application overview. Requirements and unresolved decisions stay in their owning specs. Settled requirements do not establish implementation completion.

Start with the [progress template](../templates/progress.md). Preserve an existing compatible location and map it in project instructions.

## Make progress easy to scan

Place a Work Item Index immediately after the introduction, before Coverage. Use a Markdown table with Status, ID, and Work item columns. Include every delivery item exactly once in document order, including parent items and slices. Bold each status and link each title to its detailed item heading. Leave the scaffold's index empty until actual items exist.

Under each item heading, put status first on its own bold line, for example `**Status: In progress**`, before spec references and other fields. Apply this format consistently to all five statuses.

Detailed items are authoritative for delivery state; the index is a summary. Update both together when status, title, order, or scope changes, including repairing heading links after renames. Preserve existing IDs and user-selected order.

## Map scope and select work

Record which specification areas have been mapped and which still await review under Coverage. Check coverage against overview scope when present, exposing unmapped scope without creating tasks from introductory prose. Review all four detailed specs: include shared engineering work, stored-data invariants, and interface requirements as well as behavior capabilities. Reference applicable supporting schemas through their owning data requirements. A complete inventory does not mean implementation has been inspected or verified.

Use coarse delivery items for features, feature slices, or shared infrastructure. Link to the owning spec sections; for capabilities inside YAML, link to the document and name the exact capability. Do not copy requirements into a competing source. Cross-cutting rules may apply to multiple items: completing shared infrastructure does not verify every feature's compliance with those rules.

Assign stable IDs such as P01 and retain them across sessions and title changes. When splitting an item, retain its ID as the parent, assign new IDs to the slices, and record their relationship. The parent is Done only when all its scope, including all slices, is verified. Preserve references and dependencies; do not silently drop unscheduled scope or reset user-selected ordering on reruns.

Current Focus uses the template labels Selected scope and Next agreed items. Delivery items use Remaining for unfinished work and blockers. Current Focus records the user-selected item and agreed next items. Leave it unselected when no delivery choice exists. Inventory order and dependencies are not permission to implement everything; new user instructions may change the focus. Record dependencies by item ID without inventing a product roadmap.

## Select and complete implementation scope

For `implement-specs`, follow explicitly requested scope: a named feature or item, the next item, or an agreed set of items. When the invocation specifies no work, always ask the user to choose before implementing, even if Current Focus is populated. Follow the shared [question flow](spec-writing-guide.md#ask-and-save-decisions) and ask one scope-selection question offering the current item when present, a recommended next eligible item identified by ID and title, all remaining items, or another user-specified scope. Wait for the answer before selecting work. Do not reconfirm scope already supplied in the request.

Recommend the first unfinished eligible item in the saved user order, respecting dependencies and settled requirements. Verify dependency state against code and checks rather than trusting status alone. Include Needs review items for reassessment; do not rebuild verified matches. If no item is eligible, explain the blockers rather than presenting a nonexistent next item.

Record the choice in Current Focus. An all-remaining choice covers the agreed unfinished inventory at selection time: record its IDs, preserve ordering, and account for parent/slice relationships without treating a parent as separate duplicate work. If tracking is incomplete, establish the inventory covered by that choice before starting. Newly discovered scope needs a user decision; decomposing already selected scope into slices does not expand authorization.

Work through selected items in dependency order, updating details and the index after each. A prerequisite outside a bounded selection needs a scope decision before implementing it. Block dependent work when requirements or dependencies cannot be resolved, retain partial work and evidence, and continue independent eligible items within a multi-item selection. Stop when the chosen scope is complete or no authorized work can proceed. Record verification limits and a concrete next step before any interruption or handoff; completing one selected item does not authorize moving to another.

## Record implementation state

| Status | Meaning |
| --- | --- |
| **Not started** | Work is known to remain and implementation has not begun. |
| **In progress** | Partially implemented or awaiting required verification. |
| **Blocked** | Cannot proceed; record the reason and what would unblock it. |
| **Done** | The item's full agreed scope is implemented and required checks have passed. |
| **Needs review** | Implementation coverage is unknown or prior completion needs reassessment. |

For each item record status first, then spec references, dependencies, completed work, remaining work or blockers, verification evidence, and a concrete next step. Use None or None verified when appropriate. Record relevant code paths and check commands or manual checks, results, and limitations. Include a date or revision when known and useful for interpreting evidence. Planned or unrun checks are not passing results.

Done applies to the entire item, including applicable behavior, data, interface, and engineering requirements. Passing a narrow test does not establish full completion. If implementation is known to be partial, use In progress; use Needs review when its coverage is unknown. For a blocked partial item, retain what is already completed. Avoid percentages, session diaries, and a separate changelog; keep a concise current state and let version control retain history.

## Maintain through each workflow

- **Create:** Inventory requirements from user intent as decisions are saved, with or without existing code. With no implementation, use Not started. Once target requirements for the agreed scope are settled, compare existing code against them: record verified matches, partial matches or conflicts, missing functionality, and unverified areas as evidence and remaining work using the existing statuses. Do not reset existing implementation to Not started or infer Done from code presence. Keep unresolved decisions in the owning spec's Open Questions; link dependent items to those gaps and mark them Blocked when necessary. For blank-template requests, create only the empty progress scaffold.
- **Adopt:** Compare specs with inspected implementation and checks. Use Needs review for unverified areas, record partial work accurately, and require evidence before marking Done. Keep unmapped areas explicit instead of claiming complete coverage after sampling.
- **Update:** Reconcile affected items alongside spec changes. Reassess dependent items as well as direct references; mark affected Done items Needs review until checked against the changed requirements. Preserve unaffected evidence and current user choices. Add newly settled scope, update references after renames, and remove obsolete scope from the active inventory while repairing dependencies and focus references. Never silently substitute a new focus for removed work. Retain partial items for any scope that still applies; version control holds the removed history.
- **Implement:** Read progress and relevant specs, inspect the current implementation, and resolve stale claims before resuming. Work within the user's authorized scope and update progress alongside code and tests. Before stopping, record remaining work, blockers, verification limits, and the next concrete step. Do not rewrite requirements to make the implementation look complete.

When adding tracking to existing specs, preserve the documents and build the missing inventory. For a bounded request, map the reviewed scope and explicitly list the remainder awaiting mapping. Tracking changes do not expand a spec-authoring request into application implementation.

## Review

Check that every item has exactly one index row in document order, links reach its heading, index and detail statuses match, and the bold status is its first field. Check coverage against overview scope and all four detailed specs, including unscheduled scope and shared constraints. Check that IDs and references remain usable, selected work matches user intent, blockers state an unblock condition, and Done claims have evidence for the full item. Explain coverage and verification limits in the handoff. Do not treat a scaffold as a populated inventory or a populated inventory as delivered software.
