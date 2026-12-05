import test from "node:test";
import assert from "node:assert/strict";
import { activateNeuronNetwork, getNeuronNetworkSummary, NEURON_COUNT, CONNECTIONS_PER_NEURON } from "../src/neuron-network.mjs";

test("CETO unified graph represents exactly 10,000 logical neurons", () => {
  const summary = getNeuronNetworkSummary();
  assert.equal(NEURON_COUNT, 10_000);
  assert.equal(summary.neuronCount, 10_000);
  assert.equal(summary.estimatedDirectedConnections, 80_000);
  assert.equal(CONNECTIONS_PER_NEURON, 8);
  assert.equal(summary.singleDecisionAuthority, "CETO AI MODE");
  assert.equal(summary.externalCalls, false);
});

test("same input produces deterministic local activation with no provider call", () => {
  const a = activateNeuronNetwork("Build the CETO brain");
  const b = activateNeuronNetwork("Build the CETO brain");
  assert.deepEqual(a, b);
  assert.equal(a.externalCallMade, false);
  assert.equal(a.trainedModel, false);
  assert.ok(a.activatedNeuronCount >= 16);
  assert.ok(a.topNeurons.length <= 12);
});

test("empty input is rejected and topK is bounded", () => {
  assert.throws(() => activateNeuronNetwork("  "), /non-empty input/);
  assert.equal(activateNeuronNetwork("test", { topK: 500 }).topNeurons.length, 50);
});
