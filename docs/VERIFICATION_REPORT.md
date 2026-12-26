# INTECHAIGHT V2 — Verification Report &amp; Honest Boundaries

| Check / Target | Execution Context &amp; Command | Observed Result |
| :--- | :--- | :--- |
| **Python Regression Suite (`72` tests)** | `unittest discover -s tests -v`: temp SQLite (`0001..0004`), CPU `CLIP`/`EfficientNet`, mocked ZKsync RPC &amp; webhook transport | **`72 / 72` Passing** (`0` failures, `0` skipped) |
| **Static Type &amp; Lint Analysis** | Meta **`pyrefly check`**, **`ruff check .`**, &amp; React **`tsc -b --noEmit`** | **`0` Pyrefly errors &middot; `0` Ruff errors &middot; `0` TS errors** |
| **Frontend Suite &amp; Bundle** | **`vitest run`** (`jsdom` + mocked `fetch`) + **`vite build`** production bundle | **`7 / 7` Passing** &middot; Clean Vite `dist/` |
| **Live PostgreSQL 18.7 Cluster** | `pg_dump` backup, `0001..0004` upgrade &amp; downgrade reversibility, `alembic check`, 4-worker `FOR UPDATE SKIP LOCKED` stress test | **`0` schema drift (`103` tables) &middot; `12/12` disjoint claims** |
| **Headless Chrome E2E** | Playwright Chromium against compiled React bundle + live Uvicorn server + live GitHub Pages check | **`0` unexpected console/page/HTTP errors** |

## Documented Engineering Boundaries
- **Blockchain Contract Deployment:** Deployed Chain `300` artifact remains **v1 ABI** (`0x7c42E60A155eCf982CCBa51aBe49057B65aF51de`) while `zksync/contracts/ImageRegistry.sol` contains uncompiled **v2** batch/transfer methods; `/api/v1/blockchain/capabilities` discloses and UI-gates this honestly, and Hardhat `compile` requires Node 20/22 LTS rather than Node 26.
- **Watermark Geometric Limits:** `evaluate_watermark_robustness()` verifies recovery across lossless PNG, JPEG `Q90`/`Q75`, `85%` resize/restore, and `38%` bottom erasure, while honestly disclosing non-recovery under unaligned `90`-degree rotation or highlight-clipping exposure without geometric synchronization pilots.
