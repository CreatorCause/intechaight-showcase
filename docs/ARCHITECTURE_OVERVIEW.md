# INTECHAIGHT V2 — Architecture Overview &amp; State Machines

## 1. Modular Monolith Topology
- **Presentation Layer (`React 18.3 + TypeScript 5.9 + Vite 5.4`):** `21` route views communicating via `HttpOnly` cookie sessions + `X-CSRF-Token`, TanStack Query v5 caching, and Zod v3 validation.
- **API &amp; Service Layer (`FastAPI 0.162 + Pydantic 2.14 + SQLAlchemy 2.0.59`):** `207` OpenAPI operations across `162` paths (`18` `/api/v1` router modules + `GET /healthz`) backed by `16` domain services, `3` repositories, `7` compute engines (`core/`), and `LocalStorageAdapter`.
- **Database Layer (`PostgreSQL 18.7`):** `103` relational tables across `7` SQLAlchemy modules (`identity`, `assets`, `protection`, `intelligence`, `rights_blockchain`, `investigations`, `platform`) managed by 4 reversible Alembic migrations (`0001..0004`) persisting the **Asset Identity Graph**, exclusivity windows, investigation timelines, and append-only audit trails.

## 2. Background Worker &amp; Blockchain Reconciliation State Machines

```mermaid
stateDiagram-v2
    [*] --> QUEUED: Enqueue with idempotency_key
    QUEUED --> CLAIMED: FOR UPDATE SKIP LOCKED + Lease
    CLAIMED --> RUNNING: Worker Heartbeat Active
    RUNNING --> COMPLETED: Persist Results & AuditEvent
    RUNNING --> RETRYING: Transient Error (attempts < max)
    RETRYING --> QUEUED: Backoff Elapsed / Lease Reclaim
    RUNNING --> WAITING_FOR_APPROVAL: Consequential Agent Action
    WAITING_FOR_APPROVAL --> COMPLETED: Authorized Human Approval
    RETRYING --> DEAD_LETTER: Max Attempts Exhausted
```

- **Blockchain Transaction State Machine (`blockchain_transactions`):** Enforces duplicate active-registration guards across `CREATED -> SUBMITTED -> PENDING -> CONFIRMED -> VERIFIED`, while terminal `REVERTED` / `DROPPED` / `FAILED` transitions from periodic RPC reconciliation allow clean re-submission.
- **Blockchain Capability Introspection (`/api/v1/blockchain/capabilities`):** Compares compiled v1 contract ABI artifacts against v2 Solidity source declarations dynamically so UI workflows only permit operations supported by deployed bytecode.
