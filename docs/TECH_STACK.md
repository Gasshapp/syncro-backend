# Syncro — Tech Stack

## 1. Core Infrastructure ("The Bones")

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Hosting** | OVHcloud Public Cloud | All infrastructure |
| **Orchestration** | OVH Managed Kubernetes (MKS) | Auto-scaling, container orchestration |
| **Runtime** | Node.js 22+ (TypeScript) | LTS with native AsyncLocalStorage for Identity Layer tracking |
| **API Framework** | Fastify | Fastest Node.js framework, built-in schema validation |
| **Schema Validation** | TypeBox + Zod | Ensures "Masked" data never leaks through strict schemas |
| **Containerization** | Docker | Fastify API deployed as Docker containers on MKS |

---

## 2. The Distributed Brain ("The Database")

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Database Engine** | PostgreSQL 17+ with Citus Extension | Distributed database for consent-based queries |
| **Sharding Strategy** | Shard by `user_id` | All user data co-located on one shard for fast privacy calculations |
| **ORM** | Drizzle ORM | SQL-like, lightweight, 100% type-safe, easy `user_id` inclusion per query |
| **Migrations** | Drizzle Kit | Generates standard SQL migration files for the Citus cluster |

---

## 3. Real-Time & Chat ("The Pulse")

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **WebSockets** | Socket.io | Real-time bidirectional communication |
| **Sync Layer** | Managed Redis (OVHcloud) | Pub/Sub for cross-server event sync |
| **Presence** | Redis Hashes | Siloed Presence storage (e.g., `user_123:status:family = "online"`) |

---

## 4. Identity & Revenue ("The Gates")

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Authentication** | Clerk | MFA, session management, social logins |
| **Fastify Integration** | @clerk/fastify | Native Clerk middleware for Fastify |
| **Billing** | Clerk Billing (Stripe-backed) | Subscription management, feature entitlements |

---

## 5. OVHcloud Implementation Map

| Service Type | OVH Product | Role |
|-------------|------------|------|
| **Compute** | Managed Kubernetes (MKS) | Runs Fastify Backend and Next.js Frontend |
| **Database** | Public Cloud Instances (vRack) | Hosts Citus Coordinator and Workers |
| **Networking** | OVH Load Balancer | Entry point for all Web and WebSocket traffic |
| **Security** | vRack (Private Network) | Keeps Database and Redis traffic private |
| **Storage** | High Performance S3 | Encrypted logs and user profile assets |

---

## 6. Dev Dependencies Summary

### Production
- `fastify` — HTTP framework
- `@fastify/websocket` — WebSocket support
- `@fastify/cors` — CORS handling
- `@fastify/helmet` — Security headers
- `@fastify/rate-limit` — Rate limiting
- `@clerk/fastify` — Authentication
- `drizzle-orm` — Database ORM
- `postgres` — PostgreSQL driver (postgres.js)
- `socket.io` — Real-time engine
- `ioredis` — Redis client
- `zod` — Runtime validation
- `@sinclair/typebox` — JSON schema generation
- `dotenv` — Environment configuration
- `pino` — Structured logging

### Development
- `typescript` — Type system
- `tsx` — TypeScript execution (dev server)
- `drizzle-kit` — Migration tooling
- `eslint` + `@typescript-eslint/*` — Linting
- `prettier` — Code formatting
- `@types/node` — Node.js type definitions
