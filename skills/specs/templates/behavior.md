# Behavior Spec

This file defines what the application can do, every source that can initiate each capability, the requirements for success, and the externally observable effects. It is the source of truth for business capabilities and rules.

<!-- Resolve placeholders and material Open Questions before implementing dependent work. -->

## Capabilities

<!-- Preserve the capability YAML fields. Named subsections may group related capabilities. -->

```yaml
# Repeat for each capability; use a stable verb-object name.
- capability: Capability Name
  sources:
    # Replace with supported source types and their identifying fields.
    - type: Source Type
  requires:
    - A fact that must be true
  effects:
    - An externally observable outcome
```

## Shared Rules

<!-- Required section. Name affected capabilities for each cross-capability business rule. Use None when there are no shared rules. Reference data/interface/engineering owners instead of duplicating their requirements. -->

- [affected capabilities and shared business rule, or None]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
