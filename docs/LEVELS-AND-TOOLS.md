# CETO AI MODE — Five Levels and Tool Access

The five levels describe **tool breadth, permissions, and workflow complexity**. They do not define the agent type. An AI Agent and an AI Code Agent are distinct agent types and may both exist at any level, with different domain-specific tools.

| Level | Tool tier | Intended role | Example capabilities |
|---|---|---|---|
| Level 1 | Basic | Narrow, single-step execution | Read provided input, local search, classification, calculator |
| Level 2 | Standard | Multi-step analysis | Document parsing, structured-data reading, compare provided sources |
| Level 3 | Specialist | Controlled specialist work | Sandboxed code execution, unit tests, schema validation, simulation |
| Level 4 | Advanced | Coordination and verification | Parallel review coordination, contradiction detection, audit inspection, budget monitoring |
| Level 5 | Orchestrator | Cross-level coordination | Task routing, global consistency checks, risk review, decision-dossier assembly |

## Non-negotiable authority boundaries

- All five levels are subordinate to the central CETO AI MODE brain.
- No level can approve or record the final decision. It submits findings and recommendations to CETO.
- Higher levels may coordinate more work, but they do not bypass PLUTON CODE or safety policy.
- Tool profiles are capability definitions, not proof that a tool or external service is installed.
- External network access and provider API calls remain disabled; the configured cost ceiling remains zero.
- Code execution, where allowed in the profile, is sandbox-only and must be implemented and secured before use.
- Tool call and delegation limits are policy defaults for the planned architecture, not proof of a production enforcement sandbox.

## Keep these dimensions separate

1. **Category/type:** what the agent specializes in (for example, Chat + Tools, Code Agent, Industrial Robot, or Autonomous Vehicles).
2. **Level:** how broad its permitted tools and workflow authority are.
3. **Model slots:** 100 logical model positions assigned to each firm; duplicates are permitted.
4. **Runtime instances:** actual processes running models. These are not created just by declaring logical positions.

API endpoints: `GET /api/levels`, `GET /api/levels/:levelNumber`, and `GET /api/firm-network`.
