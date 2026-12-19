# Project Tracker – Frontend

React 18, Vite, Tailwind CSS, shadcn/ui, React Router, Axios, Recoil, React Hook Form, Zod, Recharts.

## Setup
Needs Node.js 18+ and the API app running.

    npm install
    cp .env.example .env     # VITE_API_BASE_URL=http://localhost:8000/api
    npm run dev              # http://localhost:3000

The API's `CORS_ORIGIN` must include the web app's address.

## Deployment
`npm run build` writes `dist/`. Set `VITE_API_BASE_URL` before building.
Single-page-app fallbacks for Netlify (`public/_redirects`) and Vercel (`vercel.json`) are included.

## Structure
    src/components   ui (shadcn), common, layout and feature components
    src/pages        route pages
    src/services     one API service per resource
    src/hooks        data loading, actions, debounce
    src/store        Recoil atoms
    src/validations  Zod schemas
    src/routes       routes and auth guards

## Notes
- Progress values come from the API; nothing is calculated or typed in here.
- The token is kept in localStorage. A 401 logs you out.
- Recoil is no longer maintained and does not support React 19, so React is pinned to 18.
- Header search looks up project names.
- There is no notification icon because notifications are not implemented.
