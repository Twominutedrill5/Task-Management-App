# Taskboard — TypeScript Task Management Application

A task management web app built with **React + TypeScript**, using the **Context API** for
global state, custom typed hooks for forms and filtering, and **Auth0** for authentication and
authorization.

## Features

- **Dashboard** — list of the signed-in user's tasks with search, status, and priority filters,
  plus at-a-glance counts (to do / in progress / done).
- **Task details page** — full view of a single task (`/tasks/:id`) with edit and delete actions.
- **Create / edit forms** (`/tasks/new`, `/tasks/:id/edit`) — a shared `TaskForm` component with
  client-side validation and inline error messages.
- **Authentication** — Auth0 Universal Login handles sign-up and sign-in; routes are protected
  with a `<ProtectedRoute>` wrapper that redirects unauthenticated visitors to log in.
- **Global state** — a `TaskContext` (Context API + `useReducer`) holds the task list, persisted
  to `localStorage` so data survives page reloads. This stands in for a real backend/API; the
  data layer is isolated in one file (`src/context/TaskContext.tsx`) so it can be swapped for a
  REST or GraphQL API without touching any component.
- **Strict TypeScript throughout** — shared `Task`, `TaskFormValues`, and `AppUser` types are
  defined once in `src/types/` and reused across context, hooks, forms, and components.

## Tech stack

| Concern              | Choice                                  |
|-----------------------|------------------------------------------|
| Language              | TypeScript (strict mode)                 |
| UI framework          | React 18                                 |
| Build tool            | Vite                                     |
| Routing               | react-router-dom v6                      |
| Auth                  | @auth0/auth0-react                       |
| State management      | React Context API + `useReducer`         |
| Persistence            | `localStorage` (swappable for a real API)|

## Project structure

```
src/
  types/            Shared TypeScript types (Task, TaskFormValues, AppUser)
  context/          TaskContext — global task state via Context API
  hooks/            useForm (generic typed form hook), useTasks (filtering/derived state)
  components/
    layout/         Navbar, ProtectedRoute
    tasks/          TaskDashboard, TaskList, TaskItem, TaskDetails, TaskForm
  pages/            Route-level components that wire hooks/context to the UI
  utils/            validateTaskForm — pure, unit-testable validation logic
  styles/           index.css
```

## Getting started

### 1. Prerequisites

- Node.js 18+
- A free [Auth0](https://auth0.com/) account

### 2. Set up an Auth0 application

1. In the Auth0 Dashboard, create a new **Single Page Application**.
2. Under **Settings**, set:
   - **Allowed Callback URLs**: `http://localhost:5173`
   - **Allowed Logout URLs**: `http://localhost:5173`
   - **Allowed Web Origins**: `http://localhost:5173`
3. Copy the **Domain** and **Client ID** from that page.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

```
VITE_AUTH0_DOMAIN=your-tenant.us.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

### 4. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. You'll be redirected to Auth0's Universal Login, where you can
sign up for a new account or log in.

### 5. Build for production

```bash
npm run build
npm run preview
```

## Implementation notes

- **Why Context API instead of Redux/Zustand:** the task list is the only piece of truly global
  state in the app, and `useReducer` + `Context` keeps the data flow explicit (actions:
  `ADD` / `UPDATE` / `DELETE` / `LOAD`) without pulling in an extra dependency — a good fit for a
  learning project focused on TypeScript fundamentals.
- **Why a shared `TaskForm`:** create and edit are the same form with different initial values
  and submit handlers, so one component (`components/tasks/TaskForm.tsx`) serves both
  `CreateTaskPage` and `EditTaskPage`. Validation (`utils/validation.ts`) is a pure function,
  independent of React, so it's straightforward to unit test.
- **Why tasks are scoped per user:** every `Task` stores an `ownerId` set to the Auth0 `sub`
  claim of whoever created it, and `useTasks` filters by that id — this is the authorization
  piece: signed-in users only ever see and act on their own tasks.
- **Auth0 typing:** `@auth0/auth0-react`'s `user` object is loosely typed (its shape depends on
  tenant/rule configuration), so `src/types/auth.ts` narrows it into an `AppUser` type with a
  `toAppUser()` guard, rather than trusting `any` throughout the app.

## Possible next steps

- Replace the `localStorage` persistence in `TaskContext` with calls to a real backend API
  (the reducer's action shape already maps cleanly onto typical REST endpoints).
- Add optimistic UI updates and toast notifications for create/update/delete.
- Add unit tests for `validateTaskForm` and the `TaskContext` reducer.
