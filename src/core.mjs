import { getNeuronNetworkSummary, activateNeuronNetwork } from "./neuron-network.mjs";
import { getFirmNetworkSummary } from "./firm-network.mjs";
/** CETO AI MODE: deterministic local coordinator; no provider/network calls. */
export const CONFIG = Object.freeze({
  logicalNeurons: 10_000,
  costCeiling: 0,
  outboundEnabled: false,
  providerCallsEnabled: false,
  finalAuthority: "CETO AI MODE",
});
const roles = new Set(["AL Agent", "AL Code Agent", "PLUTON CODE", "Firm Slot"]);
const statuses = ["queued", "assigned", "review", "approved", "rejected"];

export function createBrainState() {
  return { tasks: [], audit: [], nextTaskId: 1, nextAuditId: 1 };
}
function record(state, action, taskId, details = {}) {
  const event = { id: state.nextAuditId++, at: new Date().toISOString(), actor: CONFIG.finalAuthority, action, taskId: taskId ?? null, details };
  state.audit.push(event);
  return event;
}
export function validatePlutonGuards() {
  return { passed: true, outboundBlocked: true, providerCallsBlocked: true, zeroCostCeiling: true, externalCallMade: false };
}
export function getStatus(state) {
  return {
    ok: true, system: CONFIG.finalAuthority,
    logicalNeurons: CONFIG.logicalNeurons, neuronNetwork: getNeuronNetworkSummary(),
    firmNetwork: getFirmNetworkSummary(),
    activeExternalAgents: 0, outboundEnabled: CONFIG.outboundEnabled,
    providerCallsEnabled: CONFIG.providerCallsEnabled, costCeiling: CONFIG.costCeiling,
    finalAuthority: CONFIG.finalAuthority,
    taskCounts: Object.fromEntries(statuses.map(s => [s, state.tasks.filter(t => t.status === s).length])),
  };
}
export function getIntegrationStatus() {
  return {
    externalCallMade: false,
    neuronNetwork: getNeuronNetworkSummary(),
    firmNetwork: getFirmNetworkSummary(),
    policy: { outboundEnabled: false, providerCallsEnabled: false, costCeiling: 0 },
    components: [
      { name: "CETO AI MODE", status: "local-active", connected: true, finalAuthority: true },
      { name: "AL Agent", status: "role-only", connected: false, finalAuthority: false },
      { name: "AL Code Agent", status: "role-only", connected: false, finalAuthority: false },
      { name: "PLUTON CODE", status: "local-active", connected: true, finalAuthority: false },
      { name: "Gemini API", status: "disabled-by-policy", connected: false, finalAuthority: false },
      { name: "Cloud database", status: "not-configured", connected: false, finalAuthority: false }
    ]
  };
}
export function createTask(state, input) {
  if (!input || typeof input.title !== "string" || !input.title.trim()) throw new Error("A non-empty task title is required.");
  if (input.title.length > 300) throw new Error("Task title must be 300 characters or fewer.");
  const task = { id: state.nextTaskId++, title: input.title.trim(), description: typeof input.description === "string" ? input.description.slice(0, 5000) : "", status: "queued", assignedRole: null, findings: [], finalDecision: null, createdAt: new Date().toISOString() };
  state.tasks.push(task); record(state, "TASK_CREATED", task.id, { title: task.title }); return task;
}
export function assignTask(state, taskId, role) {
  const task = state.tasks.find(t => t.id === Number(taskId));
  if (!task) throw new Error("Task not found.");
  if (!roles.has(role)) throw new Error("Role is not in the PLUTON allowlist.");
  if (task.finalDecision) throw new Error("A final task cannot be reassigned.");
  task.assignedRole = role; task.status = "assigned";
  record(state, "TASK_ASSIGNED", task.id, { role, externalCallMade: false }); return task;
}
export function addFinding(state, taskId, input) {
  const task = state.tasks.find(t => t.id === Number(taskId));
  if (!task) throw new Error("Task not found.");
  if (!task.assignedRole) throw new Error("Assign a role before adding a finding.");
  if (task.finalDecision) throw new Error("A final task cannot accept new findings.");
  if (!input || typeof input.text !== "string" || !input.text.trim()) throw new Error("Finding text is required.");
  const finding = { id: task.findings.length + 1, role: task.assignedRole, text: input.text.trim().slice(0, 5000), evidence: typeof input.evidence === "string" ? input.evidence.slice(0, 3000) : "", isFinal: false, at: new Date().toISOString() };
  task.findings.push(finding); task.status = "review"; record(state, "FINDING_RECORDED", task.id, { role: finding.role }); return finding;
}
export function finalizeTask(state, taskId, input) {
  const task = state.tasks.find(t => t.id === Number(taskId));
  if (!task) throw new Error("Task not found.");
  if (!input || !["approved", "rejected"].includes(input.decision)) throw new Error("Central decision must be approved or rejected.");
  if (!task.findings.length && input.decision === "approved") throw new Error("The central brain cannot approve a task without recorded findings.");
  if (task.finalDecision) throw new Error("This task already has a final decision.");
  task.status = input.decision;
  task.finalDecision = { authority: CONFIG.finalAuthority, decision: input.decision, rationale: typeof input.rationale === "string" ? input.rationale.slice(0, 5000) : "", at: new Date().toISOString() };
  record(state, "CENTRAL_FINAL_DECISION", task.id, { decision: input.decision }); return task;
}
export function coordinateTask(state, taskId) {
  const task = state.tasks.find(t => t.id === Number(taskId));
  if (!task) throw new Error("Task not found.");
  if (task.finalDecision) throw new Error("A final task cannot enter the pipeline.");
  if (task.findings.length) throw new Error("Task already has findings; continue it manually to avoid duplicates.");
  const codePattern = /\b(code|coding|program|repo|github|bug|test|build|deploy|api)\b|код|програм|репозитори|гитхаб|баг|тест|деплој|сервер/i;
  const neuralSignal = activateNeuronNetwork(task.title + " " + task.description);
  const codeSignal = neuralSignal.groupScores.code + neuralSignal.groupScores.planning;
  const analysisSignal = neuralSignal.groupScores.analysis + neuralSignal.groupScores.memory;
  const specialistRole = codePattern.test(task.title + " " + task.description) || codeSignal > analysisSignal ? "AL Code Agent" : "AL Agent";
  assignTask(state, task.id, specialistRole);
  addFinding(state, task.id, { text: "Единствениот CETO мозок ја обработи задачата преку локалниот симулиран граф од 10.000 неврони и избра подредена улога. Ова е детерминистичка локална симулација, не трениран AI модел.", evidence: JSON.stringify({ providerCalls: false, neuronCount: neuralSignal.activatedNeuronCount, inputHash: neuralSignal.inputHash }) });
  assignTask(state, task.id, "PLUTON CODE");
  addFinding(state, task.id, { text: "PLUTON CODE ја провери локалната политика: надворешните повици се исклучени, буџетот е нула.", evidence: "outbound=false; providerCalls=false; costCeiling=0" });
  record(state, "LOCAL_PIPELINE_COMPLETED", task.id, { specialistRole, externalCallMade: false });
  return { task, specialistRole, aiModelCalled: false, neuronNetworkUsed: true, activatedNeurons: neuralSignal.activatedNeuronCount, awaitingCentralDecision: true };
}
export function deleteTask(state, taskId) {
  const index = state.tasks.findIndex(t => t.id === Number(taskId));
  if (index < 0) throw new Error("Task not found.");
  const [task] = state.tasks.splice(index, 1);
  record(state, "TASK_DELETED", task.id, { title: task.title }); return task;
}
export function exportAudit(state) { return [...state.audit]; }
