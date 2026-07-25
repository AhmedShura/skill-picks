# Interface Specification

This file defines the user-facing screens for reading and contributing posts and comments.

Interface actions reference capabilities in `behavior.md`. Interface data references fields in `data-model.md`.

# Design System

## Colors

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

## Typography

- Font families: Use the platform system sans-serif font for the interface and the platform monospace font for code.
- Font sizes: `small` is `0.875rem`, `body` is `1rem`, `large` is `1.25rem`, and `heading` is `1.5rem`.
- Font weights: Use `400` for body text, `600` for controls, and `700` for headings.
- Line heights: Use `1.5` for body text and `1.25` for headings.

## Spacing and Shape

- Spacing scale: Use multiples of `0.25rem`, from `0.25rem` through `2rem`.
- Border width: `1px`
- Corner radii: Use `0.375rem` for controls and `0.625rem` for cards and dialogs.
- Shadow: Cards and dialogs use `0 1px 2px rgb(15 23 42 / 10%)`.

## Responsive and Motion

- Content width: The main content column has a maximum width of `42rem`.
- Breakpoint: Layout adjustments may occur at `48rem`.
- Minimum touch target: `44px` by `44px`
- Motion: Use `150ms ease-out` for interface transitions.
- Reduced motion: Remove non-essential transitions when the user requests reduced motion.

# Global Rules

- Use the system defined in this file rather than introducing screen-specific colors, typography, or spacing values.
- Show validation errors beside the related field.
- Disable a submitted form until its request finishes.
- Ask for confirmation before deleting a post.
- Show failures next to the content or action that failed.
- Show dates in the user's local timezone.
- All controls are keyboard accessible and have visible focus.
- Loading and result messages are announced without unexpectedly moving focus.

# Layouts

## Layout: Centered Content

- Used by: `Feed`, `New Post`, and `Post Detail`
- Structure: Show the site header above a single centered content column.
- Navigation: Use `Posts` as the site title. Show `Feed` and, for signed-in users, `New post` as primary links. Indicate the active destination.
- Responsive behavior: The content column fills small screens with standard page padding and is capped at the design-system content width on larger screens.

# Screens

## Screen: Feed

- Route: `/`
- Access: Public
- Purpose: Let people read the newest posts and open their conversations.
- Data: `Post.body`, `Post.created_at`, the author's `User.username` and `User.display_name`, and a derived comment count
- Capabilities: `View Feed` and `Delete Post`
- Layout: `Centered Content`; show a page heading followed by a vertical list of post cards.
- Components: `Site Header` and `Post Card`

### States

- Loading: Show post-card placeholders. Keep previously loaded posts visible when loading another page, and disable `Load more`.
- Empty: Show `No posts yet.` and, for signed-in users, a `Write the first post` link.
- Error: Show `Posts could not be loaded.` with a `Try again` action. Keep previously loaded posts visible when loading another page fails.
- Ready: Show posts newest first, a link from each card to its post, and `Load more` when the response includes a next cursor.

### Actions

#### Load More

- Trigger: Select `Load more`.
- Capability: `View Feed`
- Pending: Disable `Load more` and show progress without replacing existing posts.
- Success: Append the next page without moving keyboard focus to the top.
- Failure: Retain existing posts and show the feed error with `Try again`.

#### Delete Post

- Trigger: Select `Delete` on a post authored by the signed-in user, then confirm `Delete this post and all of its comments?`
- Capability: `Delete Post`
- Pending: Disable the confirmation action until the request finishes.
- Success: Remove the post card and announce `Post deleted.`
- Failure: Retain the post and show the returned error next to its card.

## Screen: New Post

- Route: `/posts/new`
- Access: Signed-in users only
- Purpose: Let a user publish a short post.
- Data: New `Post.body`
- Capabilities: `Create Post`
- Layout: `Centered Content`; show the page heading above the post form.
- Components: `Site Header` and `Post Form`

### Actions

#### Publish Post

- Trigger: Select `Publish post`.
- Capability: `Create Post`
- Pending: Disable the form until the request finishes.
- Success: Navigate to the created post.
- Failure: Keep the entered text and show the error beside the form.

## Screen: Post Detail

- Route: `/posts/:postId`
- Access: Public for reading; sign-in is required to comment or delete.
- Purpose: Let people read one post and its conversation.
- Data: `Post.body`, `Post.created_at`, `Post.author_id`, the post author's `User.username` and `User.display_name`, `Comment.body`, `Comment.created_at`, and each comment author's `User.username` and `User.display_name`
- Capabilities: `View Post`, `Add Comment`, and `Delete Post`
- Layout: `Centered Content`; show the complete post above a `Comments` heading and show comments oldest first.
- Components: `Site Header`, `Post Card`, and `Comment Form`

### States

- Loading: Show placeholders for the post and comments.
- Empty comments: Show `No comments yet.` while keeping the comment form visible to signed-in users.
- Error: Show `This post could not be loaded.` with a `Try again` action.
- Not found: Show `Post not found.` with a link back to the feed.
- Ready: Show the post, ordered comments, and `Delete post` only to the post author. Show the comment form to signed-in users and `Sign in to comment.` to signed-out users.

### Actions

#### Add Comment

- Trigger: Select `Comment`.
- Capability: `Add Comment`
- Pending: Disable the comment form until the request finishes.
- Success: Clear the field, append the new comment, and announce `Comment added.`
- Failure: Keep the entered text and show the error beside the form.

#### Delete Post

- Trigger: Select `Delete post`, then confirm `Delete this post and all of its comments?`
- Capability: `Delete Post`
- Pending: Disable the confirmation action until the request finishes.
- Success: Navigate to the feed and announce `Post deleted.`
- Failure: Keep the post visible and show the returned error.

### Screen-Specific Rules

- Responsive: Post and comment text wraps without horizontal scrolling.
- Accessibility: Use semantic headings and article elements for the post and comments.
- Accessibility: The delete confirmation traps focus while open and returns focus to its trigger when closed.

# Components

## Component: Site Header

- Purpose: Provide the site identity and primary navigation.
- Inputs: The current route and the signed-in state
- Variants and states: Hide `New post` when the user is signed out and indicate the active destination.
- Used by: All screens

## Component: Post Card

- Purpose: Present a post consistently in feeds and detail views.
- Inputs: `Post.body`, `Post.created_at`, the author's `User.username` and `User.display_name`, and an optional derived comment count
- Variants and states: The feed variant shows the comment count and link to the post; the detail variant shows the complete post.
- Actions: Show `Delete` only when the signed-in user authored the post; deletion uses `Delete Post`.
- Rules: Wrap long post text without horizontal scrolling.
- Used by: `Feed` and `Post Detail`

## Component: Post Form

- Purpose: Collect the body of a new post.
- Inputs: New `Post.body`
- Variants and states: Show a character count, inline validation, a disabled pending state, and an inline failure state.
- Actions: `Publish post` uses `Create Post`.
- Rules: Use a multiline text area labeled `What do you want to share?` with a maximum length of 500 characters.
- Used by: `New Post`

## Component: Comment Form

- Purpose: Collect a comment on a post.
- Inputs: New `Comment.body`
- Variants and states: Show inline validation, a disabled pending state, and an inline failure state.
- Actions: `Comment` uses `Add Comment`.
- Rules: Use a multiline text area labeled `Add a comment` with a maximum length of 300 characters.
- Used by: `Post Detail`
