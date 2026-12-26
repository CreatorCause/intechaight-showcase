# INTECHAIGHT V2 — Architecture Overview (Sanitized Technical Summary)

## 1. Modular Monolith Topology
- **Presentation Layer (`React 18 + TypeScript + Vite`):** 21 route-protected views communicating via cookie sessions (`HttpOnly`) + `X-CSRF-Token`, TanStack Query caching, and Zod validation.
- **API & Service Layer (`FastAPI + Pydantic v2 + SQLAlchemy 2.x`):** 207 OpenAPI operations (162 paths) across 16 cohesive services separating HTTP serialization, RBAC guards, domain invariants, repository queries, and local filesystem I/O (`LocalStorageAdapter`).
- **Database Layer (`PostgreSQL 18`):** 103 normalized tables managed by 4 reversible Alembic revisions (`0001_initial_schema` &rarr; `0002_phase1_security` &rarr; `0003_phase2_integrity` &rarr; `0004_phase4_workflows`) modeling the persisted **Asset Identity Graph**, rights/exclusivity timelines, investigation workflows, monitoring schedules, and immutable audit trails.
- **Worker Concurrency (`FOR UPDATE SKIP LOCKED`):** Lease-based background worker acquires runnable jobs on PostgreSQL without double-claiming, enforces idempotency keys, drives `RETRYING` backoff to `DEAD_LETTER`, and executes scheduled monitoring &amp; pending blockchain transaction reconciliation ticks.

## 2. Blockchain Capability Introspection
`/api/v1/blockchain/capabilities` compares compiled v1 contract ABI artifacts against v2 Solidity source declarations dynamically so UI workflows only permit operations actually supported by the deployed bytecode.
