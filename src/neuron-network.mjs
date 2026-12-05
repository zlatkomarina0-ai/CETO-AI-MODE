/**
 * CETO's 10,000-neuron local computational scaffold.
 *
 * This is a deterministic, inspectable graph simulation—not a trained neural
 * network and not 10,000 independent AI agents. It runs locally without APIs.
 */
export const NEURON_COUNT = 10_000;
export const CONNECTIONS_PER_NEURON = 8;
const GROUPS = ["input", "analysis", "planning", "code", "safety", "memory", "quality", "decision"];

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function nextRand(x) {
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  return x >>> 0;
}
function neuronGroup(id) {
  return GROUPS[id % GROUPS.length];
}
function linksFor(id) {
  const links = [];
  let seed = (id + 1) * 2654435761 >>> 0;
  for (let j = 0; j < CONNECTIONS_PER_NEURON; j++) {
    seed = nextRand(seed || 1);
    const target = seed % NEURON_COUNT;
    const weight = ((seed >>> 8) % 1001) / 1000;
    if (target !== id) links.push({ to: target, weight });
  }
  return links;
}

export function getNeuronNetworkSummary() {
  const groupCounts = Object.fromEntries(GROUPS.map(group => [group, 0]));
  for (let id = 0; id < NEURON_COUNT; id++) groupCounts[neuronGroup(id)]++;
  return {
    name: "CETO unified local neuron graph",
    neuronCount: NEURON_COUNT,
    connectionsPerNeuronTarget: CONNECTIONS_PER_NEURON,
    estimatedDirectedConnections: NEURON_COUNT * CONNECTIONS_PER_NEURON,
    groupCounts,
    mode: "deterministic-local-simulation",
    trainedModel: false,
    externalCalls: false,
    costCeiling: 0,
    singleDecisionAuthority: "CETO AI MODE"
  };
}

/**
 * Activate a small sparse set from task text and spread signal through two
 * graph hops. Output is a routing/inspection signal, not an AI-generated answer.
 */
export function activateNeuronNetwork(textInput, { topK = 12 } = {}) {
  const text = String(textInput ?? "").trim();
  if (!text) throw new Error("Neuron activation requires non-empty input.");
  const safeTopK = Math.max(1, Math.min(50, Number.isFinite(topK) ? Math.floor(topK) : 12));
  const seed = hash(text);
  const activation = new Map();
  const seededIds = [];
  for (let i = 0; i < 16; i++) {
    const id = nextRand((seed + i * 2246822519) >>> 0) % NEURON_COUNT;
    seededIds.push(id);
    activation.set(id, Math.max(activation.get(id) ?? 0, 1));
  }
  const candidates = new Map(activation);
  for (const [id, value] of activation) {
    for (const edge of linksFor(id)) {
      const score = value * edge.weight * 0.65;
      if (score > (candidates.get(edge.to) ?? 0)) candidates.set(edge.to, score);
    }
  }
  for (const [id, value] of [...candidates.entries()]) {
    if (value < 0.2) continue;
    for (const edge of linksFor(id)) {
      const score = value * edge.weight * 0.35;
      if (score > (candidates.get(edge.to) ?? 0)) candidates.set(edge.to, score);
    }
  }
  const top = [...candidates.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, safeTopK)
    .map(([id, score]) => ({ id, group: neuronGroup(id), activation: Number(score.toFixed(4)) }));
  const groupScores = Object.fromEntries(GROUPS.map(group => [group, 0]));
  for (const [id, score] of candidates) groupScores[neuronGroup(id)] += score;
  return {
    network: "CETO AI MODE",
    simulated: true,
    trainedModel: false,
    externalCallMade: false,
    inputHash: seed.toString(16).padStart(8, "0"),
    seededNeurons: seededIds.length,
    activatedNeuronCount: candidates.size,
    topNeurons: top,
    groupScores,
    finalDecisionAuthority: "CETO AI MODE"
  };
}
