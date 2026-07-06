# React + Firebase Blog

Learning-first blog project built with React and Firebase. The app already includes a public blog view and a simple admin area, and the longer-term plan is to grow it into a more complete blog with roles, richer content, SEO, and a future path toward Next.js and a stronger backend layer.

## Current Features

- Home page that loads posts from Firestore
- Single post page that loads one post by id
- Admin login with Firebase Auth
- Admin post creation with:
  - title
  - excerpt
  - publish date
  - cover image upload
  - rich text content
- Admin post list with delete action
- 404 page for unknown routes

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Dev server and build tool |
| React Router v7 | Client-side routing |
| Firebase Auth | Admin login / logout |
| Firebase Firestore | Post storage |
| Firebase Storage | Image uploads |
| Quill | Rich text editor |
| react-datepicker | Publish date picker |
| date-fns | Date utilities |

## Current Project Structure

```txt
src/
  firebase.js
  App.jsx
  main.jsx
  pages/
    HomePage.jsx
    PostPage.jsx
    AdminPage.jsx
    NotFoundPage.jsx
  components/
    SiteHeader.jsx
    admin/
      AdminSidebar.jsx
      AdminInfoPanel.jsx
      AddPostPanel.jsx
      MyPostsPanel.jsx
      RichTextEditor.jsx
```

## Current Architecture

The project is currently in a good learning stage:
- routes are simple
- Firebase integration is direct and easy to follow
- admin UI has already been split into smaller components

The main area ready for refactor is `src/pages/AdminPage.jsx`, because it still contains too much page-level logic:
- auth state
- post fetching
- create/delete handlers
- form state
- tab state

## Recommended Architecture Direction

For this project, the best React direction is not strict MVC. A better fit is a combination of:
- feature-based structure
- custom hooks
- service layer
- domain-oriented naming
- gradual clean architecture thinking

Useful mental model:
- components = how the UI looks
- hooks = how the UI behaves
- services = how data is fetched or saved
- features/domains = which business area the code belongs to

## Suggested Next Refactor

Refactor the admin area into:
- `useAdminAuth`
- `usePosts`
- `usePostForm` or `useCreatePost`
- `authService`
- `postService`

That would reduce page complexity and make the later move to roles, SEO, Next.js, and a different backend much easier.

## Suggested Future Structure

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
    auth/
      hooks/
      services/
  components/
    ui/
  utils/
```

## Longer-Term Direction

Planned or likely future steps:
- roles and permissions
- richer post model
- slugs and SEO-friendly URLs
- more content types
- Next.js migration for stronger SEO and server rendering
- backend abstraction so Firebase can later be replaced by GraphQL or another API/data layer

## Running Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

```bash
npm run deploy
```

This builds the app and deploys it to Firebase Hosting.
