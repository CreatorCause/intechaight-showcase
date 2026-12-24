<div align="center">

# INTECHAIGHT V2 — Digital Asset Protection & Copyright Intelligence Platform

**Full-lifecycle digital image protection, multi-signal similarity intelligence, localized forensics, Ed25519/HMAC provenance, and ZKsync verification — engineered as a zero-mandatory-cost local modular monolith.**

[![Live Interactive Showcase](https://img.shields.io/badge/Live_Demo_&_Portfolio-Visit_Site-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://creatorcause.github.io/intechaight-showcase/)
[![Python Tests](https://img.shields.io/badge/Python_Tests-72%2F72_Passing-16a34a?style=for-the-badge)](#verification--test-evidence)
[![Frontend Tests](https://img.shields.io/badge/Vitest_%2B_TSC-7%2F7_Passing-16a34a?style=for-the-badge)](#verification--test-evidence)
[![PostgreSQL 18](https://img.shields.io/badge/PostgreSQL_18-103_Tables_%C2%B7_Zero_Drift-0284c7?style=for-the-badge)](#system-architecture)

<br/>

<a href="https://creatorcause.github.io/intechaight-showcase/">
  <img src="assets/screens/02_overview.png" alt="INTECHAIGHT V2 Workspace Overview" width="100%" />
</a>

</div>

> **Intellectual Property Notice:** Complete backend, ML pipeline, and smart-contract source code is maintained in a **Private** repository. This public showcase publishes the production architecture, security model, UI previews, verified test/benchmark results, and sanitized technical documentation for technical review and hiring portfolios.

---

## Core Customer Workflow

`PROTECT` &rarr; `DISCOVER` &rarr; `VERIFY` &rarr; `INVESTIGATE` &rarr; `PRESERVE EVIDENCE`

Each verification signal is reported **independently** — cryptographic digest equality, watermark extraction, similarity heuristics, blockchain anchoring, and rights claims are never collapsed into a single misleading "legal ownership" score.

---

## Product Interface Gallery

| Landing & Verification Portal | Asset Vault (Dual-Digest Ingest) | Watermark Studio (`DWT-DCT-SVD v4`) |
| :---: | :---: | :---: |
| ![Landing Portal](assets/screens/01_landing.png) | ![Asset Vault](assets/screens/03_vault.png) | ![Watermark Studio](assets/screens/04_watermark.png) |

| Ed25519 Provenance Center | Evidence Center (PDF + JSON) |
| :---: | :---: |
| ![Provenance Center](assets/screens/05_provenance.png) | ![Evidence Center](assets/screens/06_evidence.png) |

> **Full Video Walkthrough:** Watch the embedded local workflow walkthrough directly on **[https://creatorcause.github.io/intechaight-showcase/#demo](https://creatorcause.github.io/intechaight-showcase/#demo)**.

---

## System Architecture

```mermaid
flowchart LR
    UI["React 18 + TypeScript + Vite SPA<br/>(21 Feature Views, Cookie + CSRF)"] --> API["FastAPI Modular Monolith<br/>(207 Operations / 162 Paths / 16 Services)"]
    API --> DB[("PostgreSQL 18<br/>103 Tables &middot; Alembic 0001..0004")]
    API --> FS["LocalStorageAdapter<br/>(UUID Keys &middot; Path-Traversal Guard)"]
    DB --> W["Single-Concurrency Worker<br/>(FOR UPDATE SKIP LOCKED + Cron Ticks)"]
    W --> ENG["AI, Watermark & Forensic Engines<br/>(CLIP ViT-B/32 &middot; EffNet-B0 &middot; RootSIFT &middot; DWT-DCT-SVD)"]
    W --> BC["ZKsync Provider Adapter<br/>(Canonical Digest + SHA-256 Merkle Batching)"]
    API --> WH["SSRF-Pinned Webhooks & Notifications<br/>(HMAC-SHA256 Signed + Retry Queue)"]
```

---

## Key Engineering Highlights

### 1. Application Security & Cryptography
- **Strict Tenant Isolation & Role Hierarchy:** `OWNER` promotion, demotion, and removal are restricted solely to active `OWNER`s; all workspace assets, jobs, investigations, and webhooks are tenant-scoped.
- **Scoped API Keys (`X-API-Key`):** Wildcard `*` scopes are blocked, keys enforce an explicit `max_role` ceiling bounded by the issuer's role, and CORS headers support scoped API access cleanly.
- **Versioned Key Management:** `HmacKeyRing` enforces configured HMAC secrets outside development (while preserving historical `hmac_key_id` rotation verification), and Ed25519 keys support encrypted PKCS8 storage with `0o600` permissions.
- **SSRF & DNS-Rebinding Defense:** Outbound webhook dispatch resolves host IPs directly at connect time, rejects private/loopback/link-local/metadata ranges, pins the validated socket IP, disables HTTP 3xx redirects, and signs payloads with `X-Intechaight-Signature`.
- **Human-Approved Consequential Actions:** Automated agent workflows can propose `open_investigation` or `draft_takedown`, executing downstream only after authorized human approval.

### 2. Applied AI, Watermarking & Forensics (CPU / 8 GB RAM Budget)
- **Similarity Intelligence:** Combines **CLIP ViT-B/32 (`512-D` projected features)**, **EfficientNet-B0**, 8-orientation perceptual hashes (`pHash`/`dHash`/`wHash`), and **RootSIFT + `USAC_MAGSAC`** homography, benchmarked across synthetic (`synthetic_v1`, 8 pairs) and real artwork (`realistic_v2`, 15 pairs) datasets with exact Mann-Whitney ROC-AUC and threshold calibration sweeps.
- **Watermarking & Backward Compatibility:** Implements **DWT-DCT-SVD v4**, **DCT-HVS v3**, Reed-Solomon ECC, spatial tile repetition (up to `5x`), legacy `v1/v2` decoders, and both legacy `_crc16()` and standard `crc16_ccitt()`. Empirically measures survival across clean PNG, JPEG Q90/Q75, 85% downscale/restore, and 38% bottom cropping while documenting unaligned rotation limitations honestly.
- **Forensics & AI Cloak:** Localized JPEG ELA maps, aligned SSIM tamper deltas, Laplacian noise inconsistency, ORB copy-move clustering, HVS-masked PGD adversarial cloaking, and ReportLab court-style PDF + dual-signed JSON evidence bundles.

### 3. Blockchain & Data Integrity
- **Exact Version-Bound Manifests:** `ProtectionManifest` rows bind via foreign key (`asset_version_id`) directly to the exact protected PNG version they certify, preventing newer versions from breaking older manifest verification.
- **ABI Introspection & Canonical Hashing:** `/api/v1/blockchain/capabilities` inspects the compiled v1 ABI vs. v2 Solidity source transparently, gating non-deployed v2 operations in the UI while aligning single-asset registration and SHA-256 Merkle batch roots on one canonical hash function.

---

## Verification & Test Evidence

| Verification Target | Execution Mode | Verified Result |
| :--- | :--- | :--- |
| **Python Regression Suite** | Isolated SQLite (`0001..0004` Alembic migrations), local CPU CLIP/EffNet inference, mocked ZKsync RPC & webhook transport | **`72 / 72` Passing** (`0` failures, `0` skips) |
| **Python Static Analysis (Ruff)** | Syntax, undefined/unused symbols, bugbear & exception-chaining rules (`E9, F, B006..B904, PLE, E711..E722`) | **All checks passed** |
| **Frontend TypeScript & Vitest** | `tsc -b --noEmit`, React Testing Library specs (`mock fetch`), Vite production build | **`0` TS errors &middot; `7 / 7` Vitest Passing** |
| **PostgreSQL 18 Live Cluster** | `pg_dump` backup, `0001..0004` upgrade & downgrade reversibility, `alembic check`, 4-worker `FOR UPDATE SKIP LOCKED` concurrency | **Zero schema drift &middot; `12 / 12` unique job claims** |
| **Headless Chrome E2E (Playwright)** | Live Uvicorn + compiled React bundle (`frontend/dist`) across registration, upload, Blockchain, Org, Developer & Discovery views | **`0` unexpected console/page errors** |

---

## Technical Documentation
- [Architecture Overview](docs/ARCHITECTURE_OVERVIEW.md)
- [Security Design Summary](docs/SECURITY_DESIGN.md)
- [Verification Report & Limitations](docs/VERIFICATION_REPORT.md)
