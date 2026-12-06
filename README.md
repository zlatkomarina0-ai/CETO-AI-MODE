# CETO AL MODE — 1,000,000 BR Blueprint

This repository belongs to **CETO AL MODE only**. It is independent from ZLATKO AL MODE.

## Target design

- **Total budget:** 1,000,000 BR
- **Shared specialist pool:** 50 slots × 10 BR = 500 BR
- **Primary Muse Spark 1.3 allocation:** 999,500 BR
- **Interaction mode:** voice-first / voice-only at the product interface
- **Coordination:** specialist models and agents are intended to cooperate through shared tools, structured messages, and a common task router.

The BR figures are the requested internal allocation plan. They are not API credits, real-world compute units, or evidence that a provider offers a free or connected endpoint.

## Allocation arithmetic

`500 BR + 999,500 BR = 1,000,000 BR`

The supplied numbered list skips item **28**. To preserve the requested 50-slot / 500-BR total without inventing a model, slot 28 is marked **RESERVED — model not supplied**. The registry records all supplied entries and the reserved slot explicitly.

## Components

- `config/ceto-br-registry.json` — model/agent registry and BR allocations.
- `config/ceto-mode.json` — voice interface, routing, safety, and integration settings.
- `docs/architecture.md` — target architecture and implementation stages.

## Important implementation status

This commit establishes the **configuration and architecture baseline**, not working integrations to every named provider. Each provider integration must be implemented and tested separately; some entries are model families, products, research projects, or hardware categories rather than directly callable APIs. Live connections require supported endpoints, credentials, and applicable permissions.

## Voice-only behavior

The product interface is configured for voice input/output. Text may still be used internally for transcripts, tool calls, logs, and accessibility, but should not be exposed as a separate user-facing chat mode unless explicitly enabled in configuration.

## Non-negotiable separation

CETO AL MODE and ZLATKO AL MODE must not share repositories, runtime configuration, secrets, model registries, or task state by default.
