# Interface guide

The interface owns what users see and how they interact: design tokens, layouts, screens, states, components, responsive behavior, accessibility, and copy. Reference stored data from the data model and business capabilities by their exact names from behavior.

Use the [interface template](../templates/interface.md) for structure and the [shared writing guide](spec-writing-guide.md) for drafting and unresolved decisions. Explicitly identify inapplicable areas for products without a visual UI. Apply template formatting to new documents and authorized structural alignment; preserve existing structure during targeted updates and resumed drafts, following the [shared structure rules](spec-writing-guide.md#follow-the-template-structure).

## Settle visual direction

For intent-led UI creation and updates that change visual design, inspect supplied references, established design decisions, and relevant existing styles. Present the existing palette and typography for review, or recommend concrete defaults when none are established. Show semantic color roles with actual values and a typography scale with font families, sizes, weights, and line heights; use a compact table, swatches, or a preview when useful. Describe the intended appearance, not just token names or a CSS path.

Ask one focused question about accepting or changing the presented visual proposal, then refine only the parts the user wants to change. Related values can form one coherent proposal; do not turn it into a questionnaire requiring a separate answer for every token. Approval of interactions, layouts, or a broadly described dashboard experience does not approve unseen colors and typography. A direction such as “warm and calm” guides a proposal but does not settle its concrete values.

Obtain approval of the presented values or explicit delegation to choose them. With delegation, choose and record values within the delegated scope without requiring another approval round. Preserve already approved visual choices without reconfirming them. Record the selected direction and its basis: user-supplied requirements, approval, or delegation. Keep unaccepted proposals and missing values in Open Questions; silence does not settle them.

Adoption records observed styling and its evidence without requiring design approval or a redesign interview. Targeted updates revisit only affected decisions. Skip this checkpoint for nonvisual products and explicit blank-template requests.

## Define shared presentation once

Specify semantic colors; font families and fallbacks; named sizes, weights, and line heights; spacing, borders, radii, and shadows; content widths and breakpoints; minimum touch-target dimensions; and motion durations, easing, and reduced-motion behavior. Use tokens or exact values so implementation does not invent them. State where styles and elevation levels apply.

Keep settled values in this spec or reference an explicitly authoritative design system with identifiable tokens and resolvable values. An implementation stylesheet is evidence of current styling, not automatically an approved design-system contract. Avoid duplicating values when a referenced design system owns them.

Use the template color table with a Token column and one value column per supported theme (Value for a single theme). Do not add duplicate Theme subsections or prose that repeats the table. Retain canonical semantic roles; add rows only for actual extra tokens as permitted by the template. Put presets and custom-fill rules in Color rules. For themes, use the same semantic token names with values for every supported theme. Define selection: default, system preference, user override, persistence, fallback, and whether changes apply immediately. Screens consume semantic tokens such as Surface or Primary text, not theme-specific values. Check contrast and state visibility in every theme. Document any theme-switching control under its owning screen or component.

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

## Review coverage

Check capability and data references, state coverage, action recovery, responsive changes, themes, and accessibility. Use the [shared open-question rules](spec-writing-guide.md#manage-unresolved-decisions) for missing decisions and coverage.

Check that applicable visual foundations resolve to concrete values and that their decision basis matches the workflow. Vague color names, “system typography” without a concrete font stack and scale, and unexplained CSS links do not establish complete coverage. Distinguish an approved direction from settled tokens; record missing values or unaccepted proposals as gaps rather than declaring appearance settled.
