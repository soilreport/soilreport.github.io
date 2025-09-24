Plant Dashboard (Vite + React)
================================

A fully functional scaffold featuring:
- React + Vite
- Tailwind CSS
- React Router
- React Query
- Zustand (persisted auth + plant selection)
- Headless UI (dropdown)
- Recharts (charts)
- MSW mock API

Step 1: Dependencies + setup
----------------------------

1. Ensure Node 18+ is installed.
2. Install dependencies:
```
npm install
```
3. Start dev server:
```
npm run dev
```

Step 2: Folder structure
------------------------

```
src/
  components/
    Charts.jsx
    PlantSelector.jsx
  hooks/
    useAuth.js
    usePlants.js
  mocks/
    browser.js
    handlers.js
  pages/
    DashboardPage.jsx
    LoginPage.jsx
  services/
    apiClient.js
    authService.js
    plantService.js
  store/
    authStore.js
    plantStore.js
  App.jsx
  index.css
  main.jsx
```

Step 3: Full code
-----------------

All files are included in the repository. Key files:
- `src/pages/LoginPage.jsx`: mocked login storing JWT in localStorage via Zustand.
- `src/pages/DashboardPage.jsx`: shows charts using Recharts based on selected plant.
- `src/components/PlantSelector.jsx`: Headless UI dropdown to choose plant.
- `src/hooks/usePlants.js`: React Query hooks to fetch plants and data.
- `src/mocks/*`: MSW mock API for `/api/auth/login`, `/api/plants`, `/api/plants/:id/data`.

Step 4: App wiring
-------------------

- Providers are set up in `src/main.jsx` (React Query + Router).
- Routes are defined in `src/App.jsx` with a protected dashboard route.
- MSW starts automatically in development from `src/App.jsx`.

Step 5: Mock backend API (optional)
-----------------------------------

- Handlers are in `src/mocks/handlers.js`.
- Modify or extend as needed (e.g., add email verification endpoints later).

Tailwind in Vite
----------------

- Configured via `tailwind.config.js` and `postcss.config.js`.
- Global styles in `src/index.css`.

Notes
-----

- Demo credentials: any email, password must be `password`.
- Change initial selected plant in `src/store/plantStore.js`.
- For production, replace MSW with a real backend and secure auth.


