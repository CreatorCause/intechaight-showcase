# INTECHAIGHT V2 — Security Engineering Summary (Public Review)

- **Role Hierarchy & Tenant Isolation:** Multi-organization tenant boundaries isolate every asset, job, investigation, and webhook. Strictly enforces `OWNER` boundaries so lower administrative roles (`ADMIN`) cannot promote members to `OWNER` or drop owners.
- **Scoped API Keys & CORS:** Keys prohibit wildcards (`*`), inherit an explicit issuer/configured role cap (`max_role`), store only hashed credentials, and integrate safely with CORS (`X-API-Key`).
- **Keyring & Asymmetric Signatures:** Versioned `HmacKeyRing` fails closed outside development when secrets are unset while supporting historical key verification. Ed25519 signing keys support PKCS8 encryption at rest with `0o600` file permissions.
- **SSRF & Redirect Defense:** Webhook dispatching resolves and validates target IPs at connect time, pins validated socket targets directly, blocks loopback/private/metadata IP ranges, disables 3xx redirects, and signs outbound payloads with timestamped `HMAC-SHA256`.
- **Human-in-the-Loop Consequential Actions:** Automated agent proposals require explicit human approval before creating investigations or drafting takedown records.
