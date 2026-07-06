# Project Progress

## Goal
Learning-first blog project built step by step with React and Firebase.

Longer-term direction:
- become a real usable blog, not only a demo
- support admin roles and richer content management
- possibly add more content types beyond basic posts
- prepare the codebase for SEO needs and a future move to Next.js
- keep the app flexible enough to replace Firebase later with a stronger backend layer, likely GraphQL plus a database

## Working Style
- build in small understandable steps
- keep architecture easy to learn, not over-engineered
- refactor when the project teaches a useful lesson
- prefer patterns that scale into the next stage of the app

## Current Status
Implemented and working in the current codebase:
- Vite React app is set up
- routing is in place with `HomePage`, `PostPage`, `AdminPage`, and `NotFoundPage`
- Firebase is connected with Auth, Firestore, and Storage in `src/firebase.js`
- home page loads posts from Firestore
- single post page loads one post by id
- admin page supports email/password login with Firebase Auth
- admin page allows creating a post with title, excerpt, date, image upload, and rich text content
- admin page lists existing posts and supports deleting them
- admin UI is already split into smaller presentation components:
  - `AdminSidebar`
  - `AdminInfoPanel`
  - `AddPostPanel`
  - `MyPostsPanel`
  - `RichTextEditor`

## Current Architecture Assessment
Good progress:
- view layer is already partially componentized
- routing is simple and readable
- Firebase integration is straightforward for learning

Main architectural limitation right now:
- `AdminPage.jsx` still carries too many responsibilities:
  - auth state
  - post fetching
  - create/delete handlers
  - form state
  - tab state
- Firebase access is still called directly from page components
- project structure is still mostly page/component based, not feature based

## Recommended Architecture Direction
For this project, the best practical React direction is:
- feature-based structure
- custom hooks for stateful logic
- service layer for Firebase or future API access
- domain-oriented naming such as `posts`, `auth`, `admin`
- gradual clean-architecture thinking, but without heavy enterprise ceremony

This means:
- components = how things look
- hooks = how things behave
- services = how data is read/written
- features/domains = which business area the code belongs to

## Roadmap
### Stage 1: Improve current React structure
Focus:
- keep using React + Firebase
- reduce page complexity
- make code easier to extend

Recommended refactors:
- extract `useAdminAuth`
- extract `usePosts`
- extract `usePostForm` or `useCreatePost`
- create `authService` and `postService`
- start grouping code by feature instead of only by file type

Suggested structure:
```txt
src/
  features/
    admin/
      components/
      hooks/
      services/
      pages/
    posts/
      components/
      hooks/
      services/
  components/
    ui/
  firebase/
  utils/
```

### Stage 2: Prepare for real blog features
Focus:
- roles and permissions
- richer content model
- cleaner state management

Likely additions:
- user roles such as `admin`, `editor`, maybe `author`
- route guards / permission checks
- post status such as `draft`, `published`
- slugs for SEO-friendly URLs
- categories, tags, featured images, author data
- separation between server state and client state
- possibly `TanStack Query` when data-fetching grows

### Stage 3: Prepare for Next.js migration
Focus:
- SEO
- server rendering
- cleaner backend boundary

What to preserve from now on:
- avoid coupling UI directly to Firebase calls everywhere
- keep domain logic outside page JSX
- keep services replaceable
- keep content models explicit

Why:
- if the app moves to Next.js, the UI can stay conceptually similar
- if Firebase is replaced later by GraphQL or another backend, the service layer can change with less UI rewrite

## Best Practices To Follow
- keep components small and mostly presentational
- move async logic into hooks or services
- avoid large page components with many `useState` and `useEffect`
- avoid prop drilling when a custom hook or local reducer would be clearer
- use `useReducer` when forms or state transitions get more complex
- group code by feature/domain when the app starts growing
- avoid introducing a heavy architecture too early

## Next Suggested Refactor
Best next learning step:
- refactor `AdminPage.jsx` into a feature-oriented setup with:
  - `useAdminAuth`
  - `usePosts`
  - `usePostForm`
  - `postService`

This would teach:
- custom hooks
- separation of concerns
- service layer
- scalable React structure

## Notes
- current setup is still good for learning because the code is visible and not hidden behind too many abstractions
- the next refactor should improve structure without making the project harder to understand
