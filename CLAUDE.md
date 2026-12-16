# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # Production build to dist/
npm run lint      # ESLint (flat config, eslint.config.js)
npm run preview   # Serve the built dist/
```

There is no test runner configured. `dist/` is gitignored build output, and ESLint ignores it too.

## Stack

React 19 + Vite 7 (JavaScript/JSX, no TypeScript), Tailwind CSS v4 via `@tailwindcss/vite` (theme tokens such as `primary-*` and the `dark` variant are defined in `src/index.css`, not in a tailwind config), react-router-dom 7, react-toastify, lucide-react and FontAwesome icons.

ESLint quirk: `no-unused-vars` ignores names starting with an uppercase letter or `_`.

## Architecture

**This is a frontend-only app with no real backend.** Every "service" simulates an API using `src/data/mockData.js` (generated static `jobs` and `companiesData`) plus `localStorage`, with a fake latency from `src/utils/delay.js`. Comments and fallbacks that mention a "backend" refer to a planned API; nothing calls `fetch`. To integrate a real API, replace the functions in `src/services/*` and keep their signatures.

### Provider stack (`src/App.jsx`)

Nesting order matters, because inner providers consume outer ones: `AuthProvider` > `JobsDataProvider` > `JobProvider` > `CompaniesProvider` > `ThemeProvider` > Router.

- Two similarly named folders exist: `src/context/` (Auth, Job, Theme) and `src/contexts/` (JobsData, Companies). Put new contexts with the related ones and watch the import paths.
- `AuthContext`: hard-coded `DUMMY_USERS` (employers, job seekers, admin; credentials are in the file) plus users registered through the UI, stored in `localStorage.registeredUsers`. The session lives in `jobPortalUser` and `authToken` (a fake token).
- `JobsDataContext`: the cached list of all jobs (5-minute cache, auto-refresh). It merges static mock jobs with employer-posted jobs.
- `JobContext`: per-user applied, saved, posted jobs and applications. It delegates to `services/savedJobService` and `services/jobApplicationService`, and persists employer data under per-user keys.

### Data model in localStorage

Per-user keys are suffixed with the user id (`jobApplications_<id>`, `userProfile_<id>`, `postedJobs_<id>`, `allApplications_<id>`, `savedJobs_<id>`). `globalPostedJobs` is the shared list of employer-posted jobs, and `fetchAllJobs`, `getMyApplications` and `JobContext` all read it. Posting, editing or deleting a job must update both the employer's `postedJobs_<id>` and `globalPostedJobs` (see `JobContext.jsx` and `pages/MyJobs.jsx`). Static mock jobs and companies are never persisted.

### Roles and routing

Routes are declared in `App.jsx` under a shared `Layout` (Navbar, Footer). Access is controlled by `ProtectedRoute allowedRoles={[...]}` with roles `ROLE_JOB_SEEKER`, `ROLE_EMPLOYER` and `ROLE_ADMIN`. A wrong role redirects to `/`, and an unauthenticated user redirects to `/login`. A new protected page needs both a route entry and its role check in `App.jsx`.

Pages are in `src/pages/` (admin pages in `src/pages/admin/`). Shared UI is in `src/components/`.
