# Interface Spec

This file defines what users see and how they interact with the application, including its design system, layouts, screens, states, actions, components, responsive behavior, accessibility, and user-facing copy. It is the source of truth for presentation and interaction.

# Design System

## Colors

- Supported themes: `Light` and `Dark`
- Theme behavior: Follow the operating-system `prefers-color-scheme` preference, use `Light` when the preference is unavailable, apply preference changes immediately, and provide no in-product override.

### Theme: Light

- Primary: `#2563EB`
- Secondary: `#475569`
- Background: `#F8FAFC`
- Surface: `#FFFFFF`
- Primary text: `#0F172A`
- Secondary text: `#475569`
- Border: `#CBD5E1`
- Success: `#15803D`
- Warning: `#B45309`
- Danger: `#B91C1C`
- Focus: `#2563EB`

### Theme: Dark

- Primary: `#60A5FA`
- Secondary: `#94A3B8`
- Background: `#0F172A`
- Surface: `#1E293B`
- Primary text: `#F8FAFC`
- Secondary text: `#CBD5E1`
- Border: `#475569`
- Success: `#4ADE80`
- Warning: `#FBBF24`
- Danger: `#F87171`
- Focus: `#60A5FA`

## Typography

- Font families: Use the platform system sans-serif font for the interface and the platform monospace font for code.
- Font sizes: `small` is `0.875rem`, `body` is `1rem`, `large` is `1.25rem`, and `heading` is `1.5rem`.
- Font weights: Use `400` for body text, `600` for controls, and `700` for headings.
- Line heights: Use `1.5` for body text and `1.25` for headings.

## Spacing and Shape

- Spacing scale: Use multiples of `0.25rem`, from `0.25rem` through `2rem`.
- Border widths: Use `1px` for controls, cards, and dividers and `2px` for focus indicators.
- Corner radii: Use `0.375rem` for controls and `0.625rem` for cards and dialogs.
- Shadows: Cards and dialogs use `0 1px 2px rgb(15 23 42 / 10%)`.

## Responsive and Motion

- Content widths: The main content column has a maximum width of `42rem`.
- Breakpoints: `compact` ends below `48rem`; `wide` begins at `48rem`.
- Minimum touch target: `44px` by `44px`.
- Motion: Use `150ms ease-out` transitions only when they communicate focus, disclosure, or state change.
- Reduced motion: Remove non-essential transitions when the user requests reduced motion.

# Global Rules

- Forms: Validate on submission and after an invalid field changes; show errors beside their fields, retain entered values after failure, disable all submit controls while pending, and prevent duplicate submission.
- Destructive actions: Require confirmation before deleting a post, name the deleted content and consequences, and provide no undo because deletion is permanent.
- Feedback: Show field failures beside their fields, action failures beside the initiating content or control, and successful changes inline or at the navigation destination; use a live status region for asynchronous results.
- Accessibility: Conform to WCAG 2.2 AA in every supported theme; use semantic landmarks and controls, support keyboard operation, keep focus visible, move focus only when the user's context changes, and announce loading and result messages without interrupting current input.
- Localization: The example supports English only; display dates and times in the user's local timezone using the browser locale and do not expose raw UTC values in the interface.
- Other global rules: Use the design system in this file instead of introducing screen-specific visual values; preserve submitted form values and already loaded content after recoverable failures; authentication prompts preserve the requested return destination.

# Layouts

## Layout: Centered Content

- Used by: `Feed`, `New Post`, and `Post Detail`
- Structure: Place the `Site Header` above a single main-content column; apply standard page padding around the column.
- Navigation: Use `Posts` as the site title. Show `Feed` and, for signed-in users, `New post` as primary links, indicate the active destination with more than color alone, and let the browser provide back behavior.
- Responsive behavior: The content column fills compact screens and is capped at the design-system content width on wide screens; navigation wraps instead of overflowing.

# Screens

## Screen: Feed

- Route: `/` with optional opaque `cursor` and integer `limit` query parameters
- Access: Public
- Purpose: Let people read the newest posts and open their conversations.
- Data: `posts.id`, `posts.body`, `posts.created_at`, each author's `users.username` and `users.display_name`, and a derived count of related `comments` records
- Capabilities: `View Feed`, `View Post`, and `Delete Post`
- Layout: `Centered Content`; place the `Feed` heading above a vertical list of `Post Card` components and pagination controls.
- Components: `Site Header`, `Post Card`, and `Delete Post Dialog`

