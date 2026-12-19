# Architecture

Project Tracker is an npm-workspaces monorepo.

- `apps/api`: Express 5 REST API, Prisma, and PostgreSQL.
- `apps/web`: React and Vite single-page application.
- `packages/shared`: Zod validation schemas, shared constants, and reusable validation helpers.

The API and web app remain separate deployables. Shared JavaScript is ESM and is consumed through the `@project-tracker/shared` workspace package.
