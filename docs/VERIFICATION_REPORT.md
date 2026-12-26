# INTECHAIGHT V2 — Verification Report & Documented Limitations

| Check / Target | Execution Context | Verified Result |
| :--- | :--- | :--- |
| **Python Suite (`72` tests)** | Temp SQLite (`0001..0004`), CPU CLIP/EffNet, mocked RPC &amp; webhook transport | **`72 / 72` Passing** (`0` failures, `0` skipped) |
| **Static Type &amp; Lint** | Meta **Pyrefly**, **Ruff**, **TypeScript `tsc -b --noEmit`** | **`0` Pyrefly errors &middot; `0` Ruff errors &middot; `0` TS errors** |
| **Frontend Suite** | **Vitest** (`jsdom` + mocked `fetch`) + **Vite** build | **`7 / 7` Passing** &middot; Clean `dist/` bundle |
| **PostgreSQL 18 Live Cluster** | Real PG18 dump backup, `0001..0004` upgrade/downgrade, `alembic check`, 4-worker `FOR UPDATE SKIP LOCKED` | **Zero schema drift (`103` tables) &middot; `12/12` unique job claims** |
| **Headless Chrome E2E** | **Playwright** Chromium on live FastAPI + compiled React bundle, plus live GitHub Pages check | **`0` unexpected console/page/HTTP errors** |

## Honest Engineering Boundaries
- **Blockchain Contract Deployment:** Deployed Chain `300` artifact verified in CI remains **v1 ABI** while `zksync/contracts/ImageRegistry.sol` contains uncompiled **v2** batch/transfer methods; capability gating discloses this cleanly, and Hardhat `compile` requires Node 20/22 LTS rather than Node 26.
- **Watermark Geometric Limits:** Frequency-domain watermarking survives lossless PNG, JPEG `Q90`/`Q75`, `85%` resize/restore, and `38%` bottom erasure, while unaligned `90`-degree geometric rotation and highlight-clipping exposure shifts exceed its non-pilot spatial framing &mdash; measured and disclosed via `evaluate_watermark_robustness()`.
