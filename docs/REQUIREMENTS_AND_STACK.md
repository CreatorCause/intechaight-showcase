# INTECHAIGHT V2 — Requirements Specification, Modules Inventory &amp; Pinned Stack BOM

> **Scope:** Authoritative engineering breakdown of INTECHAIGHT V2's functional &amp; non-functional requirements, complete backend/frontend/database/compute module boundaries, and exact pinned software/package versions verified on disk.

---

## 1. Functional Requirements Specification (`FR-01` .. `FR-12`)

| ID | Domain | Verified Functional Requirement | Implementing Modules |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Identity, Auth &amp; Tenant RBAC** | Multi-organization SaaS isolation with Argon2id password hashing, `HttpOnly` server sessions, `X-CSRF-Token` validation, 6 hierarchical roles (`OWNER`, `ADMIN`, `EDITOR`, `ANALYST`, `INVESTIGATOR`, `VIEWER`), strict `OWNER` privilege ceiling (`DEF-001`), secure token-based org invitations, and dev-gated password recovery (`DEF-004`). | `auth.py`, `organizations.py`, `auth_service.py`, `organization_service.py` |
| **FR-02** | **Asset Vault &amp; Identity Graph** | Dual-hash ingestion (`SHA-256` + `Keccak-256`), immutable `original` byte preservation, UUID storage keys, custom collections, bulk legal holds (`assets.legal_hold`), soft deletion guards, and an explicit relational **Asset Identity Graph** (`asset_relationships`, `asset_lineage_events`, `asset_recovery_events`, `asset_identity_conflicts`). | `assets.py`, `collections.py`, `asset_service.py`, `asset_repo.py` |
| **FR-03** | **Watermarking &amp; Protection Studio** | `DWT-DCT-SVD v4` and `DCT-HVS v3` invisible watermarking with `GF(2^8)` Reed-Solomon ECC, `{1, 3, 5}` tile redundancy, soft-margin combining, 4-pass closed-loop encode verification, standard `CRC-16/CCITT-FALSE`, `v1..v4` backward decoding, and transformation robustness benchmarking. | `protection.py`, `protection_service.py`, `core/watermark.py` |
| **FR-04** | **Adversarial AI Cloaking** | Local CPU $L_\infty$ Projected Gradient Descent perturbation under Sobel edge saliency masking (`HVS-PGD`) generating cloaked asset versions and measuring empirical feature cosine drift across `EfficientNet-B0` and `CLIP ViT-B/32`. | `protection.py`, `core/protection.py` |
| **FR-05** | **Multi-Signal Visual Similarity** | $D_4$ 8-orientation perceptual hashing (`pHash`, `dHash`, `wHash`), 6-region `EfficientNet-B0`, 2-region `CLIP ViT-B/32` (`512-D` `visual_projection`), `RootSIFT` + Lowe `0.75` + `USAC_MAGSAC` homography, `HSV` Bhattacharyya distance, derivative labels, and analyst feedback calibration (`realistic_v2` `ROC-AUC`). | `similarity.py`, `comparisons.py`, `intelligence_service.py`, `visual_intelligence_service.py`, `core/plagiarism.py` |
| **FR-06** | **Localized Image Forensics** | Homography-aligned `SSIM` tamper maps, JPEG `Q=90` Error Level Analysis (`ela_anomaly`), Laplacian residual noise variance (`noise_inconsistency`), and `ORB` (`400` keypoints) copy-move shift clustering with `8x8` MAD z-score (`z >= 1.6`) region bounding boxes. | `comparisons.py`, `visual_intelligence_service.py`, `core/forensics.py` |
| **FR-07** | **Cryptographic Provenance &amp; C2PA** | Off-DB `Ed25519` PKCS8 keystores (`0o600`), versioned `HmacKeyRing` key rotation (`hmac_key_id`), foreign-key locked `ProtectionManifest.asset_version_id` (`DEF-009`), PNG `iTXt` manifest embedding, and non-destructive C2PA/JUMBF container inspection. | `provenance.py`, `provenance_service.py`, `core/keys.py` |
| **FR-08** | **Blockchain Anchoring &amp; Merkle** | Unified `canonical_asset_hashes()` digest across single registrations &amp; batch Merkle trees, `O(N)` sorted-pair `SHA-256` Merkle construction &amp; `O(log2 N)` sibling proof verification, `blockchain_transactions` FSM reconciliation, and runtime `/blockchain/capabilities` ABI introspection (`DEF-007`). | `blockchain.py`, `blockchain_service.py`, `core/blockchain.py`, `zksync/contracts/ImageRegistry.sol` |
| **FR-09** | **Evidence &amp; Public Verification** | Dual-signed JSON (`HmacKeyRing` + `Ed25519`) and `ReportLab` forensic PDF packages with public unauthenticated verification tokens (`GET /api/v1/public/verify/{token}`). | `evidence.py`, `evidence_service.py`, `core/pdf_report.py` |
| **FR-10** | **Rights &amp; Exclusivity Enforcement** | Rights-holder registries, append-only `ownership_events`, time-bounded license grants enforcing `starts_at`/`ends_at` expiry checks and mutual exclusivity overlap rejection (`409 Conflict`, `DEF-014`). | `rights.py`, `rights_service.py` |
| **FR-11** | **Discovery, Monitoring &amp; Investigations** | Authorized sandboxed connectors (`manual_upload`, `authorized_collection`, `local_folder_feed`), UTC-normalized scheduled monitoring ticks (`tick_due_monitoring_jobs`), investigation case notes/tasks/mentions/timeline, and approval-gated `TakedownRequest` lifecycle. | `discovery.py`, `investigations.py`, `notifications.py`, `discovery_service.py`, `investigation_service.py`, `notification_service.py` |
| **FR-12** | **Scoped AI Agents, Workflows &amp; Developer API** | 7 deterministic specialist agents with strict `FORBIDDEN_AUTONOMOUS_OPERATIONS` &amp; mandatory human approval execution (`DEF-015`), DAG workflow execution, role-capped `X-API-Key` credentials (`DEF-002`), TOCTOU-free SSRF-pinned webhooks with exponential retries (`DEF-006`), analytics, retention, &amp; tenant data exports. | `agents.py`, `platform.py`, `jobs.py`, `administration.py`, `agent_service.py`, `workflow_service.py`, `developer_service.py`, `enterprise_service.py`, `workers/runner.py` |

