# Behavior Spec

This file defines what the application can do, every source that can initiate each capability, the requirements for success, and the externally observable effects. It is the source of truth for business capabilities and rules.

```yaml
- capability: View Feed

  sources:
    - type: user_action
      actor: Visitor

    - type: api_request

  requires:
    - The cursor is absent or valid
    - The requested limit is absent or an integer from 1 to 50

  effects:
    - Returns posts ordered from newest to oldest
    - Returns at most 20 posts when the requested limit is absent, otherwise at most the requested limit
    - Returns an opaque next cursor when another page exists

- capability: View Post

  sources:
    - type: user_action
      actor: Visitor

    - type: api_request

  requires:
    - The post exists

  effects:
    - Returns the post and its author
    - Returns the post's comments ordered from oldest to newest

- capability: Create Post

  sources:
    - type: user_action
      actor: User

    - type: api_request
      actor: User

  requires:
    - The actor is authenticated
    - The author exists
    - The trimmed body contains 1 to 500 characters

  effects:
    - Creates a post authored by the actor
    - Returns the created post
    - New feed reads include the post

- capability: Add Comment

  sources:
    - type: user_action
      actor: User

    - type: api_request
      actor: User

  requires:
    - The actor is authenticated
    - The author exists
    - The target post exists
    - The trimmed body contains 1 to 300 characters

  effects:
    - Creates a comment on the target post authored by the actor
    - Returns the created comment
    - New post reads include the comment
    - New feed reads include the updated comment count

- capability: Delete Post

  sources:
    - type: user_action
      actor: User

    - type: api_request
      actor: User

  requires:
    - The actor is authenticated
    - The post exists
    - The actor authored the post

  effects:
    - Deletes the post and all its comments
    - New post and feed reads do not include the deleted post
```
