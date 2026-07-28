# Guide to `behavior.md`

This file defines what the application can do, every source that can initiate each capability, the requirements for success, and the externally observable effects. It is the source of truth for business capabilities and rules.

> Place this definition immediately below the `# Behavior Spec` title. It tells people and LLMs what this specification owns.
>
> Capabilities are YAML inside the Markdown file. Use stable names so other specifications, tests, logs, and implementation can reference them exactly. YAML comments in the template are editing guidance and do not become data.

> ## Capability
>
> `capability` is the stable name of one distinct system outcome. Prefer a verb and object, such as `Publish Flow`, `Archive Account`, or `Refresh Catalog`.
>
> Do not group unrelated outcomes into one capability or encode a particular screen, controller, or framework in its name.

> ## Sources
>
> `sources` lists every cause that can initiate the capability. Every source requires a `type` and may include fields that identify the initiator:
>
> - `user_action` — a person initiates the capability through a user interface. Use `actor` for the person's role.
> - `api_request` — a person or system initiates it through an API. Use `actor` when the caller's identity or role matters. Put HTTP routes in the interface or API contract.
> - `schedule` — a recurring or one-time schedule initiates it. Use `schedule` for its business name rather than a cron expression.
> - `webhook` — an external provider initiates it. Use `provider` for the sender and `event` for the provider's event name.
> - `message` — a received command or message initiates it. Use `message` for its stable business name rather than broker or topic details.
> - `internal_event` — an event produced inside the system initiates it. Use `event` for its stable name.
> - `manual` — an operator initiates it outside the normal user interface. Use `actor` for the operator's role.
> - `system_startup` — starting the system initiates it. No additional field is required.
> - `migration` — a named migration initiates it. Use `migration` for its stable name.
>
> `actor` identifies who initiates a source; it does not grant permission. Put authorization conditions under `requires`.
>
> The template includes every supported source shape as a reference. Delete sources that cannot initiate a capability and duplicate an entry when multiple actors, events, providers, schedules, or messages can initiate it. Actor names and the values of `schedule`, `provider`, `event`, `message`, and `migration` are project-defined.

> ## Requires
>
> `requires` lists positive, testable facts that must all be true before the capability succeeds. Requirements can cover authentication, authorization, input validity, existing state, and other business preconditions.
>
> When any requirement is false, the capability produces none of its effects. The interface, API contract, or engineering specification defines how that failure is represented.
>
> Avoid ordered implementation steps. Requirements say what must be true, not how a service or controller checks it.

> ## Effects
>
> `effects` lists every externally observable result of a successful capability:
>
> - Created, updated, or deleted data
> - Returned results
> - Messages or notifications
> - Audit records
> - Calls to external systems
> - Emitted domain or integration events
>
> State outcomes rather than internal implementation steps. Effects should be precise enough to derive acceptance tests.

> ## Illustrative example
>
> This example shows a completed capability. Copy its shape only when it matches the behavior being specified.
>
> ```yaml
> - capability: Publish Flow
>
>   sources:
>     - type: user_action
>       actor: Admin
>
>     - type: api_request
>       actor: Admin
>
>   requires:
>     - The actor is authenticated
>     - The actor may manage the flow
>     - The flow contains at least one step
>
>   effects:
>     - The flow becomes published
>     - Returns the published flow
>     - FlowPublished is emitted
> ```
