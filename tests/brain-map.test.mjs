import test from "node:test";
import assert from "node:assert/strict";
import { BRAIN_MAP, getBrainMap } from "../src/brain-map.mjs";

test("CETO is the sole final authority in the brain map", () => {
  assert.equal(BRAIN_MAP.name, "CETO AI MODE");
  assert.equal(BRAIN_MAP.authority, "sole-final-decision-maker");
  assert.ok(BRAIN_MAP.invariants.some(x => x.includes("Only CETO AI MODE")));
});
test("all four AS, Joker and Dame modules are registered as planned", () => {
  const ids = new Set(BRAIN_MAP.modules.map(x => x.id));
  for (const id of ["as-pik","as-tref","as-karo","as-herc","joker-1","joker-2","joker-3","joker-4","pikova-dama","trefova-dama","karirana-dama","hercova-dama"]) assert.ok(ids.has(id), id);
  assert.ok(BRAIN_MAP.modules.every(x => x.status === "planned" && x.finalAuthority === false));
});
test("brain map API data is a defensive copy", () => {
  const copy = getBrainMap();
  copy.modules.pop();
  assert.equal(getBrainMap().modules.length, 12);
});