---

## 2. Non-Functional, Hardware &amp; Cost Requirements (`NFR-01` .. `NFR-08`)

| ID | Category | Concrete Specification &amp; Engineering Enforcement |
| :--- | :--- | :--- |
| **NFR-01** | **Commodity Hardware Envelope** | Targets standard Windows x86_64 laptops (**Intel i5 CPU**, **8 GB RAM** / `7.65 GB` usable, integrated graphics — **zero dedicated GPU required**). PyTorch executes CPU-only inference. |
| **NFR-02** | **Bounded Worker Memory** | `INTECHAIGHT_WORKER_CONCURRENCY=1` default serializes heavy ML/CV jobs via PostgreSQL `FOR UPDATE SKIP LOCKED`; `ModelManager` loads `CLIP` (`512-D`) &amp; `EfficientNet-B0` lazily on demand and sets `HF_HOME` / `TORCH_HOME` inside `storage/models/`. |
| **NFR-03** | **Zero Mandatory Paid Dependencies** | Strictly enforces **Category A (Free &amp; Local)** runtime core + **Category B (Free Optional External: zkSync Sepolia public testnet RPC / local Ollama)** + **Category C ($0 mandatory paid APIs, cloud buckets, vector DBs, or SaaS LLMs)**. |
| **NFR-04** | **Cold-Offline Resiliency** | Supports `HF_HUB_OFFLINE=1` with cached model weights and falls back deterministically across rule-based agent synthesis when local Ollama (`127.0.0.1:11434`) or public Sepolia RPC is unreachable. |
| **NFR-05** | **Upload &amp; Storage Hardening** | Magic-byte decoder inspection (`PNG`/`JPEG`), max payload size `20 MB` (`20,971,520` bytes), decompression-bomb cap `40 MP` (`40,000,000` pixels), and opaque UUID keys inside `LocalStorageAdapter` (`originals`, `processed`, `watermarked`, `evidence`, `temp`, `logs`, `backups`). |
| **NFR-06** | **Epistemic Non-Conflation** | Never merges hash equality, watermark recovery, visual similarity, blockchain anchor state, and ownership claims into one misleading legal score. |
| **NFR-07** | **Migration Reversibility &amp; Drift Control** | All schema changes travel exclusively via reversible Alembic migrations (`0001..0004`), verified end-to-end with `alembic check` (`0` drift) and live `pg_dump` backups. |
| **NFR-08** | **Backward Compatibility** | Preserves the legacy 6-tab Streamlit engineering console (`app.py`), `image_registry.json` legacy format, `v1..v4` watermark decoders, and rotated `hmac_key_id` signature verification. |

---

## 3. Complete Backend, Database, Engine &amp; Frontend Module Inventory

