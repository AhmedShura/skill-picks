# Behavior guide

Behavior owns what the application can do: initiating sources, requirements for success, business rules, and externally observable effects. Technical mechanisms belong in engineering, data invariants in the data model, and presentation or failure messages in the interface or API contract.

Use the [behavior template](../templates/behavior.md) for one repeatable YAML capability and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions. Apply template formatting to new documents and authorized structural alignment; preserve existing structure during targeted updates and resumed drafts, following the [shared structure rules](spec-writing-guide.md#follow-the-template-structure).

Place capability YAML under the required Capabilities section. Use Shared Rules for cross-capability business rules, naming affected capabilities; use `None` when absent. Keep data invariants, presentation, and technical mechanisms in their owning specs.

## Name one outcome per capability

Use a stable verb-object name such as `Publish Flow`, `Archive Account`, or `Refresh Catalog`. Reuse the exact name in related specs and tests. Avoid grouping unrelated outcomes or naming capabilities after screens, controllers, or frameworks.

## Identify every initiating source

Every source requires a `type`. The template's `Source Type` is a placeholder; replace it with a supported type and add the applicable identifying fields below. Repeat entries when several actors, providers, events, schedules, or messages can initiate the same capability. Retain only sources that can actually occur.

| Type | Identifying fields | Meaning |
| --- | --- | --- |
| `user_action` | `actor` | A person's role initiating an interaction through a UI |
| `api_request` | `actor` when identity or role matters | A person or system calling an API; routes belong in the interface or API contract |
| `schedule` | `schedule` | A business schedule name, not a cron expression |
| `webhook` | `provider`, `event` | The external sender and its exact event name |
| `message` | `message` | A stable command or message name, not broker or topic configuration |
| `internal_event` | `event` | A stable name for an event produced inside the system |
| `manual` | `actor` | An operator role acting outside the normal UI |
| `system_startup` | None required | Starting the system initiates the capability |
| `migration` | `migration` | The name of a migration initiating the capability |

Role names and the values of these fields are project-defined. `actor` identifies the initiator; it grants no permission. Authorization conditions belong under `requires`.

## Separate preconditions from effects

`requires` contains positive, testable facts that must all hold before success: authentication, authorization, valid input, or existing state. If any requirement is false, the capability produces none of its listed effects. The interface, API contract, or engineering spec owns the failure representation.

`effects` contains every externally observable successful outcome: created, updated, or deleted data; returned results; notifications; audit records; external calls; and emitted events. Include enough precision to derive acceptance tests.

Neither list is an ordered implementation procedure. Avoid service calls or controller steps unless they describe an externally observable contract.

## Focused example

```yaml
- capability: Publish Flow
  sources:
    - type: user_action
      actor: Admin
    - type: api_request
      actor: Admin
  requires:
    - The actor is authenticated
    - The actor may manage the flow
    - The flow contains at least one step
  effects:
    - The flow becomes published
    - Returns the published flow
    - FlowPublished is emitted
```

This illustrates the shape; its roles and rules are not product defaults.

## Review coverage

Check every initiating source, permission, precondition, and observable outcome. Verify exact capability-name references from the interface and avoid duplicating stored-data constraints. Keep Open Questions outside the YAML fence; use the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions).
