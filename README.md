# React + Firebase Blog

A small learning project — a simple blog built with React and Firebase. The goal is to practice working with Firebase services (Auth, Firestore, Storage) inside a real React app, step by step.

## What it does

- **Home page** — loads and displays posts from Firestore
- **Post page** — shows the full content of a single post
- **Admin panel** — protected by Firebase Auth (email/password login)
  - Add new posts with a title, excerpt, date, cover image, and rich text content
  - View and delete existing posts
- **404 page** — handles unknown routes

## Tech stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Dev server and build tool |
| React Router v7 | Client-side routing |
| Firebase Auth | Admin login / logout |
| Firebase Firestore | Storing posts |
| Firebase Storage | Uploading cover images |
| Firebase Hosting | Deployment |
| Quill | Rich text editor for post content |
| react-datepicker | Date picker for publish date |
| date-fns | Date formatting |

## Project structure

```
src/
  firebase.js          # Firebase app init (Auth, Firestore, Storage)
  App.jsx              # Routes
  pages/
    HomePage.jsx       # Post listing
    PostPage.jsx       # Single post view
    AdminPage.jsx      # Admin panel with login + tabs
    NotFoundPage.jsx   # 404
  components/
    SiteHeader.jsx
    admin/
      AdminSidebar.jsx
      AdminInfoPanel.jsx   # Login / logout form
      AddPostPanel.jsx     # New post form
      MyPostsPanel.jsx     # Post list with delete
      RichTextEditor.jsx   # Quill wrapper
```

## Running locally

```bash
npm install
npm run dev
```

## Deploying

```bash
npm run deploy
```

Builds the app and deploys to Firebase Hosting.