### States

- Loading: While the first `View Feed` request is pending, keep the header and heading visible, show non-interactive post-card placeholders, set `aria-busy` on the feed region, and announce `Loading posts.`
- Loading more: While a later page is pending, retain all post cards, disable `Load more`, show progress beside it, keep focus on the control, and announce `Loading more posts.`
- Empty: When the first successful response contains no posts, show `No posts yet.` and show `Write the first post` to signed-in users; focus remains on the `Feed` heading and the empty message is announced.
- Ready: After a successful non-empty response, show posts newest first, link each card to its post, expose `Delete` only for posts authored by the signed-in user, and show `Load more` only when a next cursor exists.
- Error: When the first request fails, show `Posts could not be loaded.` with `Try again` and move focus to the message. When a later request fails, retain existing posts, show the same message beside `Load more`, and keep focus on `Load more`.

### Actions

#### Load More

- Trigger: Select `Load more`.
- Capability: `View Feed`
- Pending: Enter the `Loading more` state and prevent another pagination request.
- Success: Append the returned posts, update the next cursor, announce `[count] more posts loaded.`, and keep focus on `Load more` when it remains available or move focus to the first appended post when no next cursor remains.
- Failure: Retain existing posts and the current cursor, show `Posts could not be loaded.` with `Try again`, and return focus to `Load more`.

#### Open Post

- Trigger: Select a post's author-and-time link or comment-count link.
- Capability: `View Post`
- Pending: Follow normal browser navigation and do not change the existing feed before the destination loads.
- Success: Show the `Post Detail` screen and place focus on its page heading.
- Failure: Show the `Post Detail` error or not-found state for the requested post.

#### Delete Post

- Trigger: Select `Delete` on a post authored by the signed-in user, then confirm in the `Delete Post Dialog`.
- Capability: `Delete Post`
- Pending: Keep the dialog open, disable its controls, set `aria-busy`, and announce `Deleting post.`
- Success: Close the dialog, remove the post card, move focus to the next post or the `Feed` heading when none remains, and announce `Post deleted.`
- Failure: Keep the post and dialog visible, re-enable its controls, show the returned safe error beside the confirmation action, and focus the error.

## Screen: New Post

- Route: `/posts/new`
- Access: Authenticated
- Purpose: Let a signed-in user publish a short post.
- Data: New `posts.body`
- Capabilities: `Create Post`
- Layout: `Centered Content`; place the `New post` heading above the `Post Form`.
- Components: `Site Header` and `Post Form`

### States

- Ready: Show an empty `Post Form`, place initial focus on the page heading, and enable `Publish post` only when the body passes client-side validation.
- Unauthorized: When the user is signed out, show `Sign in to write a post.` with a sign-in action that preserves `/posts/new` as the return destination and a link back to the feed; place focus on the message.

### Actions

#### Publish Post

- Trigger: Enter a body and select `Publish post`.
- Capability: `Create Post`
- Pending: Retain the body, disable the complete form, set `aria-busy`, prevent duplicate submission, and announce `Publishing post.`
- Success: Navigate to the created post, place focus on the `Post Detail` heading, and announce `Post published.`
- Failure: Keep the entered body, re-enable the form, show the validation or safe service error beside the form or related field, and focus the first error.

### Screen-Specific Rules

- Responsive: The text area fills the content column at every supported width.
- Accessibility: Associate the character count and current validation message with the text area without making every keystroke an assertive announcement.
- Copy: Label the text area `What do you want to share?` and the submit action `Publish post`.

## Screen: Post Detail

- Route: `/posts/:postId`
- Access: Public for reading; authentication and authorship are required for contributing or deleting.
- Purpose: Let people read one post and its conversation, add a comment, or delete a post they authored.
- Data: `posts.id`, `posts.body`, `posts.created_at`, `posts.updated_at`, `posts.author_id`, the post author's `users.username` and `users.display_name`, and each related comment's `comments.id`, `comments.body`, `comments.created_at`, `comments.author_id`, and author `users` fields
- Capabilities: `View Post`, `Add Comment`, and `Delete Post`
- Layout: `Centered Content`; place the complete `Post Card` above a `Comments` heading and list comments from oldest to newest.
- Components: `Site Header`, `Post Card`, `Comment Form`, and `Delete Post Dialog`

### States

