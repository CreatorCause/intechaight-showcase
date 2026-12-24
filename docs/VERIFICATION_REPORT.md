# INTECHAIGHT V2 — Verification Report Summary

| Suite / Audit Target | Execution Mode | Verified Result |
| :--- | :--- | :--- |
| **Static Analysis (Ruff)** | Syntax, undefined/unused symbols, bugbear & exception-chaining checks | **All checks passed** |
| **Python Test Suite** | Isolated temp DB (`0001..0004` Alembic migrations), CPU ML inference, mocked RPC/webhook HTTP | **72 / 72 Passing** (`0` fail, `0` skip) |
| **Frontend TypeScript & Vitest** | `tsc -b --noEmit`, React Testing Library specs (`mock fetch`), Vite build | **`0` TS errors; `7 / 7` Vitest Passing** |
| **PostgreSQL 18 Cluster** | Live PG18 dump backup, `0001..0004` upgrade & downgrade reversibility, `alembic check`, 4-worker `FOR UPDATE SKIP LOCKED` | **0 schema drift; 12 / 12 unique worker claims** |
| **Live Browser E2E (Chrome)** | Headless Chromium via Playwright against compiled bundle + live FastAPI backend | **0 unexpected console/page errors** |

## Documented Boundaries & Limitations
- Smart contract `.sol` source includes v2 batch/transfer methods while the compiled ABI / testnet deployment verified in CI remains v1; runtime capability inspection discloses this boundary cleanly without advertising nonfunctional on-chain actions.
- Frequency-domain watermarking (`DWT-DCT-SVD v4` / `DCT-HVS v3`) survives lossless PNG, JPEG Q90/Q75, moderate scaling, and partial cropping via spatial tiling, and honestly reports non-recovery under unaligned 90-degree geometric rotation.
