# Interface Spec

This file defines what users see and how they interact with the application, including its design system, layouts, screens, states, actions, components, responsive behavior, accessibility, and user-facing copy. It is the source of truth for presentation and interaction.

<!-- Required structure: preserve canonical headings, order, and field labels. Retain inapplicable required sections with a reason. Only explicitly optional sections may be omitted. Resolve placeholders and material Open Questions before dependent implementation. -->

## Design System

- Visual style: [intended appearance and how it was chosen]
- Design source: [values defined below, or link to the design system followed]

### Colors

- Supported themes: [names]
- Theme behavior: [default, system preference, user override, persistence, fallback, and change behavior]

<!-- Use one table: one Value column for a single theme, or one column per named theme for multiple themes. Retain the semantic role rows and order. Token names are project-specific. Unused roles must say Not applicable with a reason. Add rows only for actual additional color tokens; do not repeat per-theme sections or duplicate the table in prose. -->

| Role | Token | [Theme name] | [Additional theme, if supported] |
| --- | --- | --- | --- |
| Primary | [token] | [value] | [value] |
| Secondary | [token] | [value] | [value] |
| Background | [token] | [value] | [value] |
| Surface | [token] | [value] | [value] |
| Primary text | [token] | [value] | [value] |
| Secondary text | [token] | [value] | [value] |
| Border | [token] | [value] | [value] |
| Success | [token or Not applicable] | [value or reason] | [value or reason] |
| Warning | [token or Not applicable] | [value or reason] | [value or reason] |
| Danger | [token] | [value] | [value] |
| Focus | [token] | [value] | [value] |

- Color rules: [presets, custom-color behavior, contrast selection, and state overrides; None if absent]

### Typography

- Font families: [values]
- Font sizes: [scale and values]
- Font weights: [scale and values]
- Line heights: [scale and values]

### Spacing and Shape

- Spacing scale: [scale and values]
- Border widths: [values]
- Corner radii: [scale and values]
- Shadows: [scale and values]

### Responsive and Motion

- Content widths: [values]
- Breakpoints: [names and values]
- Minimum touch target: [value]
- Motion: [durations and easing]
- Reduced motion: [behavior]

## Global Rules

- Forms: [rules]
- Destructive actions: [rules]
- Feedback: [conventions]
- Accessibility: [requirements]
- Localization: [rules]
- Other global rules: [rules or none]

## Layouts

<!-- Repeat per shared application shell. -->

### Layout: [Layout Name]

- Used by: [screens]
- Structure: [regions and placement]
- Navigation: [behavior, or not applicable with reason]
- Responsive behavior: [changes]

## Screens

<!-- Repeat per distinct destination. Reference exact capability and component names. -->

### Screen: [Screen Name]

- Route: [URL, native screen identifier, embedded view identifier, or other destination]
- Access: [requirement]
- Purpose: [user goal]
- Data: [data references]
- Capabilities: [capability names]
- Layout: [layout and screen-specific structure]
- Components: [component names]

#### States

<!-- Repeat for each applicable state; include domain-specific states as needed. -->
- [State name]: [condition, visible and retained content, available actions, disabled controls, focus, and announcements]

#### Actions

<!-- Repeat per meaningful interaction; use None for an interface-only capability. -->

##### [Action Name]

- Trigger: [control or interaction]
- Capability: [capability name]
- Pending: [behavior]
- Success: [behavior]
- Failure: [behavior]

#### Screen-Specific Rules

- Responsive: [rule or none]
- Accessibility: [rule or none]
- Copy: [exact user-facing text or none]

## Components

<!-- Repeat for components with meaningful contracts, including dialogs and forms. A dialog need not be a separate screen; identify its consumers. -->

### Component: [Component Name]

- Purpose: [responsibility]
- Inputs: [inputs]
- Variants and states: [conditions, appearance, and behavior]
- Actions: [interactions]
- Rules: [rules]
- Used by: [consumers]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