### 3.1 API Routers (`backend/app/api/v1/` — `18` Modules, `162` Paths, `207` OpenAPI Ops incl. `GET /healthz`)
- `auth.py` (8) &middot; `organizations.py` (10) &middot; `assets.py` (18) &middot; `collections.py` (8) &middot; `protection.py` (8) &middot; `provenance.py` (9)
- `similarity.py` (4) &middot; `comparisons.py` (10) &middot; `evidence.py` (9) &middot; `blockchain.py` (12) &middot; `rights.py` (17) &middot; `discovery.py` (15)
- `investigations.py` (24) &middot; `notifications.py` (5) &middot; `agents.py` (14) &middot; `platform.py` (26) &middot; `jobs.py` (5) &middot; `administration.py` (4)

### 3.2 Backend Services, Repositories, Schemas &amp; Infrastructure
- **`16` Services (`backend/app/services/`):** `auth_service`, `organization_service`, `asset_service`, `protection_service`, `provenance_service`, `intelligence_service`, `visual_intelligence_service`, `rights_service`, `blockchain_service`, `discovery_service`, `investigation_service`, `notification_service`, `agent_service`, `workflow_service`, `evidence_service`, `developer_service`, `enterprise_service`.
- **`3` Repositories &amp; Storage:** `asset_repo.py`, `audit_repo.py`, `job_repo.py`, `LocalStorageAdapter` (`backend/app/storage/local.py`).
- **Worker &amp; Agents:** `backend/app/workers/runner.py` (`FOR UPDATE SKIP LOCKED` lease claims, heartbeats, backoff, `run_scheduled_ticks()`), plus `7` deterministic agents (`asset_intelligence`, `similarity_investigation`, `forensics`, `provenance`, `monitoring`, `evidence`, `workflow`).
- **`7` Core Compute &amp; Evidence Engines (`core/`):** `watermark.py`, `plagiarism.py`, `protection.py`, `forensics.py`, `registry.py`, `pdf_report.py`, `blockchain.py`.

### 3.3 SQLAlchemy 2.x Relational Database (`103` Tables across `7` Modules)
| ORM Module (`backend/app/database/models/`) | Count | Table List |
| :--- | :---: | :--- |
| **`identity.py`** | **12** | `users`, `user_profiles`, `organizations`, `workspaces`, `organization_members`, `roles`, `permissions`, `role_permissions`, `sessions`, `login_events`, `invitations`, `mfa_credentials` |
| **`assets.py`** | **13** | `assets`, `asset_identities`, `asset_versions`, `asset_metadata`, `asset_collections`, `collection_items`, `asset_tags`, `asset_relationships`, `asset_lineage_events`, `asset_recovery_events`, `asset_identity_conflicts`, `asset_fingerprints`, `image_embeddings` |
| **`protection.py`** | **9** | `watermark_profiles`, `watermark_records`, `watermark_extractions`, `signing_keys`, `signing_key_events`, `protection_manifests`, `manifest_signatures`, `protection_jobs`, `ai_protection_runs` |
| **`intelligence.py`** | **11** | `model_registry`, `model_versions`, `dataset_versions`, `model_evaluations`, `comparisons`, `similarity_results`, `region_matches`, `derivative_predictions`, `forensic_results`, `forensic_regions`, `analysis_feedback` |
| **`rights_blockchain.py`** | **15** | `rights_holders`, `ownership_claims`, `ownership_events`, `licenses`, `license_assignments`, `rights_disputes`, `rights_evidence`, `registry_entries`, `blockchain_networks`, `contract_deployments`, `blockchain_transactions`, `blockchain_events`, `merkle_batches`, `merkle_leaves`, `merkle_proofs` |
| **`investigations.py`** | **23** | `connectors`, `connector_configurations`, `connector_credentials`, `monitoring_sources`, `monitoring_jobs`, `monitoring_matches`, `source_sync_history`, `discovery_results`, `investigations`, `investigation_assets`, `case_assignments`, `case_notes`, `case_events`, `comments`, `mentions`, `tasks`, `approvals`, `approval_events`, `takedown_requests`, `evidence_packages`, `evidence_items`, `evidence_signatures`, `evidence_exports` |
| **`platform.py`** | **20** | `analysis_jobs`, `job_attempts`, `job_events`, `notifications`, `notification_preferences`, `audit_events`, `api_keys`, `webhooks`, `webhook_deliveries`, `automation_workflows`, `workflow_versions`, `workflow_executions`, `workflow_steps`, `usage_records`, `subscription_plans`, `subscriptions`, `invoices`, `organization_policies`, `data_exports`, `retention_policies` |

