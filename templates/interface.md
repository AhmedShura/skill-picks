# Interface Specification

This file defines what users see and how they interact with the application. It is the source of truth for screens, routes, layouts, components, UI states, actions, responsive behavior, accessibility, and user-facing copy.

Interface actions must reference capabilities in `behavior.md`. Interface data must reference fields in `data-model.md`. Do not redefine business rules or invent stored data here.

## 1. Global UI Rules

Define rules that apply to the whole interface.

- Visual direction: `[brief product-wide direction]`
- Required async states: `[loading, empty, error, and loaded]`
- Form behavior: `[validation, pending, retry, and duplicate-submit rules]`
- Destructive actions: `[confirmation and recovery rules]`
- Feedback: `[toast, inline, notification, or other conventions]`
- Localization: `[supported locales and formatting rules]`

## 2. Design System Rules

Define the design system, tokens, component sources, and conditions for creating new components. Technology choices belong in `engineering.md`.

- Design system: `[name or location]`
- Tokens: `[color, type, spacing, radius, and elevation source]`
- Shared components: `[location and reuse rule]`
- New components: `[when they are justified and how they are documented]`

## 3. Layout Rules

Define the standard page shells and recurring placement rules.

- `[layout name]`: `[where it is used and its major regions]`
- Page headers: `[title, description, actions, and breadcrumb rules]`
- Content width and spacing: `[rules or token references]`

## 4. Navigation Rules

Define the navigation structure, active states, breadcrumbs, back behavior, and destinations after major actions.

- Primary navigation: `[destinations and order]`
- Active state: `[rule]`
- Breadcrumbs: `[when required]`
- Redirects: `[important post-action destinations]`

Copy the appropriate template below for every screen, component, and form.

# Screen: [Screen Name]

## Route

Define the route, route parameters, query parameters, and whether authentication is required.

- Path: `[route]`
- Parameters: `[name and meaning, or None]`
- Access: `[public or required authentication]`

## Purpose

Explain what this screen enables and why it exists.

## Primary User Goal

State the main outcome the user is trying to achieve in one sentence.

## Data Used

Reference the entities and fields defined in `data-model.md`. Note derived or transient view data explicitly.

- `[entity.field or data-model section]`: `[how it is displayed or used]`

## Related Capabilities

Reference capability names exactly as defined in `behavior.md`.

- `[Capability Name]`

## Layout

Define the shell, page regions, hierarchy, placement of primary actions, and important spacing or sizing rules.

- `[region and its contents]`

## Components

List shared and screen-specific components. Reference a component specification when behavior or variants are non-trivial.

- `[Component Name]`: `[purpose on this screen]`

## States

Define every observable state and transitions between them. Do not show an empty state while data is still loading.

### Loading

- `[what remains visible, what placeholder appears, and what is disabled]`

### Empty

- `[condition, message, and available action]`

### Error

- `[message, retained content, recovery action, and retry behavior]`

### Loaded

- `[content shown and ordering or pagination rules]`

## Actions

Create one subsection per user action. Reference behavior rather than restating its business rules.

### [Action Name]

- UI trigger: `[control and interaction]`
- Uses capability: `[exact capability name]`
- Pending behavior: `[disabled controls and progress feedback]`
- Success behavior: `[visible update, message, focus, and navigation]`
- Failure behavior: `[message placement, retained input, and recovery]`

## Permissions Display

Define how unavailable actions and content appear for users without permission. Authorization remains defined in `behavior.md`.

- `[hide, disable, explain, or read-only rule]`

## Responsive Behavior

Define meaningful layout and interaction changes at supported viewport sizes. Avoid merely saying “responsive.”

### Desktop

- `[layout, density, and interaction rule]`

### Mobile

- `[stacking, navigation, action placement, and overflow rule]`

## Accessibility

Define screen-specific keyboard, focus, semantic, announcement, contrast, and labeling requirements beyond the global rules.

- `[testable accessibility requirement]`

## Copy

Write exact user-facing text when wording matters. Include titles, labels, helper text, empty states, errors, confirmations, and success messages.

- Title: `[exact text]`
- Primary action: `[exact text]`
- Empty message: `[exact text]`

# Component: [Component Name]

## Purpose

Define the reusable UI responsibility of the component.

## Data Used

- `[input or referenced data-model field]`

## Variants

### [Variant Name]

- Condition: `[when this variant appears]`
- Appearance: `[tokens, icon, label, and emphasis]`
- Behavior: `[interaction, if any]`

## Rules

- `[fallback, composition, truncation, or interaction rule]`

## Used In

- `[screen or component name]`

# Form: [Form Name]

## Used In

- `[screen, modal, or flow]`

## Purpose

Define the outcome the form helps the user request.

## Fields

### [Field Label]

- Data: `[input or data-model reference]`
- Control: `[input type]`
- Required: `[Yes or No]`
- Default: `[value or None]`
- Help text: `[exact text or None]`
- Validation display: `[when and where the error appears]`

## Submit

- Label: `[exact button text]`
- Uses capability: `[exact capability name]`
- Pending behavior: `[rule]`

## Success Behavior

- `[reset, close, navigate, focus, and feedback rules]`

## Failure Behavior

- `[error placement, retained values, and retry rules]`

## Accessibility

- `[labels, descriptions, error association, focus, and keyboard rules]`

## Global Responsive Rules

- Breakpoints: `[design-system references]`
- Touch targets: `[minimum size]`
- Overflow: `[table, code, and long-content behavior]`
- Reduced motion: `[behavior]`

## Global Accessibility Rules

- Conformance target: `[for example, WCAG 2.2 AA]`
- Keyboard access: `[rule]`
- Focus visibility and management: `[rule]`
- Semantics and labels: `[rule]`
- Dynamic announcements: `[rule]`
- Contrast and non-color cues: `[rule]`

## AI Agent Rules

- Do not invent business rules; reference `behavior.md`.
- Do not invent stored fields; reference `data-model.md`.
- Define loading, empty, error, and loaded states for asynchronous UI.
- Preserve exact copy where this file specifies it.
- Identify missing interface decisions instead of silently choosing them.
