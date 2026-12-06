import test from "node:test";
import assert from "node:assert/strict";
import { CETO_BR_POSITIONS, CETO_MASTER_POSITION, getCetoAllocation } from "../src/ceto-allocation.mjs";

test("CETO allocation contains 50 support positions and 10 planned model slots each", () => {
  assert.equal(CETO_BR_POSITIONS.length, 50);
  assert.ok(CETO_BR_POSITIONS.every(row => row.plannedModelSlots === 10));
  assert.equal(CETO_BR_POSITIONS[20].br, 19);
  assert.equal(CETO_BR_POSITIONS[21].br, 1);
  assert.equal(CETO_BR_POSITIONS[27].name, "Mistral AI / Mistral");
});
test("CETO BR arithmetic totals exactly one million", () => {
  const plan = getCetoAllocation();
  assert.equal(plan.supportBR, 500);
  assert.equal(CETO_MASTER_POSITION.br, 999500);
  assert.equal(plan.totalBR, 1000000);
  assert.equal(plan.arithmeticValid, true);
});
test("allocation does not claim real provider connections or enable calls", () => {
  const plan = getCetoAllocation();
  assert.equal(plan.policy.externalCallsEnabled, false);
  assert.equal(plan.policy.providerConnectionsVerified, 0);
  assert.ok(plan.positions.every(row => row.status === "planned-not-connected"));
});
