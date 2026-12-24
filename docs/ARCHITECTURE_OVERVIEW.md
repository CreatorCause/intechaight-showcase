# INTECHAIGHT V2 — Architecture Overview (Sanitized Public Summary)

## System Topology
```text
React 18 + Vite UI  <--->  FastAPI (/api/v1, Cookie+CSRF / Scoped API Key)  <--->  PostgreSQL 18 (103 Tables)
                                      |                                                    ^
                                      v                                                    |
                         LocalStorageAdapter (UUID keys)           Worker Runner (SKIP LOCKED + Cron Ticks)
                                      |                                                    |
                                      +---> AI / Watermark / Forensic Engines -------------+
                                      +---> Blockchain Provider Adapter (ZKsync Era Sepolia)
```

## Key Design Decisions
1. **Modular Monolith:** Avoids distributed microservice overhead while separating API routing, Pydantic schemas, domain services, repositories, worker execution, and core math engines cleanly.
2. **Persisted Asset Identity Graph:** Models originals, protected versions, watermarked derivatives, similarity comparisons, rights claims, licenses, investigations, and signed evidence packages distinctly without merging heterogeneous signals into a single misleading ownership score.
3. **Resource-Bounded Local ML:** Lazy initialization and unloading preserve memory headroom within an 8 GB RAM host budget without GPU requirements.
