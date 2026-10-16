# Interface guide

The interface owns what users see and how they interact: design tokens, layouts, screens, states, components, responsive behavior, accessibility, and copy. Reference stored data from the data model and business capabilities by their exact names from behavior.

Use the [interface template](../templates/interface.md) for structure and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions. Explicitly identify inapplicable areas for products without a visual UI.

## Define shared presentation once

Specify semantic colors; font families and fallbacks; named sizes, weights, and line heights; spacing, borders, radii, and shadows; content widths and breakpoints; minimum touch-target dimensions; and motion durations, easing, and reduced-motion behavior. Use tokens or exact values so implementation does not invent them. State where styles and elevation levels apply.

For themes, use the same semantic token names with values for every supported theme. Define selection: default, system preference, user override, persistence, fallback, and whether changes apply immediately. Screens consume semantic tokens such as Surface or Primary text, not theme-specific values. Check contrast and state visibility in every theme. Document any theme-switching control under its owning screen or component.

Global rules cover shared form validation timing, pending and duplicate-submission behavior, retained input and autosave, destructive-action confirmation or recovery, and feedback conventions. Specify an accessibility target and expectations for keyboard operation, focus, semantics, labels, announcements, contrast, zoom, and assistive technology. For localization, include supported and fallback locales, translation ownership, text direction, and date, time, number, currency, and timezone formatting. Address offline behavior, optimistic updates, privacy, analytics, authentication prompts, and session expiry when applicable. Put exceptions beside the affected screen or component.

## Separate layouts, screens, and components

A layout is a recurring shell. List its screens, regions and placement, navigation destinations and active states, back behavior, breadcrumbs, tabs, deep links, signed-in variants, and responsive changes. Avoid repeating the same shell under every screen.

A screen is a route, page, view, step, or distinct destination. Record its path or platform identifier, parameters and deep links, access requirements, user goal, data, exact capability names, layout, and reusable components. Label transient or derived data explicitly. Use `None` when no capability applies. Describe only screen-specific arrangement beyond the shared layout.

A reusable component needs a contract when its behavior is not obvious; forms are components. Record responsibility, inputs, variants and states, actions, rules, and consumers. Inputs can include stored-data references, transient values, callbacks, permissions, and configuration. Define composition, validation, formatting, fallbacks, truncation, overflow, ordering, and accessibility. Keep meaningful size, emphasis, mode, loading, empty, selected, disabled, invalid, success, and error variants as applicable.

## Cover states that can actually occur

Repeat the template's state entry for applicable states and add domain-specific states where needed. For each, specify its condition, visible and retained content, available actions, disabled controls, focus, and announcements.

| State | What to resolve |
| --- | --- |
| Initial | What appears before loading or interaction begins |
| Loading | First-load progress and unavailable controls |
| Refreshing | What remains visible while existing content reloads |
| Loading more | Pagination or incremental-loading feedback |
| Empty | No content exists; message and available next action |
| No results | Query or filters match nothing; retain them and explain recovery |
| Ready | Normal visible result and available interactions |
| Partial | Available versus unavailable content and recovery |
| Offline | Retained content, unavailable actions, and reconnection |
| Unauthorized | Sign-in requirement and return destination |
| Forbidden | Insufficient permission and a safe destination |
| Not found | Missing resource message and safe navigation |
| Error | Failure message, retained content, retry, or recovery |

Do not copy the whole catalog into every screen. Missing applicable states are coverage gaps; inapplicable states are not requirements.

## Specify complete action outcomes

For each meaningful control, gesture, shortcut, automatic interaction, or navigation action, describe:

- **Trigger:** the control or interaction that starts it.
- **Capability:** an exact behavior name, or `None` for interface-only actions.
- **Pending:** progress, disabled controls, duplicate prevention, optimistic changes, retained content, focus, and announcements.
- **Success:** visible updates, feedback, scrolling, navigation, focus, and announcements.
- **Failure:** exact message, retained input or content, reversal of optimistic changes, focus, retry, and recovery.

Keep screen-only responsive requirements, accessibility exceptions, and exact copy under Screen-Specific Rules. Do not substitute a business effect for a description of what the user sees.

## Review before marking ready

Check capability and data references, state coverage, action recovery, responsive changes, themes, and accessibility. Use the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions) for missing decisions and coverage.
