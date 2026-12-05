# CETO AI MODE

A separate, local-first control center for the CETO AI MODE architecture.

## Roles
- **CETO AI MODE** — central coordinator and sole final decision authority.
- **AL Agent** — logical role for analysis and planning; not connected to a real model yet.
- **AL Code Agent** — logical coding role; not connected to GitHub Code Agent or any external coding model yet.
- **PLUTON CODE** — local policy gate, task routing, and audit trail.

## Safety defaults
- External network calls: disabled.
- Provider calls: disabled.
- Cost ceiling: 0.
- No API keys in browser code.
- No paid fallback.
- A component is only reported as connected after a real integration test.

CETO is one unified local brain with a deterministic graph simulation of **10,000 logical neurons** and approximately 80,000 target directed connections. The neurons are computational units in the graph, not 10,000 separate AI agents and not a trained neural model. AL Agent and AL Code Agent are internal capabilities of this same brain. AS, JOKER and DAMA are subordinate specialist functions, never separate final authorities.

## Run locally
Requires Node.js 22 or later.

```sh
npm test
npm run check
npm start
```

Open http://127.0.0.1:8787. The local server stores tasks in `data/brain-state.json`. Keep it local; it is not hardened for public multi-user deployment.

## Important hosting distinction
GitHub Pages can host the static UI, but it cannot run this Node server or persist its local JSON state. A hosted API and durable database must be configured separately.

## Existing project protection
This repository is separate from `ZM-AL-MODE`. Do not make changes to the old repository as part of this project.