*(Managed by 4 reversible Alembic migrations: `0001_initial_schema`, `0002_phase1_security`, `0003_phase2_integrity`, `0004_phase4_workflows`.)*

### 3.4 Frontend SPA (`21` Views) &amp; Operational Scripts (`9` PowerShell Tools)
- **React Route Views (`frontend/src/pages/`):** `LandingPage`, `AuthPages` (`LoginPage` / `RegisterPage`), `PublicVerifyPage`, `OverviewPage`, `AssetVaultPage`, `AssetDetailPage`, `CollectionsPage`, `ProtectionStudioPage`, `WatermarkStudioPage`, `VisualSearchPage`, `SimilarityPage`, `ForensicsPage`, `RightsPage`, `DiscoveryMonitoringPage`, `InvestigationsPage`, `NotificationsPage`, `ProvenancePage`, `BlockchainPage`, `EvidencePage`, `AgentsAutomationPage`, `DeveloperEnterprisePage`, `JobsPage`, `OrganizationSecurityPage`.
- **Operations (`scripts/`):** `db_start.ps1`, `db_stop.ps1`, `db_status.ps1`, `backup_db.ps1`, `api_start.ps1`, `worker_start.ps1`, `ui_start.ps1`, `start_all.ps1`, `stop_all.ps1`.

---

## 4. Complete Pinned Software, Applications &amp; Packages BOM

### 4.1 System Applications &amp; Runtimes
| Application / Runtime | Observed Version | Purpose |
| :--- | :--- | :--- |
| **Python (`CPython`)** | `3.10.9` (AMD64) | Backend FastAPI runtime, workers, AI/CV pipelines |
| **PostgreSQL Server** | `18.7` | Primary relational database (`pgdata/` cluster, `pg_dump`) |
| **Node.js / npm** | LTS / `11.x` | Frontend Vite bundle (`Node 20/22 LTS` needed for Hardhat zkSync solc compilation) |
| **Google Chrome / Chromium** | Local Headless | Playwright end-to-end verification |
| **Ollama (Optional)** | `127.0.0.1:11434` | Optional local LLM agent summarizer (rule-based fallback built in) |

### 4.2 Exact Pinned Python Packages (`requirements.txt`)
- **API, ORM &amp; Security:** `fastapi==0.162.5`, `uvicorn==0.54.0`, `pydantic==2.14.4`, `python-multipart==0.0.32`, `SQLAlchemy==2.0.59`, `alembic==1.20.1`, `psycopg==3.3.10`, `psycopg-binary==3.3.10`, `argon2-cffi==25.1.0`, `cryptography==51.0.1`, `httpx`
- **AI, Computer Vision, Wavelets &amp; ECC:** `torch==2.11.0`, `torchvision==0.26.0`, `transformers==5.5.0`, `opencv-python==4.13.0.92`, `numpy==2.2.6`, `scipy==1.15.3`, `PyWavelets==1.8.0`, `reedsolo==1.7.0`, `ImageHash==4.3.2`, `pillow==12.2.0`
- **Reporting, Legacy UI &amp; Quality:** `reportlab==4.4.10`, `streamlit==1.56.0` (preserved 6-tab engineering console), `pytest==9.2.0`, `ruff==0.17.8`, `pyrefly` (configured via `pyrefly.toml`)

### 4.3 Exact Frontend Packages (`frontend/package-lock.json` &amp; `package.json`)
- **UI &amp; State:** `react 18.3.1`, `react-dom ^18.3.1`, `react-router-dom 6.30.6`, `@tanstack/react-query 5.108.8`, `react-hook-form 7.93.0`, `@hookform/resolvers ^3.9.0`, `zod 3.25.76`, `lucide-react 0.468.0`, `sonner 1.7.4`
- **Styling &amp; Toolchain:** `typescript 5.9.3`, `vite 5.4.21`, `tailwindcss 3.4.19`, `tailwind-merge ^2.5.5`, `class-variance-authority ^0.7.1`, `clsx ^2.1.1`
- **Testing:** `vitest 2.1.9`, `@testing-library/react ^16.1.0`, `@testing-library/jest-dom ^6.6.0`, `jsdom ^25.0.0`, `playwright`

### 4.4 Exact Blockchain &amp; Smart Contract Packages (`zksync/package.json`)
- **Contracts &amp; SDKs:** `Solidity ^0.8.20`, `@matterlabs/hardhat-zksync ^1.6.2`, `ethers ^6.16.0`, `zksync-ethers ^6.21.0`, `dotenv ^17.2.3`, `pdfkit ^0.17.2`
