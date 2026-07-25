# Interface Specification

This file defines what users see and how they interact with the application.

> Interface actions reference capabilities in `behavior.md`. Interface data references fields in `data-model.md`. Technology and implementation choices belong in `engineering.md`. Omit anything that does not apply instead of filling the file with placeholders.

# Design System

> Define the shared visual language once and reference it from layouts, screens, and components.

## Colors

- Primary: `[value]`
- Secondary: `[value]`
- Background: `[value]`
- Surface: `[value]`
- Primary text: `[value]`
- Secondary text: `[value]`
- Border: `[value]`
- Success: `[value]`
- Warning: `[value]`
- Danger: `[value]`
- Focus: `[value]`

## Typography

- Font families: `[interface, display, and monospace fonts as applicable]`
- Font sizes: `[named scale and values]`
- Font weights: `[named scale and values]`
- Line heights: `[named scale and values]`

## Spacing and Shape

- Spacing scale: `[named scale and values]`
- Border widths: `[values]`
- Corner radii: `[named scale and values]`
- Shadows: `[named scale and values]`

## Responsive and Motion

- Content widths: `[values]`
- Breakpoints: `[names and values]`
- Minimum touch target: `[value]`
- Motion: `[durations and easing]`
- Reduced motion: `[behavior]`

# Global Rules

> Define only rules that apply throughout the interface.

- Forms: `[validation, pending, and duplicate-submit behavior]`
- Destructive actions: `[confirmation and recovery behavior]`
- Feedback: `[inline, toast, notification, or other conventions]`
- Accessibility: `[conformance, keyboard, focus, semantics, and announcements]`
- Localization: `[supported locales and formatting rules]`

# Layouts

> Copy this section for each recurring application shell.

## Layout: [Layout Name]

- Used by: `[screens]`
- Structure: `[regions and their placement]`
- Navigation: `[destinations, active state, and back or breadcrumb behavior]`
- Responsive behavior: `[meaningful changes across viewport sizes]`

# Screens

> Copy this section for each screen. Describe the normal ready state in the screen itself; use the States section for meaningful alternatives.

## Screen: [Screen Name]

- Route: `[path, parameters, and query parameters]`
- Access: `[public, authenticated, or permission requirement]`
- Purpose: `[the user's goal]`
- Data: `[references to data-model.md]`
- Capabilities: `[exact names from behavior.md]`
- Layout: `[layout name and screen-specific structure]`
- Components: `[components used by the screen]`

### States

- Loading: `[what remains visible, what is pending, and what is disabled]`
- Empty: `[condition, message, and available action]`
- Error: `[condition, message, retained content, and recovery action]`
- `[Other state]`: `[condition and visible result]`

### Actions

#### [Action Name]

- Trigger: `[control or interaction]`
- Capability: `[exact name from behavior.md]`
- Pending: `[visible feedback and disabled controls]`
- Success: `[visible update, focus, feedback, and navigation]`
- Failure: `[message, retained input, and recovery]`

### Screen-Specific Rules

- Responsive: `[exceptions to the layout or global rules]`
- Accessibility: `[testable requirements beyond the global rules]`
- Copy: `[exact user-facing text when wording matters]`

# Components

> Copy this section for each reusable component whose contract is not already obvious. Forms are components; they do not need a separate top-level section.

## Component: [Component Name]

- Purpose: `[the component's reusable responsibility]`
- Inputs: `[data-model references or transient inputs]`
- Variants and states: `[conditions, appearance, and behavior]`
- Actions: `[interactions and referenced capabilities]`
- Rules: `[composition, fallback, truncation, validation, or other behavior]`
- Used by: `[screens or components]`
