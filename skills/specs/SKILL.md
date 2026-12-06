---
name: specs
description: Create project specs from user intent, document an existing application from evidence, revise specific requirements, or review code against agreed specs.
---

# Specs

Read the [shared writing guide](guides/spec-writing-guide.md) for evidence, document ownership, structure, and project routing. Use the project’s existing paths and instructions. Follow the request to choose the workflow, including when code and settled specs already exist. Ask which baseline to use only when it would change the result and the request does not resolve it.

## Define intended behavior

If the user has not described the product, ask what they want it to do. Otherwise, start with the next material gap. Establish purpose, users, scope, and constraints in decision order. Ask one focused question at a time, follow the [question flow](guides/spec-writing-guide.md#ask-and-save-decisions), and record settled decisions as you go. For a visual UI, use the [visual-direction checkpoint](guides/interface-guide.md#settle-visual-direction).

Use existing code to understand feasibility and compatibility. Once intended requirements for the requested scope are settled, compare any existing implementation against them. Surface gaps and existing behavior omitted from the scope so the user can decide what belongs.

## Document current behavior

Inspect the relevant entry points, code, tests, schemas, and configuration before asking about intent. Start with a manageable scope and record what you inspected. Draft supported behavior and cite useful source paths. Ask about material intent the evidence leaves unclear. Record contradictions and suspected defects as open questions. When a defect is confirmed, record the intended behavior and the implementation gap.

## Revise or review existing specs

For a requested revision, read the relevant sections and linked files. Apply supplied decisions to their owning specs and schemas. Preserve unrelated requirements and the existing document structure. Ask only about material unresolved decisions, including any compatibility or migration implications. When the user requests a clearly scoped spec edit without established documents, write the matching spec using their stated intent.

For an alignment review, compare the agreed requirements to the implementation and report matches, deviations, missing behavior, and verification limits in chat. Use the templates only as comparison targets for a requested structural review. Review requests leave project files as they are. A request for spec edits authorizes documentation changes. Application changes belong to an implementation request.

## Save the relevant files

Create files when the work produces content for them. Use the [overview](templates/overview.md) for purpose, users, and scope, [behavior](templates/behavior.md) for observable outcomes, [data model](templates/data-model.md) for data semantics and schema links, [engineering](templates/engineering.md) for technical constraints, and [interface](templates/interface.md) for user interactions and presentation. Refer to their focused guides through the shared writing guide. Resume existing drafts where they are.

For an explicit request for blank templates, copy the missing standard templates, preserve existing files, and add the routing map without a discovery interview. Add [schema files](guides/data-model-guide.md#keep-schema-ownership-unambiguous) when a real application-owned data structure needs documenting.

When writing specs, merge or refresh the root [agent instructions](templates/AGENTS.md) as needed. Map only existing destinations. This makes direct requests such as “update `behavior.md` to allow guest checkout” work in later chats without a required skill invocation. Review the changed files, affected links, and unresolved decisions before reporting the result.
