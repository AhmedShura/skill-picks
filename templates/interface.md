# Interface Spec

This file defines what users see and how they interact with the application, including its design system, layouts, screens, states, actions, components, responsive behavior, accessibility, and user-facing copy. It is the source of truth for presentation and interaction.

<!-- Keep applicable sections. Resolve placeholders and material Open Questions before implementing dependent work. -->

# Design System

## Colors

- Supported themes: [names]
- Theme behavior: [default, system preference, user override, persistence, fallback, and change behavior]

<!-- Repeat per theme using the same semantic tokens. -->

### Theme: [Theme Name]

- Primary: [value]
- Secondary: [value]
- Background: [value]
- Surface: [value]
- Primary text: [value]
- Secondary text: [value]
- Border: [value]
- Success: [value]
- Warning: [value]
- Danger: [value]
- Focus: [value]

## Typography

- Font families: [values]
- Font sizes: [scale and values]
- Font weights: [scale and values]
- Line heights: [scale and values]

## Spacing and Shape

- Spacing scale: [scale and values]
- Border widths: [values]
- Corner radii: [scale and values]
- Shadows: [scale and values]

## Responsive and Motion

- Content widths: [values]
- Breakpoints: [names and values]
- Minimum touch target: [value]
- Motion: [durations and easing]
- Reduced motion: [behavior]

# Global Rules

- Forms: [rules]
- Destructive actions: [rules]
- Feedback: [conventions]
- Accessibility: [requirements]
- Localization: [rules]
- Other global rules: [rules or none]

# Layouts

<!-- Repeat per shared application shell. -->

## Layout: [Layout Name]

- Used by: [screens]
- Structure: [regions and placement]
- Navigation: [behavior]
- Responsive behavior: [changes]

# Screens

<!-- Repeat per distinct destination. Reference exact capability and component names. -->

## Screen: [Screen Name]

- Route: [destination]
- Access: [requirement]
- Purpose: [user goal]
- Data: [data references]
- Capabilities: [capability names]
- Layout: [layout and screen-specific structure]
- Components: [component names]

### States

<!-- Repeat for each applicable state; include domain-specific states as needed. -->
- [State name]: [condition, visible and retained content, available actions, disabled controls, focus, and announcements]

### Actions

<!-- Repeat per meaningful interaction; use None for an interface-only capability. -->

#### [Action Name]

- Trigger: [control or interaction]
- Capability: [capability name]
- Pending: [behavior]
- Success: [behavior]
- Failure: [behavior]

### Screen-Specific Rules

- Responsive: [rule or none]
- Accessibility: [rule or none]
- Copy: [exact user-facing text or none]

# Components

<!-- Repeat for reusable components with a meaningful contract, including forms. -->

## Component: [Component Name]

- Purpose: [responsibility]
- Inputs: [inputs]
- Variants and states: [conditions, appearance, and behavior]
- Actions: [interactions]
- Rules: [rules]
- Used by: [consumers]

## Open Questions

<!-- Include impact; add an owner or date only when known. Write None when resolved. -->

- [unresolved question or coverage gap and its impact]
