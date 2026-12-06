# Overview guide

Use the [overview template](../templates/overview.md) to introduce the application before readers consult its detailed specs. The overview owns product purpose, intended users, and product scope. Apply template formatting to new documents and authorized structural alignment; preserve existing structure during targeted updates and resumed drafts, following the [shared structure rules](spec-writing-guide.md#follow-the-template-structure).

## Keep it short

Start with a two-to-three-sentence paragraph directly below the title explaining what the application does and why it exists. Follow with Users and Scope. Describe users and their main needs; keep scope at the level of product boundaries rather than an inventory of detailed requirements. No separate outcomes or journeys sections are required.

Record only explicitly agreed exclusions. An absent feature is not automatically a non-goal, and omission does not authorize removing existing functionality. Link to detailed specs when useful instead of duplicating capabilities, business rules, data constraints, architecture, or UI requirements.

## Handle uncertainty

The overview has no Draft/Ready status. Include Open Questions only for unresolved questions about purpose, users, or scope. Move answers into the relevant sections as they settle and remove the section when no questions remain. Template placeholders and open questions are not requirements; resolve material uncertainty before dependent work.

For creation, save user intent progressively. For adoption, use established documentation and implementation evidence for supported context, retaining useful source references; ask about purpose or exclusions evidence cannot establish. Do not invent a target audience, motivation, or non-goal from missing code.

## Maintain consistency

When purpose, users, or scope changes, review affected detailed specs and requirement coverage together. The overview sets product boundaries; the four detailed specs own implementable requirements. A conflict requires resolution rather than silently overriding either document. Report missing detailed requirements without turning introductory prose into a task inventory.

Add an overview when documenting purpose, users, or scope and when the user asks for the full blank template set. Preserve compatible existing locations and documentation ownership. Proceed with focused spec work when an overview is outside its scope.
