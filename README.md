# Find a job in IT

A small single-page application (SPA) for discovering IT vacancies. The UI is built with React, Vite, and TypeScript, giving users a fast search experience along with client-side filtering and a lightweight favourites system that persists in `localStorage`.

## Table of contents
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [State, data & routing](#state-data--routing)
- [Getting started](#-getting-started)
- [Available scripts](#available-scripts)
- [Customization ideas](#customization-ideas)

## Features
- **Search by title** – query the job catalogue using a case-insensitive search bar.
- **Filter by job type** – narrow vacancies by categories such as Frontend, Backend, Fullstack, etc.
- **Favourites list** – add or remove jobs from a saved list; favourites are persisted in the browser via `localStorage` so they survive refreshes.
- **Dedicated pages** – a Home page that combines the search UI with the results grid, and a Favourites page that shows only the saved roles.
- **Typed UI components** – shared inputs, buttons, and tags are implemented with strict TypeScript typings and SCSS modules to ensure a consistent look and feel.

## Tech stack
- [React 19](https://react.dev/) with functional components and hooks
- [Vite 7](https://vitejs.dev/) for development tooling and bundling
- [TypeScript 5](https://www.typescriptlang.org/)
- [React Router 7](https://reactrouter.com/) for client-side navigation
- SCSS Modules for component-scoped styles
- Context API + `localStorage` for managing favourites

## Project structure
```
find-a-job-in-it/
├── public/                # Static assets served as-is
├── src/
│   ├── components/        # Layout and shared UI pieces
│   ├── context/           # Favorites context provider
│   ├── data/jobs.json     # Mocked job listings used by the app
│   ├── hooks/             # Reusable hooks (search/filter logic lives here)
│   ├── pages/             # Home and Favourites screens
│   ├── router/            # Application routes
│   ├── styles/            # Global styles and variables
│   └── types/             # Shared TypeScript interfaces
└── vite.config.ts         # Vite configuration
```
> **Note:** The React application lives inside the `find-a-job-in-it/` directory in this repository. Run all commands from there unless stated otherwise.

## State, data & routing
- `src/data/jobs.json` acts as a mock API. The `useJobs` hook (`src/hooks/useJobs.ts`) loads this data, performs the search and type-filter logic, and exposes a loading state to the UI.
- The favourites workflow is centralized in `src/context/FavouritesContext.tsx`. It exposes helpers to check whether a job is saved and to toggle it. Internally it keeps the list synchronized with `localStorage` under the `favorite_jobs` key.
- Routes are declared in `src/router/AppRouter.tsx` using React Router. A top-level `LayoutOfPage` component wraps both the Home (`/`) and Favourites (`/favorites`) routes so shared UI (navigation, header, etc.) can live in one place.

## 🚀 Getting started
### 1. Prerequisites
- Node.js **18+** (Node 20 LTS recommended)
- npm **10+** (ships with Node 20)

### 2. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>/find-a-job-in-it
```

### 3. Install dependencies
```bash
npm install
```

### 4. Run the development server
```bash
npm run dev
```
This starts Vite on [http://localhost:5173](http://localhost:5173). The server supports hot-module replacement, so edits in `src/` appear instantly in the browser.

## Available scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite in development mode with hot reloads. |
| `npm run build` | Type-check the project and create a production build under `dist/`. |
| `npm run preview` | Serve the build output locally for a final smoke test. |
| `npm run lint` | Run ESLint over the entire codebase (TypeScript + React rules). |

## Customization ideas
- Replace the static data in `src/data/jobs.json` with an API call (REST or GraphQL) inside `useJobs`.
- Expand the filter set (location, seniority, salary range) by augmenting the hook and UI components.
- Persist favourites to a backend service or profile store to make them available across devices.
- Add tests with Vitest or React Testing Library for the hook and favourites context.

Happy hacking!
