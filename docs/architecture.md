# CETO AL MODE architecture

## 1. Runtime flow

1. Capture the user's spoken request.
2. Transcribe speech to an internal text representation.
3. Classify the task and required modalities/tools.
4. Send the task to Muse Spark 1.3 as the planned primary coordinator.
5. Route specialist sub-tasks to enabled model/agent adapters from the registry.
6. Validate tool arguments and results; preserve source and capability metadata.
7. Merge the verified specialist outputs into one answer.
8. Speak the final answer through text-to-speech.

The voice-first interface does not prevent internal transcripts or structured tool payloads.

## 2. Integration adapter contract

Every live integration should implement a common adapter with:
- provider/model identity and declared capabilities;
- availability and credential checks;
- input/output schema validation;
- timeout and retry policy;
- usage/cost reporting where the provider exposes it;
- explicit error states (unavailable, unauthorized, rate-limited, invalid response);
- provenance attached to each returned result.

A registry entry marked `planned_not_connected` must never be treated as a live model. Hardware categories and research organizations require separate feasibility work and are not automatically callable model APIs.

## 3. Multi-agent coordination

- The primary coordinator decomposes the task.
- Specialists receive only the minimum required context.
- Tool execution is permission-gated.
- Conflicting results are compared; uncertainty is surfaced rather than silently resolved.
- The coordinator produces one final response and keeps the voice interface consistent.

## 4. BR accounting

The BR numbers are an internal design allocation, not provider billing units:
- specialist pool: 50 × 10 BR = 500 BR;
- primary Muse Spark 1.3: 999,500 BR;
- total: 1,000,000 BR.

Do not use BR allocations to estimate API pricing, rate limits, latency, or actual compute consumption.

## 5. Build stages

1. Validate the JSON configuration and allocation arithmetic.
2. Implement the voice input/output shell.
3. Implement the router and common adapter interface.
4. Connect only providers for which supported endpoints and credentials are available.
5. Add evaluation tests for routing, transcription, tool use, refusal behavior, and result merging.
6. Add monitoring for failures, latency, and real provider usage/cost.
7. Test the separation boundary so CETO AL MODE cannot read or mutate ZLATKO AL MODE configuration.

## 6. Acceptance checks

- Exactly 50 specialist slots are present, each allocated 10 BR.
- The specialist pool sums to 500 BR.
- Muse Spark 1.3 receives the planned 999,500 BR.
- Total planned allocation equals 1,000,000 BR.
- Slot 28 remains reserved until a model is supplied.
- Voice-only product mode is enabled.
- No secrets are stored in the repository.
- No integration is described as live until it has passed a real connection test.
