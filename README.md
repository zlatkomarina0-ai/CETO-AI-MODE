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

## Firm and model-slot architecture

CETO defines 10 logical categories, each with 5 levels and 1,000 logical firms per level: 50,000 firms total. Each firm has 100 planned model slots, for 5,000,000 slots. Duplicate model selections are allowed, so slots do not imply 5,000,000 unique models. Each firm carries a vote weight of 0.002, giving a total weight of 100 across 50,000 firms. The two Code AI Agent categories are kept separate because both were specified in the design.

This registry is generated as metadata and individual firm records on demand; it does not allocate five million model objects or claim provider integrations. A curated model-candidate catalog is now included, and the API can deterministically assign 100 candidate slots to a logical firm with duplicates allowed. These are candidate assignments only: no model is connected or executed, and no hosted API is assumed free. Model licenses, current availability, hardware requirements, and provider prices must be checked before live integration. All external calls stay disabled by default.

The five levels progressively expand tool access and workflow complexity; they do not define agent type. AI Agent and AI Code Agent remain distinct types and can exist at every level. Level 1 is basic, Level 2 standard, Level 3 specialist, Level 4 advanced verification/coordination, and Level 5 cross-level orchestration. All levels remain subordinate to CETO; none can make the final decision. Tool profiles are planned permissions, not proof that every tool is installed. External network calls remain disabled. See `docs/LEVELS-AND-TOOLS.md`.

API: `GET /api/levels`, `GET /api/levels/:levelNumber`, `GET /api/firm-network`, `GET /api/model-catalog`, `GET /api/firms/:categoryId/levels/:level/firms/:firmNumber`, and `GET /api/firms/:categoryId/levels/:level/firms/:firmNumber/models`.

## BR allocation plan

The local control center now exposes `GET /api/ceto-allocation` for the 51-position allocation: 50 support positions total 500 BR, with OpenAI/GPT at 19 BR and Anthropic/Claude at 1 BR; position 51, Muse Spark 1.3, carries 999,500 BR. Each support position has 10 planned model slots. The total is 1,000,000 BR. BR is a logical allocation weight, not money or compute. The exact top-10 selections are still a plan, and all provider calls remain disabled by PLUTON CODE. See `docs/CETO-BR-ALLOCATION.md`.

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
