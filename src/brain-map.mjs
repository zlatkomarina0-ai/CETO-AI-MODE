import { getFirmNetworkSummary } from "./firm-network.mjs";

/** CETO AI MODE logical architecture registry.
 * These are planned roles/modules, not claims that external agents are running.
 */
export const BRAIN_MAP = Object.freeze({
  name: "CETO AI MODE",
  authority: "sole-final-decision-maker",
  policyGate: "PLUTON CODE",
  operatingMode: "single-unified-local-brain",
  logicalNeurons: 10_000,
  firmNetwork: getFirmNetworkSummary(),
  trainedNeuralModel: false,
  externalCalls: false,
  costCeiling: 0,
  layers: [
    { id: "central", name: "CETO AI MODE", purpose: "One unified 10,000-neuron local graph; orchestration, task arbitration and sole final decision", status: "implemented-local-simulation" },
    { id: "pluton", name: "PLUTON CODE", purpose: "Policy gate, allowlist, zero-cost guard, routing controls and audit", status: "implemented-local" },
    { id: "core-roles", name: "AL Agent / AL Code Agent", purpose: "Internal analysis and coding capabilities within the same CETO brain; subordinate findings only", status: "internal-logical-capabilities" },
    { id: "suits", name: "AS PIK / AS TREF / AS KARO / AS HERC", purpose: "Four planned specialist coordination domains", status: "planned" },
    { id: "jokers", name: "JOKER 1 / JOKER 2 / JOKER 3 / JOKER 4", purpose: "Four planned orchestration and project execution domains", status: "planned" },
    { id: "queens", name: "PIKOVA DAMA / TREFOVA DAMA / KARIRANA DAMA / HERCOVA DAMA", purpose: "Planned governance, protection, quality and visual-interface domains", status: "planned" }
  ],
  modules: [
    { id: "as-pik", name: "AS PIK", status: "planned", finalAuthority: false },
    { id: "as-tref", name: "AS TREF", status: "planned", finalAuthority: false },
    { id: "as-karo", name: "AS KARO", status: "planned", finalAuthority: false },
    { id: "as-herc", name: "AS HERC", status: "planned", finalAuthority: false },
    { id: "joker-1", name: "JOKER 1", status: "planned", finalAuthority: false },
    { id: "joker-2", name: "JOKER 2", status: "planned", finalAuthority: false },
    { id: "joker-3", name: "JOKER 3", status: "planned", finalAuthority: false },
    { id: "joker-4", name: "JOKER 4", status: "planned", finalAuthority: false },
    { id: "pikova-dama", name: "PIKOVA DAMA", status: "planned", finalAuthority: false },
    { id: "trefova-dama", name: "TREFOVA DAMA", status: "planned", finalAuthority: false },
    { id: "karirana-dama", name: "KARIRANA DAMA", status: "planned", finalAuthority: false },
    { id: "hercova-dama", name: "HERCOVA DAMA", status: "planned", finalAuthority: false }
  ],
  invariants: [
    "Only CETO AI MODE may record a final decision.",
    "PLUTON CODE may block a task but cannot become final authority.",
    "Subordinate modules return findings, not final decisions.",
    "No provider or outbound network calls while the policy is disabled.",
    "The 10,000 neurons are a deterministic local graph simulation, not a trained neural model.",
    "AS, JOKER and DAMA names are internal planned specialist functions, not separate final authorities.",
    "Planned module counts do not imply active agents or connected services.",
    "The 50,000 firms and 5,000,000 model slots are logical target capacity; they are not live integrations.",
    "Each logical firm has a vote weight of 0.002, totaling 100 across 50,000 firms."
  ]
});
export function getBrainMap() {
  return JSON.parse(JSON.stringify(BRAIN_MAP));
}
