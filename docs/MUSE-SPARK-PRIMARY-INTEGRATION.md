# Muse Spark 1.3 as CETO's Primary Brain

## Goal

Treat Muse Spark 1.3 as the preferred primary model for CETO AL MODE, based on the owner's hands-on evaluation, while preserving the hard requirement that the system incur **zero provider/API cost**.

## Evidence and status

- Owner-reported evaluation: 50 tasks, including difficult riddles; completion in about 30 minutes including pauses for user messages. The owner reports high accuracy and first-attempt solutions. These results are user-reported and have not been independently reproduced in this repository.
- The existing registry already names Muse Spark 1.3 as the planned primary model and assigns it 999,500 internal BR.
- BR is an internal planning unit, **not** API credits, compute, or a promise of free usage.
- Current runtime configuration says live provider connections are disabled. Do not represent the model as connected until an actual end-to-end test passes.

## Important access distinction

Using Muse Spark through the Meta AI consumer interface is not the same as having a supported API endpoint for an application. Meta's official Model API documentation lists `muse-spark-1.3`, but describes API access as pay-as-you-go. Therefore, do not wire CETO to the paid API while the zero-cost requirement remains in force.

Official documentation:
- https://dev.meta.ai/docs/muse-spark
- https://dev.meta.ai/docs/overview

## Implementation gates

1. **Keep CETO isolated.** Do not read, change, or share secrets or runtime state with ZLATKO AL MODE.
2. **Preserve the existing configuration.** Do not delete agents, model slots, or files merely because they are not currently connected. Remove components only after checking references and preserving a backup.
3. **Verify a zero-cost path.** Accept only a provider-supported free API tier or another integration method that Meta explicitly permits and that has no usage charge. Do not bypass authentication, quotas, or access controls; do not extract private session tokens or depend on brittle scraping of the consumer UI.
4. **Implement an adapter only after Gate 3 passes.** It must declare provider/model identity, check availability and credentials, validate inputs/outputs, handle timeouts/rate limits, record provenance, and report costs.
5. **Run an end-to-end smoke test.** Send a known test prompt through CETO, receive the response from the actual model, log latency and status, and verify that no paid request was made.
6. **Evaluate before scaling.** Store the 50-task benchmark, expected answers, actual outputs, latency, and pass/fail criteria. Report accuracy from checked results rather than estimates.
7. **Keep status truthful.** Until these checks pass, status remains `planned_not_connected`; a UI label or registry entry is not proof of a live integration.

## Acceptance criteria

- CETO remains separate from ZLATKO AL MODE.
- No paid API call is made.
- Muse Spark 1.3 is only labelled live after a successful end-to-end connection test.
- The benchmark can be rerun and each task's outcome can be audited.
- Failures are surfaced clearly; the system never claims a task or integration succeeded without evidence.
