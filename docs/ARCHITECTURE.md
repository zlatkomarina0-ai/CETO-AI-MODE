# CETO AI MODE — Architecture

CETO AI MODE is the only final decision authority. AL Agent and AL Code Agent are subordinate logical roles that can provide findings. PLUTON CODE enforces the allowlist, tracks policy and records audit events. No subordinate role can directly finalize a task.

## Default policy
- Outbound network: disabled.
- Provider calls: disabled.
- Cost ceiling: zero.
- No API keys in the frontend.
- No paid fallback.

CETO is organized as one unified brain with a deterministic local graph of exactly 10,000 logical neurons and 80,000 target directed connections (8 per neuron). Task text activates a sparse subset and spreads signals through two local graph hops. This is a real executable graph simulation, but it is not a trained neural network and does not generate human-level reasoning. It uses no external API and has a zero-cost ceiling. AL Agent and AL Code Agent are internal capabilities of the same brain, not independent main brains.

## Planned brain modules
The local brain map is exposed at `GET /api/brain-map` and shown in the control center. It registers:
- **AS PIK, AS TREF, AS KARO, AS HERC**
- **JOKER 1, JOKER 2, JOKER 3, JOKER 4**
- **PIKOVA DAMA, TREFOVA DAMA, KARIRANA DAMA, HERCOVA DAMA**

These are subordinate specialist functions under one CETO brain, not separate brains or final authorities. Their named modules remain planned; CETO retains final authority. PLUTON CODE is the local policy gate.


## Firm registry and model slots
CETO defines 10 categories × 5 levels × 1,000 firms per level = 50,000 logical firms. Each firm has 100 model slots, giving 5,000,000 planned model slots. Duplicate model placements are permitted; repeated slots do not create unique models or additional provider capacity. Every firm has equal weight 0.002, summing to 100 across the 50,000 firms. The two Code AI Agent categories remain separate because both were present in the requested specification.

The registry is generated lazily. It exposes summaries and one firm record on demand rather than materializing five million objects. No external providers are connected, and the zero-cost / no-network policy remains in force.


## Five levels and tool access
The five levels represent progressively broader tool sets and workflow complexity, not five different agent types. AI Agent and AI Code Agent are distinct types and can appear at any level with different domain-specific tools. Level 1 is basic execution; Level 2 adds multi-step analysis; Level 3 adds specialist tools and sandbox-only testing; Level 4 adds coordination and independent verification; Level 5 adds cross-level orchestration. No level can finalize a decision. These are planned capability profiles; tool installation and sandbox enforcement must be verified before enabling them. Network and provider calls remain disabled.

See `docs/LEVELS-AND-TOOLS.md`; profiles are exposed through `GET /api/levels` and `GET /api/levels/:levelNumber`.

## Model candidate catalog
`src/model-catalog.mjs` stores a curated candidate list with publisher, family, stated license notes, purpose, and access classification. The selection function assigns exactly 100 deterministic candidate positions for a given firm, allowing repeats. It generates only the requested firm's 100 positions, rather than materializing five million objects. This is a planning catalog, not a live provider inventory: `verifiedForLiveUse` is false, no provider is connected, and a hosted API is never presumed free. Verify the exact model release, license, hardware fit, and API pricing before any integration. The selection code performs no network calls.

Endpoints: `GET /api/model-catalog` and `GET /api/firms/:categoryId/levels/:level/firms/:firmNumber/models`.
