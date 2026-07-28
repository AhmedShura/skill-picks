# Guide to `interface.md`

This file defines what users see and how they interact with the application, including its design system, layouts, screens, states, actions, components, responsive behavior, accessibility, and user-facing copy. It is the source of truth for presentation and interaction.

> Place this definition immediately below the `# Interface Spec` title. It tells people and LLMs what this specification owns.
>
> The template also contains HTML comments with common design-system values, layouts, access models, states, actions, and component variants. Those comments are editing guidance: they are visible in the Markdown source but hidden when rendered. Keep applicable entries, delete unused optional entries, and add product-specific states or rules when necessary.

> ## Design System
>
> Define the shared visual language once so individual screens and components can refer to it:
>
> - **Colors** records supported themes and semantic colors rather than screen-specific values.
> - **Typography** defines font families, named sizes, weights, and line heights.
> - **Spacing and Shape** defines spacing, borders, radii, and shadows.
> - **Responsive and Motion** defines content widths, breakpoints, touch targets, transitions, and reduced-motion behavior.
>
> Use design tokens or exact values so implementation does not have to invent them.
>
> When the product supports multiple themes, keep one semantic token set and add a `Theme` subsection containing its values for every supported theme. Also specify how the active theme is chosen: the default, whether it follows the system preference, whether a user override exists, how that override is persisted, what fallback applies, and whether theme changes take effect immediately. Screens and components should consume semantic tokens such as `Surface` or `Primary text`; they should not select light- or dark-theme values directly. Verify contrast and state visibility in every supported theme. If users can change the theme in the interface, define that control and its action under the owning screen or component.

> ## Global Rules
>
> Include only rules that apply throughout the interface. Typical topics are form validation and pending states, destructive-action confirmation, feedback conventions, keyboard and focus behavior, semantic accessibility, announcements, localization, offline support, session expiry, and date or number formatting.
>
> Keep exceptions beside the screen or component that owns them.

> ## Layouts
>
> Create one layout section for each recurring application shell:
>
> - **Used by** lists the screens that use it.
> - **Structure** describes its regions and placement.
> - **Navigation** defines destinations, active states, breadcrumbs, tabs, deep links, and back behavior.
> - **Responsive behavior** describes meaningful viewport- or platform-dependent changes.
>
> Layouts describe shared page structure; they should not duplicate individual screen content.

> ## Screens
>
> Create one section per route, page, view, step, or distinct user destination:
>
> - **Route** includes paths, parameters, query parameters, deep links, or platform destination identifiers.
> - **Access** states authentication, role, ownership, or permission requirements.
> - **Purpose** names the user's goal.
> - **Data** references authoritative fields or explicitly identifies transient and derived values.
> - **Capabilities** uses exact names from `behavior.md`.
> - **Layout** references a shared layout and adds only screen-specific structure.
> - **Components** lists reusable components by their exact names.
>
> Keep only states that can occur. The template offers initial, loading, refreshing, loading-more, empty, no-results, ready, partial, offline, unauthorized, forbidden, not-found, and error states. For each retained state, define its condition, visible content, available actions, disabled controls, retained content, focus behavior, and announcements.

> ### Actions
>
> For every meaningful control, gesture, shortcut, automatic interaction, or navigation action, define:
>
> - **Trigger** — the control or interaction that starts it.
> - **Capability** — the exact behavior it invokes, or `None` for an interface-only action.
> - **Pending** — progress, disabled controls, duplicate prevention, optimistic changes, retained content, focus, and announcements.
> - **Success** — visible updates, feedback, focus, scrolling, navigation, and announcements.
> - **Failure** — message, retained input or content, reverted optimistic changes, focus, retry, and recovery.
>
> Put screen-only responsive rules, accessibility requirements, and exact user-facing copy under `Screen-Specific Rules`.

> ## Components
>
> Document reusable components whose contract is not already obvious. Forms are components.
>
> - **Purpose** states the reusable responsibility.
> - **Inputs** references stored data or identifies transient values, callbacks, permissions, and configuration.
> - **Variants and states** defines meaningful visual or behavioral differences.
> - **Actions** references capabilities and identifies interface-only interactions.
> - **Rules** covers composition, validation, formatting, fallback, truncation, overflow, ordering, and accessibility.
> - **Used by** identifies consumers and helps prevent accidental one-off variants.
