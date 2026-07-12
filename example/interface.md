# Interface Specification

This file defines the user-facing screens for reading and contributing posts and comments.

## 1. Global UI Rules

- Use a simple centered content column.
- Show loading, empty, error, and loaded states for data fetched from the server.
- Show validation errors beside the related field.
- Disable a submitted form until its request finishes.
- Ask for confirmation before deleting a post.
- Show dates in the user's local timezone.

## 2. Navigation

- Site title: `Posts`
- Primary links: `Feed` and `New post`
- Show `New post` only to signed-in users.

# Screen: Feed

## Route

- Path: `/`
- Access: Public

## Purpose

Let people read the newest posts and open their conversations.

## Data Used

- `Post.body`, `Post.created_at`
- Post author's `User.username` and `User.display_name`
- Derived comment count

## Related Capabilities

- `View Feed`
- `Delete Post`

## Layout and Components

- Show a page heading followed by a vertical list of post cards.
- Each card shows the author's display name and username, post body, creation time, comment count, and a link to the post.
- Show a `Delete` action only when the signed-in user authored the post.
- Show `Load more` when the response includes a next cursor.

## States

- Loading: Show post-card placeholders and disable `Load more`.
- Empty: Show `No posts yet.` and, for signed-in users, a `Write the first post` link.
- Error: Show `Posts could not be loaded.` with a `Try again` action.
- Loaded: Show posts newest first without replacing already loaded pages.

## Actions

### Load More

- Uses capability: `View Feed`
- Append the next page without moving keyboard focus to the top.

### Delete Post

- Ask: `Delete this post and all of its comments?`
- Uses capability: `Delete Post` after confirmation.
- On success, remove the post card and announce `Post deleted.`
- On failure, retain the post and show the returned error.

# Screen: New Post

## Route

- Path: `/posts/new`
- Access: Signed-in users only

## Purpose

Let a user publish a short post.

## Data Used

- New `Post.body`

## Related Capabilities

- `Create Post`

## Form

- Label: `What do you want to share?`
- Control: Multiline text area
- Maximum length: 500 characters
- Show a character count.
- Submit label: `Publish post`
- Uses capability: `Create Post`
- On success, navigate to the created post.
- On failure, keep the entered text and show the error beside the form.

# Screen: Post Detail

## Route

- Path: `/posts/:postId`
- Access: Public for reading; sign-in required to comment or delete

## Purpose

Let people read one post and its conversation.

## Data Used

- `Post.body`, `Post.created_at`, and `Post.author_id`
- Post author's `User.username` and `User.display_name`
- `Comment.body` and `Comment.created_at`
- Each comment author's `User.username` and `User.display_name`

## Related Capabilities

- `View Post`
- `Add Comment`
- `Delete Post`

## Layout and Components

- Show the complete post above a `Comments` heading.
- Show comments oldest first.
- Show the comment form after the comments for signed-in users.
- Show `Sign in to comment.` for signed-out users.
- Show `Delete post` only to the post author.

## States

- Loading: Show placeholders for the post and comments.
- Empty comments: Show `No comments yet.` while keeping the comment form visible.
- Error: Show `This post could not be loaded.` with a `Try again` action.
- Not found: Show `Post not found.` with a link back to the feed.
- Loaded: Show the post and ordered comments.

## Comment Form

- Label: `Add a comment`
- Control: Multiline text area
- Maximum length: 300 characters
- Submit label: `Comment`
- Uses capability: `Add Comment`
- On success, clear the field, append the new comment, and announce `Comment added.`
- On failure, keep the entered text and show the error beside the form.

## Responsive Behavior

- Use one column at all viewport sizes.
- The content column fills small screens and has a readable maximum width on larger screens.
- Post and comment text wraps without horizontal scrolling.

## Accessibility

- Use semantic headings and article elements for posts and comments.
- Every form control has a visible label and associated error text.
- All actions are keyboard accessible and have visible focus.
- Loading and result messages are announced without unexpectedly moving focus.
- The delete confirmation traps focus while open and returns it to the triggering button when closed.
