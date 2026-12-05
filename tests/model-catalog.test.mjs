import test from "node:test";
import assert from "node:assert/strict";
import { MODEL_CATALOG, getModelCatalogSummary, selectModelSlotsForFirm } from "../src/model-catalog.mjs";

test("catalog contains named candidate models without claiming live verification", () => {
  const summary = getModelCatalogSummary();
  assert.ok(summary.catalogEntries >= 25);
  assert.equal(summary.slotsPerFirm, 100);
  assert.equal(summary.liveModelsVerified, 0);
  assert.equal(summary.liveProviderConnections, 0);
  assert.equal(summary.freeHostedApiAssumed, false);
  assert.equal(MODEL_CATALOG.every(model => model.verifiedForLiveUse === false), true);
});

test("each firm gets exactly 100 deterministic model slots", () => {
  const a = selectModelSlotsForFirm("code-agent", 3, 17);
  const b = selectModelSlotsForFirm("code-agent", 3, 17);
  assert.equal(a.slots.length, 100);
  assert.equal(a.slotCount, 100);
  assert.deepEqual(a.slots, b.slots);
  assert.equal(a.modelsAreConnected, false);
  assert.equal(a.externalCallsMade, false);
});

test("selection is category-specific and duplicate positions are allowed", () => {
  const codeFirm = selectModelSlotsForFirm("code-agent", 3, 1);
  const chatFirm = selectModelSlotsForFirm("chat-tools", 1, 1);
  assert.ok(codeFirm.slots.every(slot => slot.slot >= 1 && slot.slot <= 100));
  assert.equal(codeFirm.duplicatesAllowed, true);
  assert.equal(chatFirm.slots.length, 100);
  assert.notEqual(codeFirm.categoryId, chatFirm.categoryId);
});

test("invalid model selection coordinates are rejected", () => {
  assert.throws(() => selectModelSlotsForFirm("not-a-category", 1, 1), /Unknown category/i);
  assert.throws(() => selectModelSlotsForFirm("code-agent", 6, 1), /Level/i);
  assert.throws(() => selectModelSlotsForFirm("code-agent", 1, 1001), /Firm number/i);
});
