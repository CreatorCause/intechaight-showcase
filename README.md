# INTECHAIGHT — Digital Asset Protection & Copyright Intelligence (Public Showcase)

> **Note:** To protect proprietary intellectual property, full application source code is maintained in a **Private** repository. This public showcase presents the architecture, security engineering, benchmarks, verification evidence, and recorded UI walkthrough for technical review and hiring portfolios.

## Engineering Highlights
- **Architecture:** Modular monolith (`React 18 + TypeScript + Vite` frontend, `FastAPI + SQLAlchemy 2.x + Alembic` backend, `PostgreSQL 18` 103-table schema, single-concurrency `FOR UPDATE SKIP LOCKED` background worker).
- **Hardware & Cost Design:** Runs locally on Intel i5 / 8 GB RAM (CPU inference with lazy model loading) and requires **$0/month** in mandatory paid external APIs or cloud services.
- **Computer Vision & Forensics:** Multi-orientation `pHash/dHash/wHash`, `CLIP ViT-B/32` (512-D projection), `EfficientNet-B0`, `RootSIFT + USAC_MAGSAC`, `DWT-DCT-SVD v4` & `DCT-HVS v3` watermarking with Reed-Solomon ECC & `crc16_ccitt()`, ELA, SSIM tamper maps, ORB copy-move clustering, and HVS-PGD cloaking.
- **Verification Coverage:** `72` Python regression tests passing, `7` Vitest component specs, `alembic check` zero drift on PostgreSQL 18, and headless Chrome Playwright E2E walkthrough.
