# SyncroCal — Automated Testing Plan

This document outlines the testing strategy for the Syncro backend. Tests run automatically on the `staging` branch via GitHub Actions CI.

---

## Branch Workflow

```
feature/* ──PR──→ dev ──PR──→ staging ──PR──→ main
                                 │
                                 └── CI runs: lint + typecheck + unit + integration + e2e
```

- **feature/\***: Each significant feature is developed on its own branch off `dev` (e.g. `feature/trust-engine`, `fix/fuzzy-timing`). Merged into `dev` via PR when complete.
- **dev**: Integration branch where all features come together. No automated tests — developers iterate freely.
- **staging**: Only receives merges from `dev` when a release is being prepared. CI runs the full test suite. If tests fail, fix on `dev` and re-merge — never fix directly on `staging`.
- **main**: Only receives code from `staging` that passed all tests. Production deploys from here.

---

## Test Layers

### 1. Static Analysis (fastest — runs first)

| Check | Tool | Command |
|-------|------|---------|
| Type checking | TypeScript | `npm run typecheck` |
| Linting | ESLint | `npm run lint` |
| Formatting | Prettier | `npx prettier --check "src/**/*.ts"` |

**Fails fast** — if types or lint fail, skip all other tests.

### 2. Unit Tests

**Tool:** Vitest (fast, ESM-native, compatible with our TypeScript setup)

**What to test:**
- Pure functions (no DB, no network)
- Trust resolution logic (given a trust level, what fields are visible?)
- Visibility resolver (given permissions + overrides, what does a viewer see?)
- Fuzzy timing calculation (deterministic jitter from seed)
- Active hours checker (is a time within active windows?)
- Notification importance filtering
- Input validation schemas (Zod)

**Directory:** `src/__tests__/unit/`

**Naming:** `*.test.ts`

**Coverage target:** 80%+ for core logic (`src/core/`)

### 3. Integration Tests

**Tool:** Vitest + Testcontainers (spins up real PostgreSQL + Redis in Docker)

**What to test:**
- Database operations (CRUD on all 17 tables)
- Schema constraints (unique indexes, foreign keys, NOT NULL)
- Drizzle relations (joins, nested queries)
- API route handlers (Fastify `inject()` — no real HTTP, but full middleware pipeline)
- Auth middleware (mocked Clerk tokens)
- Contact permission queries (given permissions in DB, verify correct filtering)
- Event participant queries with visibility modes
- Visibility override resolution with DB lookups
- Notification creation and querying

**Directory:** `src/__tests__/integration/`

**Setup:** Each test file gets a fresh database (transaction rollback or truncate between tests).

### 4. End-to-End Tests (slowest — runs last)

**Tool:** Vitest + Supertest (real HTTP requests against running server)

**What to test:**
- Full user journeys:
  1. Create user → create tags → create event → invite participant → check visibility
  2. Create group → add members → create group event → verify bubbling
  3. Guest invite flow → shadow user creation → RSVP → verify notification
  4. Contact permissions → set trust level → verify masked availability
  5. Visibility override → grant full access to specific event → verify detail_level
- WebSocket events (Socket.io client connects, verifies events fire)
- Error responses (401, 403, 404, 422 for various invalid states)

**Directory:** `src/__tests__/e2e/`

**Setup:** Full server + real PostgreSQL + Redis via Docker Compose.

---

## CI Pipeline (GitHub Actions)

### File: `.github/workflows/test.yml`

Triggers on:
- Push to `staging`
- PR targeting `staging`

```
Jobs:
  1. static-analysis (2min)
     ├── typecheck
     ├── lint
     └── format check

  2. unit-tests (3min, needs: static-analysis)
     ├── vitest run --project unit
     └── coverage report

  3. integration-tests (5min, needs: static-analysis)
     ├── start PostgreSQL + Redis (services)
     ├── run migrations
     └── vitest run --project integration

  4. e2e-tests (8min, needs: integration-tests)
     ├── start full server
     └── vitest run --project e2e
```

### Branch Protection Rules (GitHub)

Set on `main`:
- Require PR review (1 approval)
- Require status checks to pass: `static-analysis`, `unit-tests`, `integration-tests`, `e2e-tests`
- No direct pushes

Set on `staging`:
- Require status checks to pass: `static-analysis`
- Allow direct pushes from `dev` PRs

---

## Implementation Steps

### Phase 1: Setup (do first)
- [ ] Install Vitest: `npm install -D vitest @vitest/coverage-v8`
- [ ] Install Testcontainers: `npm install -D testcontainers @testcontainers/postgresql`
- [ ] Install Supertest: `npm install -D supertest @types/supertest`
- [ ] Create `vitest.config.ts` with 3 projects (unit, integration, e2e)
- [ ] Add test scripts to `package.json`:
  - `"test": "vitest run"`
  - `"test:unit": "vitest run --project unit"`
  - `"test:integration": "vitest run --project integration"`
  - `"test:e2e": "vitest run --project e2e"`
  - `"test:watch": "vitest watch"`
  - `"test:coverage": "vitest run --coverage"`
- [ ] Create `src/__tests__/setup/` with shared helpers (DB setup, mock auth, factories)

### Phase 2: Unit Tests
- [ ] Trust resolution tests (`src/core/privacy/`)
- [ ] Visibility resolver tests
- [ ] Fuzzy timing tests
- [ ] Active hours checker tests
- [ ] Zod schema validation tests

### Phase 3: Integration Tests
- [ ] DB connection + migration test (canary)
- [ ] Core table CRUD tests (users, groups, tags, contacts)
- [ ] Syncro table CRUD tests (events, participants, permissions, overrides)
- [ ] Contact permission query tests
- [ ] Event visibility with group hierarchy tests
- [ ] Notification creation tests

### Phase 4: E2E Tests
- [ ] Auth flow (Clerk mock → user provisioning)
- [ ] Full event lifecycle (create → invite → RSVP → notify)
- [ ] Group hierarchy visibility (bubbling + sovereignty)
- [ ] Guest invite flow (shadow user → token → RSVP)
- [ ] WebSocket notification delivery

### Phase 5: CI Pipeline
- [ ] Create `.github/workflows/test.yml`
- [ ] Configure GitHub branch protection rules
- [ ] Add status badges to README

---

## Test Helpers & Factories

Create factory functions for test data:

```typescript
// src/__tests__/setup/factories.ts
createTestUser(overrides?)     → inserts core_users + syncro_user_settings
createTestGroup(creatorId)     → inserts core_groups + syncro_group_settings
createTestEvent(creatorId)     → inserts syncro_events
createTestContact(userId, contactId) → inserts core_contacts
setTrustLevel(userId, contactId, level) → inserts syncro_contact_permissions
```

## Coverage Reporting

- Vitest v8 coverage provider
- Minimum thresholds:
  - `src/core/`: 80% branches, 80% lines
  - `src/api/routes/`: 70% lines
  - Overall: 60% lines
- Coverage report uploaded as CI artifact