- Loading: While `View Post` is pending, keep the header visible, show placeholders for the post and comments, set `aria-busy` on the main region, and announce `Loading post.`
- Empty: After a successful response with no comments, show the post and `No comments yet.`; keep the `Comment Form` visible to signed-in users and announce the empty message.
- Ready: Show the post and ordered comments, expose `Delete post` only to its author, show the `Comment Form` to signed-in users, and show `Sign in to comment.` to signed-out users.
- Not found: When the post does not exist, show `Post not found.` with a link back to the feed and move focus to the message.
- Error: When the post cannot be loaded for another reason, show `This post could not be loaded.` with `Try again`, retain no stale post data, and move focus to the message.

### Actions

#### Add Comment

- Trigger: Enter a body and select `Comment`.
- Capability: `Add Comment`
- Pending: Retain the body, disable the complete form, set `aria-busy`, prevent duplicate submission, and announce `Adding comment.`
- Success: Clear the field, append the new comment in chronological order, move focus to it, and announce `Comment added.`
- Failure: Keep the entered body, re-enable the form, show the validation or safe service error beside the form or related field, and focus the first error.

#### Delete Post

- Trigger: Select `Delete post`, then confirm in the `Delete Post Dialog`.
- Capability: `Delete Post`
- Pending: Keep the dialog open, disable its controls, set `aria-busy`, and announce `Deleting post.`
- Success: Navigate to the feed, place focus on the `Feed` heading, and announce `Post deleted.`
- Failure: Keep the post and dialog visible, re-enable its controls, show the returned safe error beside the confirmation action, and focus the error.

### Screen-Specific Rules

- Responsive: Post and comment text wraps without horizontal scrolling.
- Accessibility: Use semantic headings and `article` elements for the post and comments.
- Copy: Use `No comments yet.`, `Sign in to comment.`, and `Delete post` exactly as written.

# Components

## Component: Site Header

- Purpose: Provide the site identity and primary navigation.
- Inputs: The transient current route and authenticated-user state
- Variants and states: Hide `New post` when the user is signed out and indicate the active destination with text styling and `aria-current="page"`.
- Actions: `Feed` and `New post` perform interface-only navigation and invoke no capability until their destination requests data or submits a change.
- Rules: Render the site title and navigation inside a semantic `header` and labeled `nav`; preserve visible focus and the minimum touch target for every link.
- Used by: `Centered Content`

## Component: Post Card

- Purpose: Present one post consistently in feed and detail contexts.
- Inputs: `posts.id`, `posts.body`, `posts.created_at`, `posts.author_id`, the author's `users.username` and `users.display_name`, optional derived comment count, and transient current-user ownership
- Variants and states: The feed variant may truncate only surrounding metadata and shows the comment count link; the detail variant shows the complete post body.
- Actions: Opening the post uses `View Post`; show `Delete` only when the signed-in user authored the post and use `Delete Post` after confirmation.
- Rules: Render the post as an `article`, preserve body whitespace, wrap long text without horizontal scrolling, and format the time according to the global localization rule.
- Used by: `Feed` and `Post Detail`

## Component: Post Form

- Purpose: Collect the body of a new post.
- Inputs: New `posts.body`
- Variants and states: Empty, valid, invalid, pending, and failure states; show a character count in every interactive state.
- Actions: `Publish post` uses `Create Post`.
- Rules: Use a multiline text area labeled `What do you want to share?`; trim the submitted value and require 1 to 500 characters as defined by `Create Post`.
- Used by: `New Post`

## Component: Comment Form

- Purpose: Collect a comment on a post.
- Inputs: New `comments.body` and the target `posts.id`
- Variants and states: Empty, valid, invalid, pending, and failure states.
- Actions: `Comment` uses `Add Comment`.
- Rules: Use a multiline text area labeled `Add a comment`; trim the submitted value and require 1 to 300 characters as defined by `Add Comment`.
- Used by: `Post Detail`

## Component: Delete Post Dialog

- Purpose: Confirm permanent deletion of a post and all its comments.
- Inputs: The target `posts.id`, a short derived preview of `posts.body`, and callbacks to confirm or cancel
- Variants and states: Ready, pending, and failure states; pending disables both confirmation and cancellation.
- Actions: `Delete` uses `Delete Post`; `Cancel` closes the dialog without invoking a capability.
- Rules: Use the exact prompt `Delete this post and all of its comments?`, label the destructive action `Delete`, move focus to `Cancel` when opened, trap focus while open, close on `Escape` only when not pending, and return focus to the trigger when canceled.
- Used by: `Feed` and `Post Detail`
