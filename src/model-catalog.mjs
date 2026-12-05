/**
 * Curated model candidates for CETO AI MODE.
 * Catalog entries describe real model families; availability, license and runtime
 * requirements must be rechecked at integration time. Open weights do not mean a
 * hosted API is free. This module performs no network calls.
 */
export const MODEL_CATALOG_AS_OF = "2026-12-05";

const general = ["qwen3-8b", "qwen3-4b", "qwen3-1.7b", "gemma-4-e4b", "gemma-3-4b", "llama-3.2-3b", "mistral-small-3.2-24b", "deepseek-r1-0528-qwen3-8b", "gpt-oss-20b"];
const code = ["qwen3-coder-next", "qwen3-coder-30b-a3b", "qwen2.5-coder-7b", "qwen2.5-coder-14b", "deepseek-r1-distill-qwen-7b", "deepseek-r1-distill-qwen-14b", "gpt-oss-20b", "devstral-small-2-24b", "mistral-small-4-119b"];
const reasoning = ["deepseek-r1-0528-qwen3-8b", "deepseek-r1-distill-qwen-7b", "deepseek-r1-distill-qwen-14b", "qwen3-8b", "qwen3-32b", "gemma-4-12b", "gpt-oss-20b"];
const multimodal = ["gemma-4-e4b", "gemma-4-12b", "gemma-4-26b-a4b", "gemma-3-4b", "gemma-3-12b", "qwen3-vl-4b", "qwen3-vl-8b", "llama-3.2-11b-vision", "mistral-small-3.2-24b"];
const toolUse = ["qwen3-8b", "qwen3-32b", "mistral-small-3.2-24b", "mistral-small-4-119b", "gpt-oss-20b", "qwen3-coder-next"];

