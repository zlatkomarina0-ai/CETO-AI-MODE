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
