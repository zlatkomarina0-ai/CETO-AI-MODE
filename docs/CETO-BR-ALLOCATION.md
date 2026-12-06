# CETO AI MODE — BR allocation plan

Version: 2026-12-06. This is the user-defined logical allocation plan for CETO AI MODE.

## Allocation
- Positions 1–50: 50 support positions, each planned to select 10 suitable top models/tools.
- Support BR total: 500.
- Position 21 OpenAI / GPT: 19 BR.
- Position 22 Anthropic / Claude: 1 BR.
- All other support positions: 10 BR each.
- Position 28 is Mistral AI / Mistral, restored because it was skipped in the user's numbered list.
- Position 51 Muse Spark 1.3: 999,500 BR.
- Grand total: 1,000,000 BR.

The arithmetic is 47 positions × 10 BR + 19 BR + 1 BR = 490 BR for the explicitly listed entries excluding the omitted position 28; adding position 28 at 10 BR gives 500 support BR. Adding the 999,500 BR master position gives 1,000,000 BR.

## Meaning and implementation status
BR is a logical architecture weight, not money, API credits, compute, model quality, or a live connection. The 10 model slots per support position express the target design. The exact top-10 models for each position still need to be selected and validated against actual capabilities, availability, license, hardware and cost. The allocation code does not call providers. PLUTON CODE keeps outbound calls and provider calls disabled, and the cost ceiling remains zero. No model is reported as connected unless a future real integration test verifies it.

CETO AI MODE remains the sole final decision authority. Muse Spark 1.3 is the designated high-weight master position in this plan; this does not mean it has been technically connected or that it overrides CETO's policy gate.

## Local API
- `GET /api/ceto-allocation` returns all 50 support positions, the master position, BR totals and policy status.
- The local control center shows a BR allocation panel and can expand the 50 support positions plus position 51.
