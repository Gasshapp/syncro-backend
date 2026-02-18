# Syncro — Backend

Consent-based availability engine. You own your time — others only see what you explicitly permit.

## Part of Gasshapp

Syncro is built on top of [`@gasshapp-core/db`](https://github.com/Gasshapp/gasshapp-core), the shared core schema providing users, groups, tags, and contacts. This backend extends it with Syncro-specific tables (events, permissions, visibility overrides, etc.).
```
Gasshapp/
├── core/       → @gasshapp-core/db (shared foundation)
├── Syncro/
│   ├── backend/  ← you are here
│   └── frontend/
└── (future apps)
```

## Prerequisites

- Node.js >= 22.0.0
- PostgreSQL 17+
- Redis 7+
- A [Clerk](https://clerk.com) account

## Getting Started

### 1. Clone and install

```bash
git clone <repository-url>
cd syncro-backend
npm install
```

This pulls `@gasshapp-core/db` from GitHub automatically.

### 2. (Optional) Local core development with yalc

If you're also working on the core package locally, link it instead of using the GitHub version:

```bash
# Install yalc globally (once)
npm install -g yalc

# In the core/ repo
cd ../../../core
npm run build && yalc publish

# Back in this repo
cd -
yalc link @gasshapp-core/db
```

Now changes to core can be pushed with `cd core && yalc push` — no git commit needed.

> `yalc link` does NOT modify `package.json`. The git URL stays clean for other contributors. Only `node_modules/` is affected locally.

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your database, Redis, and Clerk credentials.

### 4. Run database migrations

```bash
npm run db:migrate
```

### 5. Start the dev server

```bash
npm run dev
```

The API will be available at `http://localhost:3000/v1/health`.

## Project Structure

```
src/
├── api/
│   ├── routes/          # Fastify route handlers
│   ├── middleware/       # Request hooks (auth, envelope, active-tag)
│   └── plugins/         # Fastify plugins (cors, helmet, rate-limit, db)
├── core/
│   ├── availability/    # Availability engine pipeline
│   ├── privacy/         # Fuzzy timing, trust resolution
│   ├── scheduling/      # Request logic
│   └── presence/        # Presence manager, broadcaster
├── db/
│   ├── schema/
│   │   ├── syncro/      # Syncro-specific tables (events, permissions, etc.)
│   │   ├── relations.ts # All Drizzle relations (core + syncro)
│   │   └── index.ts     # Barrel export (re-exports core + syncro)
│   └── migrations/      # Generated SQL migrations
├── services/
│   ├── auth/            # User provisioning
│   ├── billing/         # Entitlement checks, Clerk Billing
│   ├── notifications/   # Push/email notifications
│   └── realtime/        # Socket.io server, Redis, handlers
├── config/              # Environment validation, constants
├── types/               # Shared TypeScript interfaces
├── utils/               # Logger, cache, sanitize
└── index.ts             # Server entrypoint
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled production build |
| `npm run db:generate` | Generate migrations from schema changes |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio (visual DB browser) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Type-check without emitting files |

## API Overview

All authenticated endpoints require a Clerk session token in `Authorization: Bearer <token>`.

| Resource | Endpoints |
|----------|----------|
| Users | `GET/PATCH/DELETE /v1/users/me` |
| Tags | `GET/POST /v1/tags`, `PATCH/DELETE /v1/tags/:id` |
| Events | `GET/POST /v1/events`, `GET/PATCH/DELETE /v1/events/:id` |
| Availability | `GET /v1/availability/:userId` |
| Contacts | `GET/POST /v1/contacts`, `DELETE /v1/contacts/:id` |
| Groups | `GET/POST /v1/groups`, `PATCH/DELETE /v1/groups/:id` |
| Invites | `GET/POST /v1/invites`, `DELETE /v1/invites/:id` |
| Guest (public) | `GET /v1/invite/:token`, `POST /v1/invite/:token/rsvp` |
| Active Hours | `GET/POST /v1/active-hours`, `PATCH/DELETE /v1/active-hours/:id` |

## Branch Strategy

```
feature/* ──→ dev ──→ staging ──→ main
                        │
                        └── CI runs automated tests
```

| Branch | Purpose | Merges to |
|--------|---------|-----------|
| `feature/*` | Isolated work on a single feature (e.g. `feature/trust-engine`) | `dev` via PR |
| `dev` | Integration branch — all features come together here | `staging` via PR |
| `staging` | Test gate — CI runs the full test suite, manual QA happens here | `main` via PR |
| `main` | Production-ready code, stable at all times | deployed |

### Feature branches

Each significant feature should be developed on its own branch off `dev`:

```bash
git checkout dev
git checkout -b feature/visibility-resolver
# ... work, commit ...
# When done, PR into dev
```

This keeps `dev` clean — features that aren't ready don't block other work. Use a clear naming convention:
- `feature/trust-engine` — new functionality
- `fix/fuzzy-timing-offset` — bug fix
- `refactor/event-queries` — cleanup

### Release workflow

1. **Develop** on `feature/*` branches, merge into `dev` via PR
2. **When a release is ready** (all planned features merged into `dev`): PR from `dev` → `staging`
3. **CI runs all tests** on `staging`. If something fails, fix it on `dev` and re-merge into `staging`
4. **Once staging is green** and QA passes: PR from `staging` → `main` — production release
5. Never develop directly on `staging` or `main` — always fix on `dev` first

## Documentation

| Document | Description |
|----------|-------------|
| [`docs/SPECIFICATIONS.md`](docs/SPECIFICATIONS.md) | Full technical spec |
| [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) | Build plan |
| [`docs/TASKS.md`](docs/TASKS.md) | Task tracker |
| [`docs/schema.dbml`](docs/schema.dbml) | Database diagram (paste at dbdiagram.io) |
| [`docs/TESTING_PLAN.md`](docs/TESTING_PLAN.md) | Automated testing strategy & implementation plan |
