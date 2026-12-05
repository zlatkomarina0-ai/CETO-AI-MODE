import test from "node:test";
import assert from "node:assert/strict";
import { FIRM_CATEGORIES, LEVELS, MODEL_SLOTS_PER_FIRM, VOTE_WEIGHT_PER_FIRM, getFirmNetworkSummary, getFirmRecord } from "../src/firm-network.mjs";

test("CETO has ten categories and five levels per category", () => {
  assert.equal(FIRM_CATEGORIES.length, 10);
  assert.equal(LEVELS.length, 5);
});

test("CETO target is 50,000 firms and five million model slots", () => {
  const summary = getFirmNetworkSummary();
  assert.equal(summary.totalFirms, 50_000);
  assert.equal(summary.modelSlotsPerFirm, 100);
  assert.equal(summary.totalModelSlots, 5_000_000);
  assert.equal(summary.totalVoteWeight, 100);
  assert.equal(summary.voteWeightPerFirm, 0.002);
});

test("duplicate model positions are allowed but real connections are not claimed", () => {
  const summary = getFirmNetworkSummary();
  assert.equal(summary.duplicateModelSlotsAllowed, true);
  assert.equal(summary.realModelsConnected, false);
  assert.equal(summary.externalCallsEnabled, false);
  assert.equal(summary.costCeiling, 0);
});

test("one firm can be retrieved lazily with 100 model slots and one vote", () => {
  const firm = getFirmRecord("chat-tools", 1, 1);
  assert.equal(firm.id, "chat-tools-L1-0001");
  assert.equal(firm.modelSlotCount, MODEL_SLOTS_PER_FIRM);
  assert.equal(firm.voteWeight, VOTE_WEIGHT_PER_FIRM);
  assert.equal(firm.duplicateModelsAllowed, true);
});

test("unknown category and invalid firm coordinates are rejected", () => {
  assert.throws(() => getFirmRecord("missing", 1, 1), /Unknown/i);
  assert.throws(() => getFirmRecord("chat-tools", 6, 1), /Level/i);
  assert.throws(() => getFirmRecord("chat-tools", 1, 1001), /Firm number/i);
});
