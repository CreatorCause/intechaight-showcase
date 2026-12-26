# INTECHAIGHT V2 — Security Architecture & Controls

1. **Hierarchical Tenant RBAC &amp; Privilege Boundaries:** Multi-organization isolation partitions every table by `organization_id`. Non-`OWNER` actors (`ADMIN`, `EDITOR`, `ANALYST`, `INVESTIGATOR`, `VIEWER`) are strictly blocked from inviting, promoting, demoting, or removing `OWNER` accounts.
2. **Least-Privilege `X-API-Key` Scoping:** Wildcard `*` scopes are rejected at issuance; every key stores `created_by_user_id` and `max_role` (never exceeding the issuer's active organization role) and enforces explicit CORS preflight compatibility.
3. **Versioned `HmacKeyRing` &amp; `Ed25519` Isolation:** `HmacKeyRing` fails closed outside development when secrets are unconfigured while preserving rotated `hmac_key_id` verification. Asymmetric `Ed25519` PKCS8 keys live strictly on disk (`0o600`, optional `key_encryption_secret`), never inside SQL tables.
4. **Manifest-to-Version Binding:** `ProtectionManifest.asset_version_id` foreign key guarantees each manifest validates strictly against the exact PNG `AssetVersion` bytes created with it.
5. **TOCTOU-Free Webhook SSRF Defense:** `_resolve_pinned_ips()` &amp; `_PinnedHTTPSConnection` validate DNS resolutions before opening a socket to the pinned non-private IP directly with TLS SNI verification, disallow HTTP 3xx redirects, bound response reads, and sign webhook envelopes (`X-Intechaight-Signature: t=...,v1=...`).
6. **Human-Gated Consequential Actions:** Automated agents require explicit human approval before executing `open_investigation` or `draft_takedown` mutations.
