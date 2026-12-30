<div align="center">

# INTECHAIGHT V2 — Digital Asset Protection, Copyright Intelligence &amp; Forensics Platform

**Production-structured modular monolith uniting `DWT-DCT-SVD v4` watermarking, `CLIP + EfficientNet + RootSIFT` similarity, localized forensics, `Ed25519` / `HmacKeyRing` provenance, and canonical `SHA-256` Merkle proofs — engineered to run 100% locally on commodity CPU hardware (`Intel i5`, `8 GB RAM`, `$0/mo` paid APIs).**

[![Showcase CI](https://github.com/CreatorCause/intechaight-showcase/actions/workflows/showcase-verify.yml/badge.svg)](https://github.com/CreatorCause/intechaight-showcase/actions/workflows/showcase-verify.yml)
[![Live Showcase](https://img.shields.io/badge/Live_Demo_&_Merkle_Simulator-GitHub_Pages-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://creatorcause.github.io/intechaight-showcase/)
[![Backend Tests](https://img.shields.io/badge/Python_Suite-72%2F72_Passing-16a34a?style=for-the-badge)](#verification--test-evidence)
[![Type Safety](https://img.shields.io/badge/Pyrefly_%7C_Ruff_%7C_TSC-0_Errors-16a34a?style=for-the-badge)](#verification--test-evidence)
[![PostgreSQL 18.7](https://img.shields.io/badge/PostgreSQL_18.7-103_Tables_%C2%B7_SKIP_LOCKED-0284c7?style=for-the-badge)](#systems-architecture)

<br/>

<a href="https://creatorcause.github.io/intechaight-showcase/">
  <img src="assets/intechaight-cover.png" alt="INTECHAIGHT V2 — Architecture, Applied CV & Provenance Cover" width="100%" />
</a>

</div>

**Interactive Portfolio Showcase, Module Explorer &amp; Live SHA-256 Merkle Verifier:** **https://creatorcause.github.io/intechaight-showcase/**  
**Author:** [`CreatorCause`](https://github.com/CreatorCause)

> **Intellectual Property &amp; Access Notice:** This public showcase repository publishes the **full system architecture, requirements specification, pinned software/package BOM, Architecture Decision Records (`ADR-001..006`), mathematical/algorithmic specifications, security &amp; cryptographic invariants, interactive GitHub Pages Merkle simulator, UI captures, and walkthrough video** for recruiters and technical interviewers. The complete FastAPI/SQLAlchemy backend, ML/CV signal kernels, React SPA source, and Solidity codebase live in a **private repository** and can be inspected live during technical interviews.

---

## Recruiter &amp; Technical Reviewer Fast-Scan Index

> **Suggested Review Paths:** **2-Minute Scan:** Open the [**Live Hosted Showcase**](https://creatorcause.github.io/intechaight-showcase/) &rarr; inspect the UI Gallery, Modules/Stack Explorer, and live WebCrypto SHA-256 Merkle Verifier &middot; **5-Minute Architectural Review:** Read [`ADR_SYSTEM_DESIGN.md`](docs/ADR_SYSTEM_DESIGN.md), [`REQUIREMENTS_AND_STACK.md`](docs/REQUIREMENTS_AND_STACK.md), and [`ARCHITECTURE_OVERVIEW.md`](docs/ARCHITECTURE_OVERVIEW.md) &middot; **15-Minute Deep Audit:** Inspect [`ALGORITHMS_AND_INVARIANTS.md`](docs/ALGORITHMS_AND_INVARIANTS.md), [`SECURITY_DESIGN.md`](docs/SECURITY_DESIGN.md), [`VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md), and the [Walkthrough Video](assets/demo.mp4).

| Review Focus | What to Inspect | Document / Link |
| :--- | :--- | :--- |
| **Interactive Demo &amp; Video** | Live WebCrypto SHA-256 Merkle proof simulator, interactive Module/DB/Stack tabs, 6 lightbox screens, walkthrough MP4 | [**Live Hosted Showcase**](https://creatorcause.github.io/intechaight-showcase/) |
| **Requirements, Modules &amp; Stack** | Functional (`FR-01..12`), Hardware/Security NFRs, `18` routers / `16` services / `7` kernels / `7` agents / `103` tables / `21` SPA routes &amp; pinned BOM | [`docs/REQUIREMENTS_AND_STACK.md`](docs/REQUIREMENTS_AND_STACK.md) |
| **Architecture Decision Records** | Formal trade-off records `ADR-001..006` (Monolith vs Microservices, `SKIP LOCKED` vs Celery/Redis, Epistemic Separation, SSRF Pinning) | [`docs/ADR_SYSTEM_DESIGN.md`](docs/ADR_SYSTEM_DESIGN.md) |
| **Systems &amp; Data Architecture** | End-to-end C4-style topology, job lease state machine, ZKsync TX reconciliation, &amp; 103-table relational groupings | [`docs/ARCHITECTURE_OVERVIEW.md`](docs/ARCHITECTURE_OVERVIEW.md) |
| **Algorithms, Math &amp; Complexity** | `DWT-DCT-SVD` formulas, `GF(2^8)` RS framing, `CLIP 512-D` projection, `RootSIFT` + `USAC_MAGSAC`, Mann-Whitney `U` calibration | [`docs/ALGORITHMS_AND_INVARIANTS.md`](docs/ALGORITHMS_AND_INVARIANTS.md) |
| **Security &amp; Threat Mitigations** | Strict `OWNER` RBAC, role-capped `X-API-Key`, fail-closed `HmacKeyRing`, `0o600` PKCS8 `Ed25519`, TOCTOU-free SSRF pinning | [`docs/SECURITY_DESIGN.md`](docs/SECURITY_DESIGN.md) |
| **Verification &amp; Honest Bounds** | `72/72` Python tests, `7/7` Vitest, `0` Pyrefly/Ruff/TS errors, PG18 `12/12` `SKIP LOCKED`, Chrome E2E &amp; documented geometric limits | [`docs/VERIFICATION_REPORT.md`](docs/VERIFICATION_REPORT.md) |

---

## Executive Engineering Summary

**INTECHAIGHT V2** automates the complete digital asset lifecycle **`PROTECT -> DISCOVER -> VERIFY -> INVESTIGATE -> PRESERVE EVIDENCE`** while maintaining strict **epistemic separation** between cryptographic proof, signal recovery, statistical visual similarity, blockchain anchor state, and legal ownership claims. Every subsystem runs locally inside a **103-table PostgreSQL 18.7 modular monolith** with **zero mandatory paid cloud or AI subscriptions**.

### Module &amp; Scale Inventory Snapshot

| Architectural Layer | Exact Modules &amp; Observed Scope | Responsibility Boundary |
| :--- | :--- | :--- |
| **API Layer (`backend/app/api/v1/`)** | **`18`** router modules (`162` OpenAPI paths / **`207`** ops incl. `/healthz`) | Typed HTTP serialization (`Pydantic v2`), `HttpOnly` + `X-CSRF-Token` auth, `max_role` `X-API-Key` enforcement; zero business/SQL logic |
| **Domain Services (`backend/app/services/`)** | **`16`** cohesive domain services (`auth`, `organization`, `asset`, `protection`, `provenance`, `intelligence`, `visual_intelligence`, `rights`, `blockchain`, `discovery`, `investigation`, `notification`, `agent`, `workflow`, `evidence`, `developer`, `enterprise`) | Tenant isolation (`organization_id`), RBAC checks (`require_permission`), transactional coordination, audit emission, and webhook enqueueing |
| **Persistence (`backend/app/database/`)** | **`7`** SQLAlchemy 2.x model files (**`103`** relational tables) &middot; **`3`** repos (`asset`, `audit`, `job`) &middot; **`4`** Alembic revisions (`0001..0004`) | Persisted **Asset Identity Graph**, immutable `AssetVersion` lineages, legal holds, append-only `audit_events`, and `FOR UPDATE SKIP LOCKED` queue |
| **Core CV, Crypto &amp; Chain (`core/`)** | **`7`** pure compute engines (`watermark`, `plagiarism`, `protection`, `forensics`, `registry`, `pdf_report`, `blockchain`) | `DWT-DCT-SVD v4`, `DCT-HVS v3`, `CLIP ViT-B/32` (`512-D`), `EfficientNet-B0`, `RootSIFT` + `MAGSAC`, `ELA/SSIM/ORB`, `ReportLab` PDFs, Merkle proofs |
| **Scoped Agents &amp; Workers (`backend/app/`)** | **`7`** deterministic agents (`asset_intelligence`, `similarity_investigation`, `forensics`, `provenance`, `monitoring`, `evidence`, `workflow`) + single-concurrency lease runner | Mandatory `FORBIDDEN_AUTONOMOUS_OPERATIONS` blocklist + human approval gates for `open_investigation` and `draft_takedown`; scheduled ticks |
| **Frontend SPA (`frontend/src/pages/`)** | **`21`** React `18.3` + TypeScript `5.9` + Vite `5.4` views (+ legacy preserved `Streamlit 1.56` console `app.py`) | `Landing`, `Auth`, `PublicVerify`, `Overview`, `AssetVault`, `AssetDetail`, `Collections`, `Protection`, `Watermark`, `VisualSearch`, `Similarity`, `Forensics`, `Rights`, `Discovery`, `Investigations`, `Notifications`, `Provenance`, `Blockchain`, `Evidence`, `AgentsAutomation`, `DeveloperEnterprise`, `Jobs`, `OrganizationSecurity` |
| **Blockchain &amp; Ops (`zksync/`, `scripts/`)** | `ImageRegistry.sol` (`^0.8.20`) + `deployed-address.json` (Chain `300`) + **`9`** PowerShell ops scripts (`start_all.ps1`, `backup_db.ps1`, etc.) | Canonical `SHA-256` leaf digests, runtime `/blockchain/capabilities` ABI introspection, one-command DB/API/Worker/UI lifecycle on Windows |

---

## Systems Architecture

```mermaid
flowchart TB
    subgraph Client["Presentation Tier — React 18.3 + TypeScript 5.9 + Vite 5.4"]
        SPA["21 Views (Cookie + X-CSRF-Token · TanStack Query 5 · RHF + Zod 3.25 · Tailwind CSS)"]
    end

    subgraph API["Modular Monolith API Tier — FastAPI 0.162 + Pydantic 2.14"]
        AUTH["Central RBAC (6 Roles · Strict OWNER Ceiling) & Role-Capped X-API-Key"]
        SVC["16 Domain Services + 7 Scoped Deterministic Agents (Human Approval Gate)"]
        WH["SSRF-Pinned Webhook Dispatcher (_PinnedHTTPSConnection · Zero Redirects · HMAC)"]
    end

    subgraph Data["Persistence, Keystore & Concurrency Tier"]
        PG[("PostgreSQL 18.7 (103 Tables)<br/>Asset Identity Graph · Alembic 0001..0004")]
        STORE["LocalStorageAdapter (UUID Keys · 20 MB / 40 MP Guard · Magic-Byte Check)"]
        KEYS["HmacKeyRing (Versioned) + Ed25519 PKCS8 PEMs (0o600 Outside DB)"]
        WORKER["Lease Worker Runner (FOR UPDATE SKIP LOCKED · Concurrency=1 · Scheduled Ticks)"]
    end

    subgraph Compute["Compute, AI/CV & Blockchain Adapters (100% Local Zero-Paid-API Core)"]
        ML["CLIP ViT-B/32 (512-D) · EfficientNet-B0 · RootSIFT + USAC_MAGSAC · D4 Hashes"]
        WM["DWT-DCT-SVD v4 · DCT-HVS v3 · GF(2^8) RS · HVS-PGD Cloak · ELA/SSIM/ORB · PDF"]
        CHAIN["ZKsync Era Sepolia Adapter (Chain 300) + Canonical Sorted-Pair SHA-256 Merkle"]
    end

    SPA -->|"HTTPS / JSON + CSRF / Scoped API Key"| AUTH --> SVC
    SVC --> PG
    SVC --> STORE
    SVC --> KEYS
    SVC -->|"Enqueue Idempotent Job"| PG
    SVC -->|"HMAC-Signed Event"| WH
    PG -->|"SKIP LOCKED Claim + Lease Heartbeat"| WORKER
    WORKER --> ML
    WORKER --> WM
    WORKER --> CHAIN
```

---

## Pinned Software, Applications &amp; Packages BOM

| Layer | Software / Application | Pinned Version | License / Cost Category | Role in INTECHAIGHT V2 |
| :--- | :--- | :--- | :--- | :--- |
| **Runtime &amp; DB** | Python &middot; PostgreSQL &middot; Node.js | `3.10.9` &middot; `18.7` &middot; LTS | **Cat. A** (Free &amp; Local) | Core Python backend/ML, primary 103-table PG18 cluster (`pgdata/`), frontend &amp; Hardhat builds |
| **API &amp; Security** | FastAPI &middot; Uvicorn &middot; Pydantic &middot; SQLAlchemy &middot; Alembic &middot; psycopg &middot; argon2-cffi &middot; cryptography | `0.162.5` &middot; `0.54.0` &middot; `2.14.4` &middot; `2.0.59` &middot; `1.20.1` &middot; `3.3.10` &middot; `25.1.0` &middot; `51.0.1` | **Cat. A** (BSD / MIT / Apache) | Modular REST endpoints, MVCC ORM, schema migrations, Argon2id hashing, Ed25519/HMAC |
| **AI / CV / Signal** | PyTorch &middot; torchvision &middot; Transformers &middot; OpenCV &middot; NumPy &middot; SciPy &middot; PyWavelets &middot; reedsolo &middot; ImageHash &middot; Pillow &middot; ReportLab | `2.11.0` &middot; `0.26.0` &middot; `5.5.0` &middot; `4.13.0.92` &middot; `2.2.6` &middot; `1.15.3` &middot; `1.8.0` &middot; `1.7.0` &middot; `4.3.2` &middot; `12.2.0` &middot; `4.4.10` | **Cat. A** (BSD / MIT / Apache / HPND) | Watermark DWT/DCT/SVD &amp; RS ECC, CLIP/EfficientNet inference, RootSIFT/MAGSAC, Forensics, PDF |
| **Frontend SPA** | React &middot; TypeScript &middot; Vite &middot; Tailwind &middot; React Router &middot; TanStack Query &middot; React Hook Form &middot; Zod &middot; Lucide &middot; Sonner | `18.3.1` &middot; `5.9.3` &middot; `5.4.21` &middot; `3.4.19` &middot; `6.30.6` &middot; `5.108.8` &middot; `7.93.0` &middot; `3.25.76` &middot; `0.468.0` &middot; `1.7.4` | **Cat. A** (MIT) | Strict-typed 21-view UI shell, query caching, schema-validated forms, &amp; accessible components |
| **Blockchain** | Solidity &middot; `@matterlabs/hardhat-zksync` &middot; `ethers` &middot; `zksync-ethers` &middot; ZKsync Sepolia RPC | `^0.8.20` &middot; `^1.6.2` &middot; `^6.16.0` &middot; `^6.21.0` &middot; `Chain 300` | **Cat. A / B** (MIT / Free Public Testnet) | Hash-only contract registry (`0x7c42E60A155eCf982CCBa51aBe49057B65aF51de`), Merkle proofs, TX reconciliation |
| **Quality &amp; Ops** | pytest &middot; Ruff &middot; Pyrefly &middot; Vitest &middot; Playwright &middot; Streamlit &middot; Ollama (optional) &middot; PowerShell | `9.2.0` &middot; `0.17.8` &middot; Static &middot; `2.1.9` &middot; E2E &middot; `1.56.0` &middot; `127.0.0.1` | **Cat. A / B** (Free &amp; Local) | Full automated test/type suites, preserved 6-tab engineering console, optional local summarizer |

---

## Algorithmic &amp; Systems Invariants Matrix

| Subsystem | Computer Science, Math &amp; Cryptography Concepts Applied | Complexity / Verified Guarantee |
| :--- | :--- | :--- |
| **Invisible Watermarking (`DWT-DCT-SVD v4`)** | `YCrCb` luma isolation &rarr; 1-level 2D Haar DWT (`LL1`) &rarr; `4x4` orthonormal 2D DCT &rarr; SVD `s0` adaptive HVS differential on `(b[1,2], b[2,1])` + `GF(2^8)` Reed-Solomon ECC (`t_header=3`, `t_payload=5` bytes) + `{5,3,1}` tile soft-combining | `O(H * W)` linear pixel pass; 4-pass closed-loop verify-on-encode + `CRC-16/CCITT-FALSE` (`0x1021`) check &amp; legacy `v1..v4` backward decode |
| **Multi-Signal Similarity &amp; Alignment** | $D_4$ dihedral-8 multi-hash (`pHash`/`dHash`/`wHash`), `6`-region `EfficientNet-B0` matrix `[6, 6]`, `2`-region `CLIP ViT-B/32` `512-D` `visual_projection` matrix `[2, 2]`, `RootSIFT` ($L_1 \rightarrow \sqrt{\cdot} \rightarrow L_2$) + Lowe `0.75` ratio + `USAC_MAGSAC` homography + `HSV` Bhattacharyya distance | Sub-region crop detection ($\max_{\text{sub}} - \text{global} > 0.035$); calibrated over `15` transforms via exact Mann-Whitney $U$ `ROC-AUC` &amp; threshold sweep |
| **Adversarial Cloak &amp; Image Forensics** | Projected Gradient Descent ($L_\infty \le \epsilon / 255$) with Sobel edge-saliency mask; `8x8` MAD z-score (`z >= 1.6`) across `ELA (Q=90)`, aligned `SSIM` delta, Laplacian noise variance, and `ORB` (`400` pts) shift-vector clustering | Quantifies resulting cosine drift on both `EfficientNet-B0` &amp; `CLIP ViT-B/32` without overclaiming universal immunity |
| **Worker Concurrency &amp; Scheduling** | PostgreSQL `SELECT ... FOR UPDATE SKIP LOCKED` lease acquisition + `idempotency_key` deduplication + exponential backoff (`RETRYING` &rarr; `DEAD_LETTER`) + UTC-normalized cron tick dispatcher | `12/12` disjoint worker claims verified under 4-thread concurrency on live PostgreSQL 18.7 (`0` double-claims); single-concurrency fits `8 GB RAM` |
| **Cryptographic Provenance &amp; Security** | Versioned `HmacKeyRing` (`hmac_key_id` rotation, fail-closed outside dev) + PKCS8 encrypted `Ed25519` (`0o600`) + foreign-key pinned `ProtectionManifest.asset_version_id` + non-escalating `OWNER` RBAC + `max_role` API keys | Zero TOCTOU DNS rebinding (`_PinnedHTTPSConnection` pins validated non-private IP onto socket, blocks 3xx redirects); earlier manifests stay valid across later asset versions |
| **Merkle Anchoring &amp; ABI Introspection** | Canonical `(imageHash || fpHash || wmHash)` leaf in `O(N)` sorted-pair SHA-256 Merkle tree + `O(log2 N)` sibling proof; `/blockchain/capabilities` ABI vs. `.sol` inspection | Single-asset registration and batch Merkle leaves share one canonical digest helper; honest UI gating prevents advertising uncompiled v2 on-chain calls |

---

## Watermark Header &amp; Epistemic Verification Pipeline

### `DWT-DCT-SVD v4` Bitstream Framing
```text
[ Header Block (80 bits = 10 bytes) ] -> [ Payload Tile 1..reps (reps in {1, 3, 5}) ]
   |-- Bytes 0..3 : "I4" | payload_len (1B) | tile_reps (1B)
   |-- Bytes 4..9 : Systematic GF(2^8) RSCodec(6) Parity (corrects <= 3 byte errors)
   |-- Each Tile  : RSCodec(10) over (UTF-8 payload || 2-byte integrity tag)
```

### Epistemic Separation of Verification Dimensions
INTECHAIGHT never averages unrelated legal and statistical measurements into one opaque score:
1. **Cryptographic Integrity:** `SHA-256` &amp; `Keccak-256` byte equality + pixel-level digest (`manifest.pixel_sha256`).
2. **Manifest &amp; Asymmetric Signature:** `HmacKeyRing` (`hmac_key_id`) &amp; independent `Ed25519` public-key verification bound via `asset_version_id`.
3. **Watermark Recovery &amp; Quality:** Decoded secret payload, extraction confidence (`soft-combined` vs `tile-k`), `crc_verified`, `PSNR (dB)`, and luminance `SSIM`.
4. **Similarity &amp; Derivative Evidence:** Separate perceptual, `EfficientNet-B0`, `CLIP`, `RootSIFT + USAC_MAGSAC` inliers, and color histogram components with explicit limitations.
5. **Blockchain &amp; Legal Claims:** Explicit TX state machine (`CREATED -> SUBMITTED -> PENDING -> CONFIRMED -> VERIFIED / REVERTED / DROPPED`) separated from rights documentation and legal adjudication.

---

## Product Interface Gallery

| Landing &amp; Public Verification | Asset Vault (Dual-Hash Ingest) | Watermark Studio (`DWT-DCT-SVD v4`) |
| :---: | :---: | :---: |
| ![Landing Portal](assets/screens/01_landing.png) | ![Asset Vault](assets/screens/03_vault.png) | ![Watermark Studio](assets/screens/04_watermark.png) |

| Ed25519 Provenance Center | Evidence Center (PDF + JSON) |
| :---: | :---: |
| ![Provenance Center](assets/screens/05_provenance.png) | ![Evidence Center](assets/screens/06_evidence.png) |

---

## Verification &amp; Test Evidence

| Verification Target | Execution Mode &amp; Scope | Observed Result |
| :--- | :--- | :--- |
| **Python Regression &amp; Unit Suite** | `unittest discover -s tests -v`: Auth, RBAC escalation, API keys, CORS, SSRF pinning, HmacKeyRing, manifest version binding, watermarking `v1..v4`, `crc16_ccitt`, forensics, similarity calibration (`synthetic_v1` &amp; `realistic_v2`), rights, monitoring scheduler, agents, webhooks &amp; Merkle trees | **`72 / 72` Passing** (`0` failures, `0` skipped) |
| **Static Type &amp; Lint Tooling** | Meta **Pyrefly** (`pyrefly check` with `pyrefly.toml`), **Ruff** (`ruff check .`), and React **TypeScript** (`tsc -b --noEmit`) | **`0` Pyrefly errors &middot; `0` Ruff errors &middot; `0` TS errors** |
| **Frontend Component Tests &amp; Bundle** | **Vitest 2.1.9** (`jsdom` + React Testing Library) + **Vite 5.4.21** production bundle | **`7 / 7` Vitest Passing** &middot; Clean Vite build |
| **Live PostgreSQL 18.7 Cluster** | `pg_dump` backup, `0001..0004` Alembic upgrade &amp; `0004..0001` downgrade reversibility, `alembic check` schema drift, and 4-worker `FOR UPDATE SKIP LOCKED` stress test | **`0` schema drift (`103` tables) &middot; `12 / 12` unique job claims** |
| **Live Chrome Browser E2E** | Headless Chromium via **Playwright** driving compiled React bundle + live Uvicorn server + live GitHub Pages check | **`0` unexpected console/page/HTTP errors** |

---

## Complete Technical Documentation Index
- [Requirements Specification, Modules Inventory &amp; Pinned Stack BOM](docs/REQUIREMENTS_AND_STACK.md) — Functional (`FR-01..12`), Hardware/Cost/Security NFRs, complete module/table map (`18` routers, `16` services, `103` tables, `21` SPA routes), and exact dependency lock matrix
- [Architecture Decision Records (`ADR-001`..`ADR-006`)](docs/ADR_SYSTEM_DESIGN.md) — Formal trade-off decisions covering modular monolith, `SKIP LOCKED`, epistemic separation, keystores, Merkle unification, and SSRF socket pinning
- [Architecture Overview &amp; State Machines](docs/ARCHITECTURE_OVERVIEW.md) — Tier boundaries, lease worker state transitions, TX reconciliation lifecycle, and 103-table relational topology
- [Algorithms, Math &amp; Concurrency Invariants](docs/ALGORITHMS_AND_INVARIANTS.md) — Formal signal-processing equations, `O(...)` complexity bounds, calibration metrics, and Merkle digest formulas
- [Security Design &amp; Threat Mitigations](docs/SECURITY_DESIGN.md) — STRIDE control matrix, RBAC/API-key bounds, `HmacKeyRing`/`Ed25519` key isolation, and remediated defect proofs (`DEF-001..010`)
- [Verification Report &amp; Honest Limitations](docs/VERIFICATION_REPORT.md) — Observed test outputs, live PostgreSQL 18.7 concurrency results, and documented v1-vs-v2 blockchain &amp; geometric watermark boundaries
