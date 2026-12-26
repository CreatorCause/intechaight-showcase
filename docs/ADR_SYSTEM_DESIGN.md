# INTECHAIGHT V2 — Architecture Decision Records (`ADR-001` .. `ADR-006`)

## ADR-001: Modular Monolith over Distributed Microservices
- **Decision:** Structure backend API, domain services, PostgreSQL persistence, storage adapter, and worker execution as a single cohesive modular monolith with strict package boundaries (`api -> services -> repositories/core -> models`).
- **Context:** Target development hardware is a commodity Windows Intel i5 laptop with `8 GB RAM` (`7.65 GB` usable) and `$0/mo` cloud budget.
- **Rejected Alternative:** Separate FastAPI microservices per domain (Auth, Assets, Similarity, Forensics, Blockchain) over HTTP/gRPC.
- **Consequences:** Eliminates cross-service serialization overhead, distributed transaction sagas, and duplicate Python/PyTorch RSS footprints while maintaining clean service seams if extraction is ever justified.

## ADR-002: PostgreSQL `FOR UPDATE SKIP LOCKED` Queue vs. Celery / Redis
- **Decision:** Implement background job queuing directly inside PostgreSQL `analysis_jobs` (`worker_concurrency=1`) using atomic `SELECT ... FOR UPDATE SKIP LOCKED`, explicit leases (`lease_expires_at`), heartbeats, idempotency keys, and scheduled ticks (`run_scheduled_ticks`).
- **Rejected Alternative:** Running Redis + Celery + Beat alongside PostgreSQL and CPU PyTorch.
- **Consequences:** Zero extra broker RAM/port surface, transactional enqueue-with-audit atomicity, deterministic dead-letter recovery, and verified `12/12` disjoint multi-worker row claims under live PostgreSQL 18.7 contention.

## ADR-003: Epistemic Separation of Verification Dimensions
- **Decision:** Store and surface Cryptographic Digests, Signatures, Watermark Extraction, Perceptual/Deep/Geometric Similarity, Blockchain TX States, and Rights Documentation independently.
- **Rejected Alternative:** Computing a single weighted "Authenticity / Copyright Ownership %" score.
- **Consequences:** Prevents statistical image similarity or blockchain timestamps from misleadingly masquerading as legal ownership proof.

## ADR-004: Off-DB PKCS8 `Ed25519`, Versioned `HmacKeyRing`, and `ProtectionManifest.asset_version_id`
- **Decision:** Store `Ed25519` signing keys on the filesystem (`0o600` PKCS8 with optional `key_encryption_secret`) outside SQL rows, enforce fail-closed rotated `HmacKeyRing` secrets, and foreign-key bind every `ProtectionManifest` to the exact `AssetVersion` it protects.
- **Consequences:** Generating newer protected versions never breaks verification of previously issued manifests (`DEF-009`), rotated HMAC keys retain historical signature validity (`DEF-003`), and DB dumps never leak asymmetric signing keys.

## ADR-005: Canonical Leaf Digest + Honest `/blockchain/capabilities` ABI Introspection
- **Decision:** Unify `register_asset()` and Merkle batch leaves onto one `canonical_asset_hashes()` helper, and compare live compiled v1 ABI artifacts against v2 `.sol` source in `/api/v1/blockchain/capabilities`.
- **Consequences:** Fixes Merkle-vs-single-registration leaf divergence (`DEF-008`) and prevents React UI from falsely advertising uncompiled v2 on-chain calls (`DEF-007`).

## ADR-006: Socket-Pinned TOCTOU-Free Webhook SSRF Defense (`_PinnedHTTPSConnection`)
- **Decision:** Resolve DNS upfront, reject loopback/private/link-local/reserved IPs, pin the validated IP directly onto the TCP/TLS socket (`HTTPSConnection` preserving TLS SNI `Host`), disable HTTP `3xx` redirects, bound response reads, and sign webhook envelopes (`X-Intechaight-Signature`).
- **Rejected Alternative:** Validating `socket.getaddrinfo()` before passing the raw hostname back to `urllib` / `httpx`.
- **Consequences:** Eliminates DNS-rebinding Time-of-Check-to-Time-of-Use (TOCTOU) and redirect-based internal SSRF bypasses (`DEF-006`).
