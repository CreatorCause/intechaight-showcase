<div align="center">

# INTECHAIGHT V2 — Digital Asset Protection, Copyright Intelligence &amp; Forensics Platform

**Modular monolith uniting `DWT-DCT-SVD` watermarking, multi-signal `CLIP + EfficientNet + RootSIFT` similarity, localized image forensics, `Ed25519` / `HMAC` keyrings, and canonical `SHA-256` Merkle proofs — engineered for commodity CPU execution (`8 GB RAM`, `$0/mo` paid APIs).**

[![Live Showcase](https://img.shields.io/badge/Live_Demo_&_Merkle_Simulator-GitHub_Pages-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://creatorcause.github.io/intechaight-showcase/)
[![Backend Tests](https://img.shields.io/badge/Python_Suite-72%2F72_Passing-16a34a?style=for-the-badge)](#verification--test-evidence)
[![Type Safety](https://img.shields.io/badge/Pyrefly_%7C_Ruff_%7C_TSC-0_Errors-16a34a?style=for-the-badge)](#verification--test-evidence)
[![PostgreSQL 18](https://img.shields.io/badge/PostgreSQL_18-103_Tables_%C2%B7_SKIP_LOCKED-0284c7?style=for-the-badge)](#systems-architecture)

<br/>

<a href="https://creatorcause.github.io/intechaight-showcase/">
  <img src="assets/screens/02_overview.png" alt="INTECHAIGHT V2 Workspace Overview" width="100%" />
</a>

</div>

**Interactive Portfolio Showcase &amp; Live SHA-256 Merkle Verifier:** **https://creatorcause.github.io/intechaight-showcase/**  
**Author:** [`CreatorCause`](https://github.com/CreatorCause)

> **Intellectual Property &amp; Access Notice:** This public repository publishes the **system architecture, mathematical/algorithmic specifications, security &amp; cryptographic invariants, interactive GitHub Pages Merkle simulator, UI previews, and walkthrough video** for technical reviewers and hiring teams. The complete FastAPI/SQLAlchemy backend, ML/signal-processing kernels, React SPA source, and Solidity codebase reside in a **private repository** and can be walked through live in technical interviews.

---

## Executive Engineering Summary

**INTECHAIGHT V2** implements the complete operational pipeline **`PROTECT -> DISCOVER -> VERIFY -> INVESTIGATE -> PRESERVE EVIDENCE`** without collapsing distinct verification domains into a single misleading ownership heuristic. Every signal — cryptographic hash equality, watermark ECC recovery, perceptual/deep similarity, blockchain anchor state, and rights claim evidence — is persisted and surfaced independently in a **103-table PostgreSQL 18 modular monolith**.

### Algorithmic &amp; Systems Invariants Matrix

| Subsystem | Computer Science, Math &amp; Cryptography Concepts Applied | Complexity / Verified Guarantee |
| :--- | :--- | :--- |
| **Invisible Watermarking (`DWT-DCT-SVD v4`)** | `YCrCb` luma isolation &rarr; 1-level 2D Haar DWT (`LL1`) &rarr; `4x4` orthonormal 2D DCT &rarr; SVD `s0` adaptive HVS differential on `(b[1,2], b[2,1])` + `GF(2^8)` Reed-Solomon ECC (`t_header=3`, `t_payload=5` bytes) + `{5,3,1}` tile soft-combining | `O(H * W)` linear pixel pass; 4-pass closed-loop verify-on-encode + `CRC-16/CCITT-FALSE` (`0x1021`) check &amp; legacy `v1..v4` backward decode |
| **Multi-Signal Similarity &amp; Alignment** | $D_4$ dihedral-8 multi-hash (`pHash/dHash/wHash`), `6`-region `EfficientNet-B0` matrix `[6, 6]`, `2`-region `CLIP ViT-B/32` `512-D` `visual_projection` matrix `[2, 2]`, `RootSIFT` ($L_1 ightarrow \sqrt{\cdot} ightarrow L_2$) + Lowe `0.75` ratio + `USAC_MAGSAC` homography + `HSV` Bhattacharyya distance | Sub-region crop detection ($\max_{	ext{sub}} - 	ext{global} > 0.035$); calibrated over `15` transforms via exact Mann-Whitney $U$ `ROC-AUC` &amp; threshold sweep |
| **Adversarial Cloak &amp; Image Forensics** | Projected Gradient Descent ($L_\infty \le \epsilon / 255$) with Sobel edge-saliency mask; `8x8` MAD z-score (`z >= 1.6`) across `ELA (Q=90)`, aligned `SSIM` delta, Laplacian noise variance, and `ORB` (`400` pts) shift-vector clustering | Quantifies resulting cosine drift on both `EfficientNet-B0` &amp; `CLIP ViT-B/32` without overclaiming universal immunity |
| **Worker Concurrency &amp; Scheduling** | PostgreSQL `SELECT ... FOR UPDATE SKIP LOCKED` lease acquisition + `idempotency_key` deduplication + exponential backoff (`RETRYING` &rarr; `DEAD_LETTER`) + UTC-normalized cron tick dispatcher | `12/12` disjoint worker claims verified under 4-thread concurrency on live PostgreSQL 18 (`0` double-claims); single-concurrency fits `8 GB RAM` |
| **Cryptographic Provenance &amp; Security** | Versioned `HmacKeyRing` (`hmac_key_id` rotation, fail-closed outside dev) + PKCS8 encrypted `Ed25519` (`0o600`) + foreign-key pinned `ProtectionManifest.asset_version_id` + non-escalating `OWNER` RBAC + `max_role` API keys | Zero TOCTOU DNS rebinding (`_PinnedHTTPSConnection` pins validated non-private IP onto socket, blocks 3xx redirects); earlier manifests stay valid across later asset versions |
| **Merkle Anchoring &amp; ABI Introspection** | Canonical `(imageHash \|\| fpHash \|\| wmHash)` leaf in `O(N)` sorted-pair SHA-256 Merkle tree + `O(log2 N)` sibling proof; `/blockchain/capabilities` ABI vs. `.sol` inspection | Single-asset registration and batch Merkle leaves share one canonical digest helper; honest UI gating prevents advertising uncompiled v2 on-chain calls |

---

## Systems Architecture

```mermaid
flowchart TB
    subgraph Client["Presentation Tier (React 18 + TypeScript + Vite)"]
        SPA["21 Feature Views<br/>(Cookie Auth + X-CSRF-Token + TanStack Query + Zod)"]
    end

    subgraph API["Modular Monolith API Tier (FastAPI + Pydantic v2)"]
        AUTH["Auth, Strict OWNER RBAC<br/>& Scoped X-API-Key Ceiling"]
        SVC["16 Domain Services<br/>(Assets, Protection, Intelligence, Forensics, Rights, Discovery, Agents, Evidence)"]
        WH["SSRF-Pinned Webhook Dispatcher<br/>(Socket IP Pinning + Zero Redirects + HMAC-SHA256)"]
    end

    subgraph Data["Persistence & Async Execution Tier"]
        PG[("PostgreSQL 18 (103 Tables)<br/>Asset Identity Graph · Alembic 0001..0004")]
        STORE["LocalStorageAdapter<br/>(UUID Storage Keys · Traversal Guard)"]
        KEYS["HmacKeyRing + Ed25519 KeyStore<br/>(0o600 PKCS8 Outside DB Tables)"]
        WORKER["Lease Worker Runner<br/>(FOR UPDATE SKIP LOCKED + Scheduled Monitoring/TX Ticks)"]
    end

    subgraph Compute["Domain Compute & Provenance Kernels"]
        ML["CLIP ViT-B/32 (512-D) · EfficientNet-B0<br/>RootSIFT + USAC_MAGSAC · D4 Perceptual Hash"]
        WM["DWT-DCT-SVD v4 · DCT-HVS v3 · RS ECC<br/>HVS-PGD Cloak · ELA/SSIM/ORB Forensics · PDF"]
        CHAIN["ZKsync Provider Adapter + Sorted-Pair SHA-256 Merkle Engine"]
    end

    SPA -->|"HTTPS / JSON + CSRF / Scoped API Key"| AUTH --> SVC
    SVC --> PG
    SVC --> STORE
    SVC --> KEYS
    SVC -->|"Enqueue Idempotent Job"| PG
    SVC -->|"HMAC Signed Webhook"| WH
    PG -->|"SKIP LOCKED Claim + Lease Heartbeat"| WORKER
    WORKER --> ML
    WORKER --> WM
    WORKER --> CHAIN
```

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
| **Frontend Component Tests &amp; Bundle** | **Vitest** (`jsdom` + React Testing Library) + **Vite** production bundle (`frontend/dist`) | **`7 / 7` Vitest Passing** &middot; Clean Vite build |
| **Live PostgreSQL 18 Cluster** | `pg_dump` backup, `0001..0004` Alembic upgrade &amp; `0004..0001` downgrade reversibility, `alembic check` schema drift, and 4-worker `FOR UPDATE SKIP LOCKED` stress test | **`0` schema drift (`103` tables) &middot; `12 / 12` unique job claims** |
| **Live Chrome Browser E2E** | Headless Chromium via **Playwright** driving compiled React bundle + live Uvicorn server + live GitHub Pages check | **`0` unexpected console/page/HTTP errors** |

---

## Architecture &amp; Technical Documentation
- [Architecture Overview](docs/ARCHITECTURE_OVERVIEW.md) — Modular monolith tiers, state machines, and 103-table data topology
- [Algorithms, Math &amp; Concurrency Invariants](docs/ALGORITHMS_AND_INVARIANTS.md) — Formal signal-processing formulas, complexity bounds, and similarity calibration protocol
- [Security Design](docs/SECURITY_DESIGN.md) — Threat controls, RBAC/API-key bounds, HmacKeyRing/Ed25519 key management, and TOCTOU-free SSRF defense
- [Verification Report &amp; Honest Limitations](docs/VERIFICATION_REPORT.md) — Observed test outputs, live PG18 concurrency proof, and documented boundaries
