# Personal Project Tracker API

Node.js, Express 5, PostgreSQL, Prisma, JWT, bcrypt, Zod (JavaScript, ES Modules).

## Setup and run
Needs Node.js 18.18+ and a running PostgreSQL.

    npm install
    cp .env.example .env        # set DATABASE_URL and JWT_SECRET
    npm run prisma:deploy       # applies Prisma migrations
    npm run prisma:generate
    npm run dev                 # or: npm start

Generate a secret with:

    node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

With the server running, `npm test` exercises every endpoint. Use a development
database: it leaves two test users behind.

API documentation: import `docs/postman_collection.json` into Postman. Run
Register (or Login) first; the token and new IDs are saved automatically.

## Structure
    prisma/          schema and migrations
    src/config       environment and Prisma client
    src/middlewares  auth, validation, errors
    src/utils        responses, pagination, progress, history, ownership
    src/modules      routes, controller, service, validation per module
    tests/           end-to-end API test

## Responses
    { "success": true, "message": "...", "data": {} }
    { "success": false, "message": "...", "errors": [ { "field": "body.name", "message": "..." } ] }
Paginated responses add `pagination: { total, page, limit, totalPages }`.

## Rules
- All routes except register and login need `Authorization: Bearer <token>`.
- Records owned by another user return 404, so their existence is not revealed.
- PUT accepts any subset of fields. Send `null` to clear an optional one.
- Progress and statistics are computed on each request and never stored.
- `completedAt` is set and cleared by the server. Project status is never changed automatically.
- Reorder body: `{ "ids": [...] }`, listing every sibling exactly once.
- Project list: `page, limit, search, status, sortBy (createdAt|targetDate), order (asc|desc)`.
- History: `page, limit, projectId, moduleId, action, from, to` (from/to are ISO date-times). Dashboard recent lists: `limit`.
- "Active" means IN_PROGRESS. Pending modules are those not COMPLETED; pending features have status PENDING.
- Deleting a project removes all its data. Deleting a module or feature keeps its history
  under the project, with the deleted ID set to null.

## Endpoints
    POST   /api/auth/register            { name, email, password }
    POST   /api/auth/login               { email, password }
    GET    /api/auth/me

    POST GET           /api/projects
    GET PUT DELETE     /api/projects/:id
    PATCH              /api/projects/:id/status
    POST GET           /api/projects/:projectId/modules
    PATCH              /api/projects/:projectId/modules/reorder
    GET PUT DELETE     /api/modules/:id
    PATCH              /api/modules/:id/status
    POST GET           /api/modules/:moduleId/features
    PATCH              /api/modules/:moduleId/features/reorder
    GET PUT DELETE     /api/features/:id
    PATCH              /api/features/:id/status
    POST GET           /api/modules/:moduleId/notes
    GET PUT DELETE     /api/notes/:id
    GET                /api/history
    GET                /api/projects/:projectId/history
    GET                /api/modules/:moduleId/history
    GET                /api/dashboard/overview
    GET                /api/dashboard/recent-projects
    GET                /api/dashboard/recent-activities
