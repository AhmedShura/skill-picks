# Behavior Spec

This file defines what the application can do, every source that can initiate each capability, the requirements for success, and the externally observable effects. It is the source of truth for business capabilities and rules.

```yaml
# Copy this list item for each capability.
- capability: Capability Name # Use a stable verb-object name, such as Publish Flow.

  sources:
    # This template shows every supported source shape.
    # Keep only the sources that can actually initiate this capability.

    - type: user_action
      # Any project-defined human role, such as Visitor, User, Admin, or Owner.
      actor: Actor Role

    - type: api_request
      # Optional. Use a project-defined human or system role when caller identity matters.
      # Examples: User, Admin, Partner Service, or Internal Service.
      actor: Actor or Caller Role

    - type: schedule
      # A stable business name, such as Nightly Cleanup or Trial Expiration.
      schedule: Schedule Name

    - type: webhook
      # The external sender, such as Stripe, GitHub, or another provider name.
      provider: Provider Name
      # The provider's exact event name, such as payment_intent.succeeded.
      event: Provider Event Name

    - type: message
      # A stable command or message name, such as GenerateInvoice.
      message: Message Name

    - type: internal_event
      # A stable event produced inside the system, such as AccountCreated.
      event: Internal Event Name

    - type: manual
      # Any project-defined operator role, such as Support Agent or Administrator.
      actor: Operator Role

    - type: system_startup
      # system_startup has no additional fields.

    - type: migration
      # A stable migration name, such as BackfillAccountSlugs.
      migration: Migration Name

  requires:
    # Add authentication, authorization, input, and state requirements.
    - A fact that must be true

  effects:
    # Add every externally observable result of a successful capability.
    - An externally observable outcome
```
