import { getLevelToolProfile } from "./level-tool-profiles.mjs";
/**
 * CETO AI MODE firm architecture.
 *
 * The registry defines 50,000 logical firms and 5,000,000 model slots.
 * It does not instantiate millions of objects or claim live model connections.
 */
export const FIRMS_PER_LEVEL = 1_000;
export const LEVELS = Object.freeze(["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"]);
export const MODEL_SLOTS_PER_FIRM = 100;
export const VOTE_WEIGHT_PER_FIRM = 100 / (10 * LEVELS.length * FIRMS_PER_LEVEL);

export const FIRM_CATEGORIES = Object.freeze([
  { id: "chat-tools", name: "Chat + Tools", purpose: "Conversation, tools and task execution" },
  { id: "code-agent", name: "Code Agent", purpose: "Software engineering, code review and debugging" },
  { id: "general-agent", name: "General Agent", purpose: "General tasks, research and analysis" },
  { id: "multi-agent-system", name: "Multi-Agent System", purpose: "Coordination and review across agent roles" },
  { id: "industrial-robot", name: "Industrial Robot", purpose: "Industrial automation and process control" },
  { id: "basic-sensor-robot", name: "Basic-Sensor Robot", purpose: "Sensor input, measurement and telemetry" },
  { id: "humanoid-ai-brain-robot", name: "Humanoid AI-Brain Robot", purpose: "Perception, planning and control" },
  { id: "autonomous-vehicles", name: "Autonomous Vehicles", purpose: "Navigation and autonomous driving support" },
  { id: "code-ai-agent-firms-a", name: "Code AI Agent Firms — A", purpose: "Code generation, testing, repair and optimization" },
  { id: "code-ai-agent-firms-b", name: "Code AI Agent Firms — B", purpose: "Additional code-agent capacity; duplicates are allowed" }
]);

const FIRMS_PER_CATEGORY = LEVELS.length * FIRMS_PER_LEVEL;
const TOTAL_FIRMS = FIRM_CATEGORIES.length * FIRMS_PER_CATEGORY;
const TOTAL_MODEL_SLOTS = TOTAL_FIRMS * MODEL_SLOTS_PER_FIRM;

export function getFirmNetworkSummary() {
  return {
    system: "CETO AI MODE",
    architecture: "single-central-brain",
    categoryCount: FIRM_CATEGORIES.length,
    levelsPerCategory: LEVELS.length,
    firmsPerLevel: FIRMS_PER_LEVEL,
    firmsPerCategory: FIRMS_PER_CATEGORY,
    totalFirms: TOTAL_FIRMS,
    modelSlotsPerFirm: MODEL_SLOTS_PER_FIRM,
    totalModelSlots: TOTAL_MODEL_SLOTS,
    voteWeightPerFirm: VOTE_WEIGHT_PER_FIRM,
    totalVoteWeight: Number((TOTAL_FIRMS * VOTE_WEIGHT_PER_FIRM).toFixed(8)),
    duplicateModelSlotsAllowed: true,
    modelSelection: "best-available-by-category-and-level",
    realModelsConnected: false,
    externalCallsEnabled: false,
    costCeiling: 0,
    categories: FIRM_CATEGORIES.map(category => ({
      ...category,
      firmsPerLevel: FIRMS_PER_LEVEL,
      firmsPerCategory: FIRMS_PER_CATEGORY,
      modelSlotsPerFirm: MODEL_SLOTS_PER_FIRM,
      totalModelSlots: FIRMS_PER_CATEGORY * MODEL_SLOTS_PER_FIRM,
      levels: LEVELS.map((name, index) => ({
        level: name,
        levelNumber: index + 1,
        toolTier: getLevelToolProfile(index + 1).toolTier,
        capabilities: getLevelToolProfile(index + 1).capabilities,
        firmCount: FIRMS_PER_LEVEL,
        modelSlots: FIRMS_PER_LEVEL * MODEL_SLOTS_PER_FIRM
      }))
    })),
    notes: [
      "Model slots are planned capacity, not proof of connected or running models.",
      "Repeated model selections count as separate slots but not as unique models.",
      "The two Code AI Agent Firms categories are kept separate because both were specified."
    ]
  };
}

/** Return one logical firm record without materializing the entire registry. */
export function getFirmRecord(categoryId, levelNumber, firmNumber) {
  const category = FIRM_CATEGORIES.find(item => item.id === categoryId);
  if (!category) throw new Error("Unknown CETO firm category.");
  const level = Number(levelNumber);
  const number = Number(firmNumber);
  if (!Number.isInteger(level) || level < 1 || level > LEVELS.length) throw new Error("Level must be an integer from 1 to 5.");
  if (!Number.isInteger(number) || number < 1 || number > FIRMS_PER_LEVEL) throw new Error("Firm number must be an integer from 1 to 1000.");
  return {
    id: `${category.id}-L${level}-${String(number).padStart(4, "0")}`,
    categoryId: category.id,
    category: category.name,
    purpose: category.purpose,
    level: LEVELS[level - 1],
    toolProfile: getLevelToolProfile(level),
    firmNumber: number,
    modelSlotCount: MODEL_SLOTS_PER_FIRM,
    voteWeight: VOTE_WEIGHT_PER_FIRM,
    duplicateModelsAllowed: true,
    models: "not-yet-selected-or-connected"
  };
}
