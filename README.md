# Project Tracker

Personal project tracking monorepo built with Express, Prisma, PostgreSQL, React, Vite, and Tailwind.

## Structure

```text
project-tracker/
├── apps/
│   ├── api/        Express 5 + Prisma + PostgreSQL
│   └── web/        React + Vite + Tailwind
├── packages/
│   └── shared/     Zod schemas and constants
├── docs/
│   └── architecture.md
├── .github/workflows/ci.yml
└── package.json
```

## Setup

Node.js 20 or later is recommended.

```sh
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run db:deploy
npm run dev
```

- Set `DATABASE_URL` and `JWT_SECRET` in `apps/api/.env`.
- Set `VITE_API_BASE_URL` in `apps/web/.env`.
- The web app runs at `http://localhost:3000`; the API runs on port `8000` by default.
- Generate a JWT secret with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

Useful commands:

```sh
npm run dev:api
npm run dev:web
npm run build
npm test
npm run db:deploy
```

## Deployment

- Deploy `apps/web` to Vercel with the project root set to `apps/web`.
- Deploy `apps/api` to Render or Railway with the project root set to `apps/api`.
- Configure each deployment's environment variables from the corresponding `.env.example`.
- Run Prisma migrations in the API deployment through `npm run prisma:deploy`.