const rows = [
  ["qwen3-0.6b", "Qwen3 0.6B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "Lightweight chat and simple reasoning"],
  ["qwen3-1.7b", "Qwen3 1.7B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "Lightweight general tasks"],
  ["qwen3-4b", "Qwen3 4B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "Small general model"],
  ["qwen3-8b", "Qwen3 8B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "General reasoning and multilingual work"],
  ["qwen3-32b", "Qwen3 32B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "Higher-capacity reasoning and analysis"],
  ["qwen3-30b-a3b", "Qwen3 30B-A3B", "Alibaba Qwen", "general", "Apache-2.0", "local-weight-candidate", "Mixture-of-experts general model"],
  ["qwen3-coder-30b-a3b", "Qwen3-Coder 30B-A3B", "Alibaba Qwen", "code", "Apache-2.0", "local-weight-candidate", "Code generation and software engineering"],
  ["qwen3-coder-next", "Qwen3-Coder-Next", "Alibaba Qwen", "code", "Apache-2.0", "local-weight-candidate", "Coding-agent workflows"],
  ["qwen2.5-coder-7b", "Qwen2.5-Coder 7B", "Alibaba Qwen", "code", "Apache-2.0", "local-weight-candidate", "Lightweight code tasks"],
  ["qwen2.5-coder-14b", "Qwen2.5-Coder 14B", "Alibaba Qwen", "code", "Apache-2.0", "local-weight-candidate", "Code review and generation"],
  ["deepseek-r1-0528-qwen3-8b", "DeepSeek-R1-0528 Qwen3 8B", "DeepSeek", "reasoning", "MIT", "local-weight-candidate", "Distilled reasoning"],
  ["deepseek-r1-distill-qwen-7b", "DeepSeek-R1-Distill-Qwen 7B", "DeepSeek", "reasoning", "MIT", "local-weight-candidate", "Reasoning and analysis"],
  ["deepseek-r1-distill-qwen-14b", "DeepSeek-R1-Distill-Qwen 14B", "DeepSeek", "reasoning", "MIT", "local-weight-candidate", "Higher-capacity distilled reasoning"],
  ["deepseek-r1-distill-llama-8b", "DeepSeek-R1-Distill-Llama 8B", "DeepSeek", "reasoning", "MIT", "local-weight-candidate", "Reasoning with Llama-derived base"],
  ["gemma-4-e4b", "Gemma 4 E4B", "Google DeepMind", "multimodal", "Apache-2.0 (verify exact variant)", "local-weight-candidate", "Compact multimodal input"],
  ["gemma-4-12b", "Gemma 4 12B", "Google DeepMind", "multimodal", "Apache-2.0 (verify exact variant)", "local-weight-candidate", "Multimodal reasoning"],
  ["gemma-4-26b-a4b", "Gemma 4 26B A4B", "Google DeepMind", "multimodal", "Apache-2.0 (verify exact variant)", "local-weight-candidate", "Sparse multimodal model"],
  ["gemma-3-4b", "Gemma 3 4B", "Google DeepMind", "multimodal", "Gemma terms / variant-specific", "local-weight-candidate", "Compact image and text model"],
  ["gemma-3-12b", "Gemma 3 12B", "Google DeepMind", "multimodal", "Gemma terms / variant-specific", "local-weight-candidate", "Multimodal general tasks"],
  ["llama-3.2-3b", "Llama 3.2 3B Instruct", "Meta", "general", "Llama Community License", "local-weight-candidate", "Compact on-device dialogue"],
  ["llama-3.2-11b-vision", "Llama 3.2 11B Vision Instruct", "Meta", "multimodal", "Llama Community License", "local-weight-candidate", "Vision and language tasks"],
  ["mistral-small-3.2-24b", "Mistral Small 3.2 24B", "Mistral AI", "general", "Apache-2.0", "local-weight-candidate", "Tool use and vision-capable tasks"],
  ["mistral-small-4-119b", "Mistral Small 4 119B", "Mistral AI", "general", "Apache-2.0", "local-weight-candidate", "Large hybrid reasoning and coding"],
  ["devstral-small-2-24b", "Devstral Small 2 24B", "Mistral AI", "code", "Apache-2.0 (verify release)", "local-weight-candidate", "Software engineering agent tasks"],
  ["gpt-oss-20b", "gpt-oss-20B", "OpenAI", "reasoning", "Apache-2.0", "local-weight-candidate", "Open-weight reasoning and agentic coding"],
  ["qwen3-vl-4b", "Qwen3-VL 4B", "Alibaba Qwen", "multimodal", "Apache-2.0 (verify exact variant)", "local-weight-candidate", "Compact vision-language tasks"],
  ["qwen3-vl-8b", "Qwen3-VL 8B", "Alibaba Qwen", "multimodal", "Apache-2.0 (verify exact variant)", "local-weight-candidate", "Vision-language tasks"],
  ["qwen3-235b-a22b", "Qwen3 235B-A22B", "Alibaba Qwen", "reasoning", "Apache-2.0 (verify exact release)", "local-weight-candidate", "High-capacity mixture-of-experts"],
  ["deepseek-v4-flash", "DeepSeek V4 Flash", "DeepSeek", "reasoning", "MIT (verify exact release)", "local-weight-candidate", "Large MoE reasoning and tool-use candidate"],
  ["deepseek-v4.1-flash-1017", "DeepSeek V4.1 Flash 1017", "DeepSeek", "code", "MIT (verify exact release)", "provider-model-candidate", "Long-context coding and agentic workflows"]
];

export const MODEL_CATALOG = Object.freeze(rows.map(([id, name, publisher, family, license, accessClass, purpose]) => Object.freeze({
  id, name, publisher, family, license, accessClass, purpose,
  verifiedForLiveUse: false,
  apiFree: "not-assumed",
  sources: [
    "https://enterprise-ai.docs.amd.com/en/latest/aims/catalog/models.html",
    "https://unsloth.ai/docs/get-started/unsloth-model-catalog"
  ]
})));

const CATEGORY_FAMILIES = Object.freeze({
  "chat-tools": [...general, ...toolUse],
  "code-agent": code,
  "general-agent": [...general, ...reasoning],
  "multi-agent-system": [...toolUse, ...reasoning, ...code],
  "industrial-robot": [...general, ...multimodal],
  "basic-sensor-robot": [...multimodal, ...general],
  "humanoid-ai-brain-robot": [...multimodal, ...reasoning, ...toolUse],
  "autonomous-vehicles": [...multimodal, ...reasoning],
  "code-ai-agent-firms-a": code,
  "code-ai-agent-firms-b": [...code].reverse()
});

function stableHash(value) {
  let h = 2166136261;
  for (const ch of value) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getModelCatalogSummary() {
  return {
    asOf: MODEL_CATALOG_AS_OF,
    catalogEntries: MODEL_CATALOG.length,
    categoryAssignments: Object.keys(CATEGORY_FAMILIES).length,
    slotsPerFirm: 100,
    modelSelectionMode: "deterministic-catalog-candidates-with-allowed-duplicates",
    liveModelsVerified: 0,
    liveProviderConnections: 0,
    freeHostedApiAssumed: false,
    externalCallsMade: false,
    caveat: "Open weights may be run locally subject to hardware and license terms; hosted API availability and price must be verified separately."
  };
}

/** Select 100 deterministic model positions for a logical firm; repeats are allowed. */
export function selectModelSlotsForFirm(categoryId, levelNumber, firmNumber) {
  const candidates = CATEGORY_FAMILIES[categoryId];
  if (!candidates) throw new Error("Unknown category for model selection.");
  const level = Number(levelNumber);
  const number = Number(firmNumber);
  if (!Number.isInteger(level) || level < 1 || level > 5) throw new Error("Level must be an integer from 1 to 5.");
  if (!Number.isInteger(number) || number < 1 || number > 1000) throw new Error("Firm number must be an integer from 1 to 1000.");
  const key = `${categoryId}:L${level}:F${number}`;
  const seed = stableHash(key);
  const slots = [];
  for (let i = 0; i < 100; i++) {
    const index = (seed + i * 17 + Math.floor(i / Math.max(1, candidates.length))) % candidates.length;
    const id = candidates[index];
    const model = MODEL_CATALOG.find(entry => entry.id === id);
    slots.push({
      slot: i + 1,
      modelId: id,
      modelName: model.name,
      publisher: model.publisher,
      license: model.license,
      accessClass: model.accessClass,
      purpose: model.purpose,
      liveConnection: false
    });
  }
  return {
    firmId: `${categoryId}-L${level}-${String(number).padStart(4, "0")}`,
    categoryId,
    level,
    firmNumber: number,
    slotCount: slots.length,
    uniqueCandidateCount: new Set(slots.map(slot => slot.modelId)).size,
    duplicatesAllowed: true,
    selectionIsCandidatePlan: true,
    modelsAreConnected: false,
    externalCallsMade: false,
    slots
  };
}
