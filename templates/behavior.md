# Behavior Spec

This file defines what the application can do, every source that can initiate each capability, the requirements for success, and the externally observable effects. It is the source of truth for business capabilities and rules.

Status: Draft

<!-- Resolve placeholders and material Decision Gaps before marking Ready. -->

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

## Decision Gaps

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
