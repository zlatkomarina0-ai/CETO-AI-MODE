import test from "node:test";
import assert from "node:assert/strict";
import { getAllLevelToolProfiles, getLevelToolProfile } from "../src/level-tool-profiles.mjs";
import { getFirmRecord, getFirmNetworkSummary } from "../src/firm-network.mjs";

test("five levels progressively expand tools and workflow authority", () => {
  const levels = getAllLevelToolProfiles();
  assert.equal(levels.length, 5);
  assert.deepEqual(levels.map(level => level.levelNumber), [1, 2, 3, 4, 5]);
  assert.deepEqual(levels.map(level => level.toolTier), ["basic", "standard", "specialist", "advanced", "orchestrator"]);
  assert.equal(levels.every(level => level.permissions.approveFinalDecision === false), true);
  assert.equal(levels.every(level => level.permissions.externalNetwork === false), true);
  assert.ok(levels[1].capabilities.includes("all-level-1"));
  assert.ok(levels[2].capabilities.includes("all-level-2"));
  assert.ok(levels[3].capabilities.includes("all-level-3"));
  assert.ok(levels[4].capabilities.includes("all-level-4"));
});

test("agent category and tool level are separate dimensions", () => {
  const codeFirm = getFirmRecord("code-agent", 1, 1);
  const generalFirm = getFirmRecord("general-agent", 1, 1);
  assert.equal(codeFirm.level, generalFirm.level);
  assert.equal(codeFirm.categoryId, "code-agent");
  assert.equal(generalFirm.categoryId, "general-agent");
  assert.equal(codeFirm.toolProfile.toolTier, "basic");
  assert.equal(getFirmRecord("code-agent", 5, 1).toolProfile.toolTier, "orchestrator");
});

test("level profile validation rejects invalid levels", () => {
  assert.throws(() => getLevelToolProfile(0), /Level/i);
  assert.throws(() => getLevelToolProfile(6), /Level/i);
});

test("network summary exposes tool tiers at all five levels", () => {
  const summary = getFirmNetworkSummary();
  assert.equal(summary.categories.length, 10);
  for (const category of summary.categories) {
    assert.equal(category.levels.length, 5);
    assert.ok(category.levels.every(level => level.toolTier && level.capabilities.length > 0));
  }
});
