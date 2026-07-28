# Interface Spec

This file defines what users see and how they interact with the application, including its design system, layouts, screens, states, actions, components, responsive behavior, accessibility, and user-facing copy. It is the source of truth for presentation and interaction.

<!-- Keep the sections that apply to the product and delete unused optional entries. -->

# Design System

## Colors

<!--
Name every supported theme and define how the active theme is selected, including
the default, system preference, user override, persistence, and fallback as applicable.
Use the same semantic token names in every theme so screens and components never
depend on theme-specific values. Add product-specific semantic tokens as needed and
verify required contrast in every theme.
-->

- Supported themes: [names]
- Theme behavior: [default, system preference, user override, persistence, fallback, and change behavior]

<!-- Copy this subsection for every supported theme. -->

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

<!-- Name interface, display, brand, and monospace families as applicable, including fallbacks. -->
- Font families: [values]

<!-- Use named tokens with exact values, such as small, body, large, and heading. -->
- Font sizes: [scale and values]

<!-- Use numeric or named weights and state where each is used. -->
- Font weights: [scale and values]

<!-- Use unitless, relative, or exact values and associate them with text styles. -->
- Line heights: [scale and values]

## Spacing and Shape

<!-- Use tokens, a numeric scale, a base unit, or exact values. -->
- Spacing scale: [scale and values]

<!-- Include default, emphasized, divider, and focus widths as applicable. -->
- Border widths: [values]

<!-- Include controls, cards, dialogs, pills, circles, or other semantic shapes. -->
- Corner radii: [scale and values]

<!-- Include elevation levels and state where each may be used. -->
- Shadows: [scale and values]

## Responsive and Motion

<!-- Include page, reading, form, dialog, and full-width limits as applicable. -->
- Content widths: [values]

<!-- Name exact viewport, container, or platform breakpoints. -->
- Breakpoints: [names and values]

<!-- State the minimum width and height for touch or pointer targets. -->
- Minimum touch target: [value]

<!-- Define durations, easing, allowed properties, and when animation communicates state. -->
- Motion: [durations and easing]

<!-- Common choices: remove, reduce, or replace non-essential motion when the user requests reduced motion. -->
- Reduced motion: [behavior]

# Global Rules

<!-- Cover validation timing, inline errors, pending state, duplicate submission, retained input, and autosave as applicable. -->
- Forms: [rules]

<!-- Cover confirmation, undo, soft deletion, recovery, and permanent deletion. -->
- Destructive actions: [rules]

<!-- Examples: inline message, field error, banner, toast, notification center, badge, or system notification. -->
- Feedback: [conventions]

<!-- Include target standard, keyboard, focus, semantics, labels, announcements, contrast, zoom, and assistive technology. -->
- Accessibility: [requirements]

<!-- Include supported locales, fallback locale, translation ownership, text direction, and date, time, number, currency, or timezone formatting. -->
- Localization: [rules]

<!-- Optional examples: offline support, optimistic updates, privacy, analytics, authentication prompts, or session expiry. -->
- Other global rules: [rules or none]

# Layouts

<!--
Copy this section for every recurring shell.
Examples: Marketing, Authentication, Dashboard, Settings, Full Screen,
Split View, Centered Content, Mobile Tab, or Modal Flow.
-->

## Layout: [Layout Name]

<!-- List every screen using this layout. -->
- Used by: [screens]

<!-- Describe header, navigation, sidebars, main content, secondary panels, footer, overlays, and their placement. -->
- Structure: [regions and placement]

<!-- Cover destinations, active state, back behavior, breadcrumbs, tabs, deep links, and signed-in variants. -->
- Navigation: [behavior]

<!-- Describe stacking, hiding, reordering, resizing, scrolling, and navigation changes across breakpoints or platforms. -->
- Responsive behavior: [changes]

# Screens

<!-- Copy this section for every route, page, view, step, or distinct user destination. -->

## Screen: [Screen Name]

<!-- Include path, route parameters, query parameters, deep links, or platform destination identifiers. -->
- Route: [destination]

<!-- Common values: Public, Authenticated, Guest only, Role required, Permission required, Owner only, or System initiated. -->
- Access: [requirement]

<!-- State the user's outcome rather than a feature or implementation description. -->
- Purpose: [user goal]

<!-- Reference entities and fields from data-model.md; label transient or derived data explicitly. -->
- Data: [data references]

<!-- Use exact capability names from behavior.md. Write "None" for read-only informational screens with no capability. -->
- Capabilities: [capability names]

<!-- Reference a layout and describe only screen-specific arrangement here. -->
- Layout: [layout and screen-specific structure]

<!-- List reusable components by their exact names. -->
- Components: [component names]

### States

<!--
Keep only states that can occur and add domain-specific states as needed.
For each state, define its condition, visible content, available actions,
disabled controls, retained content, focus behavior, and announcements.
-->

- Initial: [state before loading or interaction begins]
- Loading: [first-load behavior]
- Refreshing: [behavior while existing content reloads]
- Loading more: [pagination or incremental-loading behavior]
- Empty: [condition, message, and available action]
- No results: [condition, message, retained query or filters, and recovery]
- Ready: [normal visible result]
- Partial: [available content, unavailable content, and recovery]
- Offline: [retained content, unavailable actions, and reconnection behavior]
- Unauthorized: [sign-in requirement and return behavior]
- Forbidden: [permission message and safe destination]
- Not found: [message and safe destination]
- Error: [message, retained content, and retry or recovery action]

### Actions

<!-- Copy this section for every meaningful control, gesture, shortcut, automatic interaction, or navigation action. -->

#### [Action Name]

<!-- Examples: select a button, submit a form, choose an item, drag, swipe, use a shortcut, reach a scroll threshold, or open a deep link. -->
- Trigger: [control or interaction]

<!-- Use one exact name from behavior.md, or "None" for interface-only actions such as opening a panel. -->
- Capability: [capability name]

<!-- Define progress, disabled controls, duplicate prevention, optimistic changes, retained content, focus, and announcements. -->
- Pending: [behavior]

<!-- Define visible updates, feedback, focus, scrolling, navigation, and announcements. -->
- Success: [behavior]

<!-- Define the message, retained input or content, reverted optimistic changes, focus, retry, and recovery. -->
- Failure: [behavior]

### Screen-Specific Rules

<!-- Include only exceptions or requirements not already owned by the layout or global rules. -->

- Responsive: [rule or none]
- Accessibility: [rule or none]
- Copy: [exact user-facing text or none]

# Components

<!--
Copy this section for every reusable component with a meaningful contract.
Examples: navigation, card, form, field, table, list, filter, dialog,
drawer, menu, notification, uploader, media viewer, or empty state.
-->

## Component: [Component Name]

<!-- State the component's one reusable responsibility. -->
- Purpose: [responsibility]

<!-- Reference data-model fields or name transient values, callbacks, permissions, and configuration. -->
- Inputs: [inputs]

<!-- Include size, emphasis, mode, loading, empty, selected, disabled, invalid, success, and error variants as applicable. -->
- Variants and states: [conditions, appearance, and behavior]

<!-- Reference exact capabilities and name interface-only interactions. -->
- Actions: [interactions]

<!-- Cover composition, validation, formatting, fallback, truncation, overflow, ordering, and accessibility. -->
- Rules: [rules]

<!-- List screens, layouts, or components that consume this component. -->
- Used by: [consumers]
