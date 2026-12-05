# CETO AI MODE — Architecture

CETO AI MODE is the only final decision authority. AL Agent and AL Code Agent are subordinate logical roles that can provide findings. PLUTON CODE enforces the allowlist, tracks policy and records audit events. No subordinate role can directly finalize a task.

## Default policy
- Outbound network: disabled.
- Provider calls: disabled.
- Cost ceiling: zero.
- No API keys in the frontend.
- No paid fallback.

The 10,000 logical firms and 50 model slots per firm represent 500,000 planned slots, not active providers or running agents. The current local pipeline is deterministic and does not call an AI model.
