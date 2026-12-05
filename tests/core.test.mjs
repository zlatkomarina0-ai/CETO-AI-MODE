import test from "node:test";
import assert from "node:assert/strict";
import { CONFIG, createBrainState, createTask, assignTask, addFinding, finalizeTask, coordinateTask, getIntegrationStatus, validatePlutonGuards } from "../src/core.mjs";

test("CETO uses one 10,000-neuron local brain", () => { assert.equal(CONFIG.logicalNeurons, 10000); });
test("PLUTON blocks provider calls at zero cost", () => { assert.deepEqual(validatePlutonGuards(), { passed:true, outboundBlocked:true, providerCallsBlocked:true, zeroCostCeiling:true, externalCallMade:false }); });
test("empty task title is rejected", () => { assert.throws(() => createTask(createBrainState(), { title:" " }), /title is required/i); });
test("unknown role is rejected", () => { const s=createBrainState(); const t=createTask(s,{title:"test"}); assert.throws(()=>assignTask(s,t.id,"Paid Provider"),/allowlist/i); });
test("findings cannot make final decisions", () => { const s=createBrainState(); const t=createTask(s,{title:"plan"}); assignTask(s,t.id,"AL Agent"); addFinding(s,t.id,{text:"evidence"}); assert.equal(t.finalDecision,null); });
test("only CETO can finalize and approval needs findings", () => { const s=createBrainState(); const t=createTask(s,{title:"review"}); assert.throws(()=>finalizeTask(s,t.id,{decision:"approved"}),/without recorded findings/i); assignTask(s,t.id,"PLUTON CODE"); addFinding(s,t.id,{text:"checked"}); finalizeTask(s,t.id,{decision:"approved"}); assert.equal(t.finalDecision.authority,"CETO AI MODE"); });
test("pipeline is local and waits for central decision", () => { const s=createBrainState(); const t=createTask(s,{title:"Fix API test"}); const r=coordinateTask(s,t.id); assert.equal(r.specialistRole,"AL Code Agent"); assert.equal(r.aiModelCalled,false); assert.equal(r.neuronNetworkUsed,true); assert.ok(r.activatedNeurons>=16); assert.equal(r.awaitingCentralDecision,true); });
test("integration inventory does not claim model connections", () => { const x=getIntegrationStatus(); const by=Object.fromEntries(x.components.map(c=>[c.name,c])); assert.equal(by["AL Agent"].connected,false); assert.equal(by["AL Code Agent"].connected,false); assert.equal(by["Gemini API"].connected,false); assert.equal(x.policy.costCeiling,0); });
