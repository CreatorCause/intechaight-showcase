# INTECHAIGHT V2 — Security Design, STRIDE Controls &amp; Remediated Findings

## 1. STRIDE Threat Control Summary

| Threat Category | Attack Surface | Implemented Defense | Defect Reference |
| :--- | :--- | :--- | :--- |
| **Elevation of Privilege** | Admin promoting self/others to `OWNER` or issuing `*` API keys | Strictly gated `OWNER` invite/promotion/demotion/removal via `role_rank`; rejected `*` scopes and pinned `ApiKey.max_role <= creator_role` | `DEF-001`, `DEF-002` |
| **Spoofing / Forgery** | Hardcoded HMAC secret or reset token returned in default dev mode | Removed hardcoded fallback secrets via fail-closed versioned `HmacKeyRing`; defaulted `INTECHAIGHT_ENV="production"` &amp; gated dev reset token | `DEF-003`, `DEF-004` |
| **Information Disclosure** | Cleartext DB credentials, unencrypted `Ed25519` PEMs, path traversal | Removed tracked fallback DB strings; added PKCS8 encryption + `0o600` chmod outside SQL rows; UUID storage keys &amp; magic-byte caps (`20 MB`/`40 MP`) | `DEF-005` |
| **SSRF / DNS Rebinding** | Webhook URL pointing to private IP via TOCTOU DNS switch or 3xx redirect | `_PinnedHTTPSConnection` pins validated non-private IP directly onto socket with SNI check, disables 3xx redirects, signs payloads | `DEF-006` |
| **Tampering / Version Skew** | Manifest verified against newest asset version instead of bound source version | Foreign-key bound `ProtectionManifest.asset_version_id` (`0003_phase2_integrity.py`) and matched derived downloads via byte signature | `DEF-009`, `DEF-010` |
| **Repudiation / Unattended Actions** | Autonomous agents triggering external takedowns or opening cases silently | Enforced `FORBIDDEN_AUTONOMOUS_OPERATIONS` blocklist &amp; mandatory human approval (`WAITING_FOR_APPROVAL`) before downstream mutation | `DEF-015` |
