# Spec-writing guide

Shared instructions for creating, adopting, and updating specs. Read subject guides as needed. Templates define canonical structure for new documents and explicitly requested structural alignment. Structural reviews use them as comparison targets. Targeted edits and resumed drafts preserve existing structure. The `specs` skill bundles the guides and templates.

Specification-authoring work covers specs, associated schemas, and project instructions. Use a direct request or the `specs` skill to edit requirements or review alignment. Ordinary coding follows the project instructions. Application changes, migrations, commits, and publication each need corresponding authorization. Edit project output, not installed resources. Follow planning and read-only restrictions and draft in conversation when writes are unavailable.

## Establish context

Read project instructions and use the specification map to locate sections relevant to the task. Follow references only as needed to understand applicable requirements; reuse context already read unless it has changed. Check for changes before relying on previously read content when freshness is uncertain. Identify the project root, requested application or domain, specification owners and locations, and existing user edits. Default to `specs/` and a root `AGENTS.md` for new projects; preserve compatible existing layouts.

Consult an existing overview when purpose, users, or scope are relevant or needed for context. Add `overview.md` when documenting that product context, following the [overview guide](overview-guide.md). Create detailed specs as decisions or supported findings call for them. Use the full blank set when the user asks for a scaffold.

Resume drafts and preserve settled requirements outside the requested change. Do not reset documents to templates. If another documentation system owns requirements, agree how to reference it or transfer ownership before creating a competing source.

## Follow the template structure

When creating a new document or performing explicitly requested structural alignment, follow the relevant template exactly: headings, heading levels, order, labeled fields, and representation (table, list, or YAML). Fill placeholders and repeat only the blocks or rows explicitly designated by the template. Customize project titles and instance names where allowed. Do not add headings, fields, alternative tables, introductions, summaries, or commentary that have no template placeholder. Preserve fixed template text rather than replacing it with a new preamble.

Within that canonical structure, write concise, decision-bearing content in the matching placeholder. Do not restate values already present, narrate the editing session, explain what the document “owns” again, or add “see below” filler instead of the field's content. Include necessary requirements, exceptions, rationale, and uncertainty where the field calls for them; retain meaningful details rather than shortening away constraints. Multi-paragraph or nested-list field values are allowed when necessary for the actual requirement, but do not invent a parallel section structure inside them. If necessary information has no suitable placeholder, explain the concrete template gap and ask before adding a field or structural extension. User-approved extensions are explicit exceptions, not general permission to improvise.

