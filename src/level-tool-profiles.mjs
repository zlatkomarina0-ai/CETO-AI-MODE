/**
 * CETO level capability profiles.
 *
 * Level describes the breadth of permitted tools and workflow authority.
 * Agent type/category remains a separate dimension: an AI Agent and an AI
 * Code Agent can both exist at every level with different domain tools.
 * These are planned permissions; external/network tools remain disabled.
 */
export const LEVEL_TOOL_PROFILES = Object.freeze([
  {
    levelNumber: 1,
    name: "Level 1",
    purpose: "Single-step, narrowly scoped execution",
    toolTier: "basic",
    capabilities: ["read-provided-input", "local-search", "basic-classification", "calculator"],
    workflow: ["one-step-task", "return-finding"],
    permissions: { readOnly: true, localFilesRead: true, localFilesWrite: false, codeExecution: false, externalNetwork: false, delegateTasks: false, approveFinalDecision: false },
    limits: { maxToolCallsPerTask: 3, maxDelegationDepth: 0 }
  },
  {
    levelNumber: 2,
    name: "Level 2",
    purpose: "Multi-step analysis using a wider local toolset",
    toolTier: "standard",
    capabilities: ["all-level-1", "structured-data-read", "document-parsing", "table-and-data-analysis", "cross-check-sources-provided"],
    workflow: ["multi-step-task", "compare-findings", "return-evidence"],
    permissions: { readOnly: true, localFilesRead: true, localFilesWrite: false, codeExecution: false, externalNetwork: false, delegateTasks: false, approveFinalDecision: false },
    limits: { maxToolCallsPerTask: 8, maxDelegationDepth: 0 }
  },
  {
    levelNumber: 3,
    name: "Level 3",
    purpose: "Specialist execution and controlled testing",
    toolTier: "specialist",
    capabilities: ["all-level-2", "sandboxed-code-execution", "unit-test-runner", "schema-validation", "simulation", "domain-specific-analysis"],
    workflow: ["multi-step-task", "test-hypotheses", "report-limitations"],
    permissions: { readOnly: true, localFilesRead: true, localFilesWrite: "sandbox-only", codeExecution: "sandbox-only", externalNetwork: false, delegateTasks: "limited", approveFinalDecision: false },
    limits: { maxToolCallsPerTask: 15, maxDelegationDepth: 1 }
  },
  {
    levelNumber: 4,
    name: "Level 4",
    purpose: "Coordination, independent verification and quality control",
    toolTier: "advanced",
    capabilities: ["all-level-3", "parallel-review-coordination", "result-deduplication", "contradiction-detection", "audit-inspection", "resource-budget-monitoring"],
    workflow: ["coordinate-subtasks", "independent-review", "escalate-disagreement"],
    permissions: { readOnly: true, localFilesRead: true, localFilesWrite: "approved-workspace", codeExecution: "sandbox-only", externalNetwork: false, delegateTasks: true, approveFinalDecision: false },
    limits: { maxToolCallsPerTask: 25, maxDelegationDepth: 2 }
  },
  {
    levelNumber: 5,
    name: "Level 5",
    purpose: "Broadest local toolset and cross-level orchestration",
    toolTier: "orchestrator",
    capabilities: ["all-level-4", "cross-level-task-routing", "global-consistency-check", "risk-and-policy-review", "decision-dossier-assembly", "system-wide-audit"],
    workflow: ["coordinate-across-levels", "resolve-or-escalate-conflicts", "submit-recommendation-to-CETO"],
    permissions: { readOnly: true, localFilesRead: true, localFilesWrite: "approved-workspace", codeExecution: "sandbox-only", externalNetwork: false, delegateTasks: true, approveFinalDecision: false },
    limits: { maxToolCallsPerTask: 40, maxDelegationDepth: 4 }
  }
]);

export function getLevelToolProfile(levelNumber) {
  const number = Number(levelNumber);
  if (!Number.isInteger(number) || number < 1 || number > LEVEL_TOOL_PROFILES.length) {
    throw new Error("Level must be an integer from 1 to 5.");
  }
  return structuredClone(LEVEL_TOOL_PROFILES[number - 1]);
}

export function getAllLevelToolProfiles() {
  return LEVEL_TOOL_PROFILES.map(profile => structuredClone(profile));
}
