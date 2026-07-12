# Behavior Specification

This file defines what the system can do and the rules governing each capability. A capability is an outcome the system produces, regardless of whether it is triggered by a user, API, schedule, webhook, message, internal event, migration, or operator.

Copy the capability section below once for every distinct behavior. Use stable capability names so `interface.md`, tests, logs, and implementation can reference them.

# Capability: [Capability Name]

## Purpose

Explain the outcome in plain language and why it exists. Describe one capability, not an entire feature area.

## Sources

List every cause that can start this capability. Give each source a type and the details needed to identify it.

- Type: `[user_action | api_request | schedule | webhook | message | internal_event | manual | system_startup | migration]`
  - Actor or caller: `[who or what initiates it]`
  - Trigger: `[button, endpoint, cron, event name, command, or other cause]`

## Input

Define all caller-supplied values. For each value, state whether it is required, its meaning, and its validation constraints. Do not repeat stored-field definitions from `data-model.md`.

- `[inputName]`
  - Required: `[Yes or No]`
  - Meaning: `[definition]`
  - Validation: `[format, range, allowed values, or reference]`

## Context

Define trusted runtime information that is not supplied as ordinary input, such as the current actor, tenant, time, locale, request ID, or loaded records.

- `[required context and how it is resolved]`

## Authorization

Define which actors or systems may run the capability and how permission is evaluated.

- `[role, permission, ownership, or trusted-system rule]`

## Preconditions

List facts that must be true before processing begins. Each precondition should be testable and should map to a defined error when false.

- `[required existing state or condition]`

## Process

Describe the ordered business steps. Focus on decisions and state transitions, not controller, class, or framework internals.

1. `[first business step]`
2. `[decision or validation]`
3. `[state change or external interaction]`

## Effects

Define every externally observable result after success: created or changed records, deleted data, sent messages, external calls, or returned values.

- `[durable state change or observable result]`

## Emitted Events

List domain or integration events emitted after success. Define when each event is emitted and its payload. Write `None` if the capability emits no events.

- `[EventName]`
  - Type: `[domain_event or integration_event]`
  - When: `[emission point]`
  - Payload:
    - `[fieldName]`: `[meaning]`

## Errors

Define stable failure names, the condition for each failure, and any safe caller-facing information. Avoid vague errors such as “Something went wrong.”

- `[ErrorName]`
  - When: `[condition]`
  - Result: `[status, retry guidance, or caller-visible behavior]`

## Idempotency

Define what happens when the same request, message, webhook, or command is processed more than once. State the idempotency key and retention period when applicable.

- `[duplicate and retry rule]`

## Concurrency

Define what must happen when competing operations run at the same time. Include conflict detection, locking, ordering, or last-write rules when relevant.

- `[race condition and required outcome]`

## Observability

Define the logs, metrics, traces, and audit records needed to operate and investigate the capability. State which identifiers must be included and which sensitive values must be excluded.

- Logs: `[events and fields]`
- Metrics: `[counts, timings, or gauges]`
- Audit: `[actor, action, target, and result]`

## Test Scenarios

List the important examples from which tests should be derived. Cover success, authorization, each precondition and error, retries, and meaningful concurrency cases.

- `[successful scenario and expected effects]`
- `[failure scenario and expected error]`
- `[duplicate or concurrent scenario and expected outcome]`