For new documents and authorized structural alignment, keep required sections and fields. Use `Not applicable` with a reason when a concept does not apply, `None` for an intentionally absent item, and an unresolved entry linked to Open Questions when a decision is missing. Unknown is not inapplicable. Omit only explicitly optional sections (including the overview's Open Questions and shared Value Schemas). A wholly inapplicable section needs one explanation, not invented repeated instances. Honor conditional omissions and table variants explicitly stated by the template.

For targeted updates and resumed drafts, preserve existing structure, including known generated drift. Do not normalize headings, tables, or unrelated formatting merely because they differ from templates. If the structure prevents clearly expressing the requested requirement, explain the specific obstacle and resolve only that issue. Ask before replacing custom or uncertain-origin structure unless already authorized; a timestamp or unfamiliar formatting alone does not establish authorship. Continue independent content work while that decision is pending. Preserve settled requirements, user content, caveats, evidence, open questions, and useful source references. Never reset a document to a blank template.

Check canonical conformance for new documents and explicitly requested structural work independently from requirement completeness and implementation verification. A structural review reports deviations; it does not authorize rewriting documents. During authorized alignment, repair links and routing after moves and preserve content. Explicit user instructions take precedence; retain approved structural exceptions.

## Choose the workflow by the source of requirements

| Situation | Workflow |
| --- | --- |
| The user wants to describe what the product should do, with or without existing code | Create specs from user intent, then assess existing implementation against settled requirements |
| The user wants to document what existing code already does | Adopt specs from implementation evidence, checking defects and uncertain intent |
| Established specs need changed requirements or an implementation comparison | Revise requirements without implementation, or report alignment findings; preserve requirements when code needs fixing |

Each workflow writes to the same project files. Resume unfinished work using its original source of requirements. Preserve established decisions during targeted changes. Ask which source the user wants only when the request leaves it ambiguous and the answer affects the result. An explicit request to describe current behavior selects implementation evidence, even if specs already exist. Preserve any conflicting agreed requirements and report the difference.

## Ask and save decisions

For intent-led creation, establish purpose, users, outcomes, scope, and constraints before infrastructure, even when code exists. Inspect existing documentation ownership and relevant compatibility constraints early, but do not derive desired requirements from current behavior. For adoption, inspect implementation evidence before asking about unsupported intent. For updates, read relevant sections of established specs and inspect relevant implementation. Follow decision dependencies rather than interviewing file by file.

For visual UI creation or relevant design changes, follow the [visual-direction checkpoint](interface-guide.md#settle-visual-direction). Preserve supplied or previously approved choices; distinguish approval of interactions from approval of appearance.

Across creation, adoption, updates, and implementation, ask only about material decisions that inspection and supplied context cannot resolve. Ask one focused question at a time and choose each follow-up from the user's answer and remaining gaps. Do not append extra questions in prose, hide multiple asks inside one prompt, repeat answered questions, or reconfirm decisions the user already supplied. Explain tradeoffs briefly and recommend options when useful.

Use the host's in-chat question tool when available and permitted in the current mode. In Codex, prefer `request_user_input_async` with one question and no options for an open-ended answer; use `request_user_input` only when its mode and input rules permit the question. Offer choices only for a concrete decision where they help, preserving free-text answers. If no suitable tool is available, ask one short question in ordinary chat and wait for the reply.

Wait for the user's answer before asking the next question or deciding dependent requirements, including when the question tool returns asynchronously. Keep unanswered questions pending; silence and unaccepted recommendations are not decisions. Continue authorized independent work where useful, but do not proceed with work that depends on the missing answer. Save what each answer settles before choosing the next relevant question. When no material gap remains, proceed without inventing an interview.

Save settled decisions and unresolved questions progressively in their owning documents. Purpose, users, and product scope belong in the overview, with unresolved context in its optional Open Questions section. On pause, leave a usable draft and the next decision. On resume, read saved decisions and gaps before asking more questions.

## Manage unresolved decisions

Specifications do not use document-level status labels. The overview follows the [overview guide](overview-guide.md), with optional Open Questions. The four detailed specs use Open Questions.

Review the applicable scope for coverage, consistent requirements, unresolved placeholders, and material gaps. Report what is settled and what remains unresolved directly; a document label does not establish whether dependent work can proceed.

End each detailed spec with `Open Questions`, outside code fences. Record each unresolved question or coverage gap, its impact, and useful evidence or options. Include owners or dates only when known. Incorporate resolved answers into the spec and remove their gaps; write `None` when none remain.

Settled decisions apply within their scope, even when other parts of the document remain incomplete. Placeholders, proposals, and gaps do not authorize dependent implementation. Uninspected areas are coverage gaps; mark intentionally absent UI, storage, or operational areas `Not applicable` with a reason.

Do not add document-level Draft/Ready status labels to new specs. Leave legacy labels untouched during targeted edits and resumed drafts; report them during structural reviews and remove them only during authorized structural alignment without altering requirements.

## Assign information ownership

The overview, four detailed specifications, and supporting schemas divide ownership as follows:

| Specification or supporting schema | Owns |
| --- | --- |
| [Overview](overview-guide.md) | Product purpose, intended users, and product scope |
| [Engineering](engineering-guide.md) | Technology, architecture, dependencies, testing, and operational constraints |
| [Data model](data-model-guide.md) | Stored-data semantics, ownership, lifecycle, and invariants |
| Supporting schemas (optional, linked from the data model) | Separately defined data structures and constraints in an appropriate schema format |
| [Behavior](behavior-guide.md) | Capabilities, initiating sources, preconditions, and observable effects |
| [Interface](interface-guide.md) | Presentation, interactions, states, accessibility, and copy |

Keep each fact in one authoritative place; follow references to other specs, API contracts, and architectural decisions. Preserve exact capability names across specs. Create spec-owned schema files for application-owned structured data following the [data model guide](data-model-guide.md#keep-schema-ownership-unambiguous), even when executable contracts already exist. Link implementation evidence and enforcement separately; do not substitute code references for the schema or create empty schema directories or placeholder files. Guide examples are illustrations, not product defaults.

Verification guides and PStack feature maps can link to the relevant behavior and interface requirements. They record how to exercise the real application and what evidence to capture. A failing check may reveal an implementation deviation or a stale verification recipe. Compare both with the agreed specs before deciding what to change.

## Support ordinary coding

The root [agent-instructions template](../templates/AGENTS.md#working-with-the-specifications) defines the everyday coding rules. Merge these rules into the target project's root `AGENTS.md` so they apply without invoking a skill. Use the specification map to read only task-relevant sections, reuse unchanged context, and proceed with compatible requests. Resolve missing product decisions and architectural constraints; use engineering judgment for implementation details that fit agreed requirements. Update specs when agreed behavior, constraints, schemas, or design decisions change, synchronizing approved changes with implementation in the same task without prescribing an editing order. Leave specs unchanged for fixes and refactors that preserve requirements.

For a conflict with a settled decision, cite the requirement and explain the difference before asking whether to retain or replace it. A direct request to revise a specified requirement authorizes the requested documentation edit. Suggest a suitable existing option when useful. Explicit informed authorization already supplied by the user is sufficient. Material unresolved requirements block only dependent work.

For example: “The interface spec uses 16px for body text. You requested 17px; 16px is the closest existing size. Keep 16px, or update the spec and implementation to 17px?” A request saying “I know the spec says 16px; change it and the code to 17px” needs no reconfirmation.

## Interpret evidence

For adoption or implementation comparison, inspect relevant code, tests, migrations, configuration, and docs. Cite project-relative paths for non-obvious or disputed findings. Distinguish observed behavior, established intent, and unresolved interpretation; tests alone do not prove intent. Do not read secrets, access production data, or run migrations just to document the project.

Adoption records supported current behavior. Put suspected defects and contradictions in Open Questions rather than endorsing or silently redesigning them. For confirmed defects, record intended behavior and the remaining implementation deviation.

Resolve drift through explicit user intent or established decisions. Preserve settled requirements while replacements are ambiguous, and ask about the difference. Code is not automatically authoritative over specs, and a documentation change alone does not resolve an implementation deviation.

## Compare implementation with intended specs

After intent-led creation has settled the target requirements for the agreed scope, compare the existing implementation against those requirements. Use the same comparison for updates that assess alignment. Inspect relevant behavior, data, interface, and engineering constraints; do not assume a passing feature test covers all four.

Report verified matches, partial matches or conflicts, missing functionality, and unverified areas in chat with spec references, useful source paths, verification evidence, and remaining work. Keep inspection and verification limits explicit; do not create a replacement tracking document. Unresolved requirements and coverage questions belong in the owning specs, not an implementation backlog.

Preserve matching implementation. Describe changes needed for gaps without implementing them during spec authoring or weakening requirements to fit the code. Existing features omitted from the target specs need a scope decision; omission alone authorizes neither deletion nor inclusion. Record unresolved product scope in the overview's Open Questions when present; otherwise use the existing owning spec's Open Questions. Surface stored-data, API compatibility, and migration implications for decisions rather than treating existing implementation choices as mandatory requirements.

## Update project instructions and review

Create or refresh the target project's root `AGENTS.md` when running creation or adoption, and during updates when its specification map or working rules need refreshing. Installing or upgrading skills alone does not modify project files. Keep global personal instructions and user-level settings outside this work.

- Create a missing root `AGENTS.md` from the [template](../templates/AGENTS.md); otherwise merge into existing sections. Preserve unrelated instructions and user edits, update entries instead of duplicating them, and surface conflicts instead of silently overriding them.
- Keep the output filename `AGENTS.md`. Below its title, declare the specs authoritative only for the application or domain covered. Map project-root-relative spec paths to their responsibilities; include only documents and applicable schema destinations that exist, omitting the overview entry for older projects without one. Update paths when specs move, are renamed, or split.
- Merge the template’s everyday coding rules, including selective reading and context reuse, engineering judgment, conflict confirmation, suitable existing alternatives, recognition of prior authorization, and requirement-driven synchronization. Preserve the concise eight-rule structure when creating a new file; merge without duplicates into existing instructions. Keep product and technical decisions in their owning specs. Replace recognizable obsolete `implement-specs` and mandatory progress-tracking instructions when refreshing routing; preserve unrelated custom rules and user-maintained tracking. Leave existing `progress.md` files untouched. If ownership of a conflicting custom rule is uncertain, surface it rather than silently replacing it.
- Link other existing contracts, glossaries, decisions, generated-code policies, or package instructions only when needed, explaining when to consult them without copying their content.
- Keep shared project rules in `AGENTS.md`. For Claude Code, preserve existing `CLAUDE.md` instructions and add `@AGENTS.md` only if equivalent routing is absent; adjust the path for nested files. Create a minimal importing `CLAUDE.md` only when requested or needed by the active host. Avoid duplicate rules or imports.

Review the overview and affected detailed specs together for consistent purpose, users, and scope, as well as ownership, capability references, schema links, state and outcome coverage, and unresolved decisions. Check instruction-map paths and scope, preservation of existing instructions, and that reruns would not add duplicates. Validate behavior YAML and linked schema files with available tools appropriate to their formats where possible; distinguish parser checks from manual review.

For new documents and requested structural work, compare canonical sections, hierarchy, ordering, repeated fields, and applicability with templates. Report structural review findings without automatic repairs. For targeted updates and resumed drafts, verify that unrelated structure and formatting remain intact; resolve only obstacles to expressing the requested change. During authorized structural alignment, verify content preservation and relocated links before claiming conformance. Inspect the diff and remaining placeholders. For reviewed visual scope, check concrete design-token coverage and the basis for treating appearance as settled using the [interface review](interface-guide.md#review-coverage). Report changed files, reviewed coverage, overview open questions, material gaps, and implementation implications, including unresolved deviations. Do not claim complete coverage after sampling a large project.
