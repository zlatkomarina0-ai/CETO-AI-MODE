/**
 * CETO AI MODE BR allocation plan.
 * BR is a logical governance/weight allocation, not money, API credits, compute,
 * or proof of a live provider connection. External calls remain disabled by PLUTON.
 */
export const CETO_ALLOCATION_VERSION = "2026-12-06";
const rows = [
  [1, "Muse Wonder", "Meta model line", 10],
  [2, "Muse Spark 1.1", "Meta model version", 10],
  [3, "Muse Spark 1.2", "Meta model version", 10],
  [4, "Muse Spark 1.3", "Meta model version", 10],
  [5, "Muse Ember", "Meta model line", 10],
  [6, "Muse Image", "Meta image model line", 10],
  [7, "Muse Voice Transcribe", "Meta speech transcription", 10],
  [8, "Segment Anything Model (SAM)", "Meta vision model family", 10],
  [9, "Muse Glimmer", "Meta model line", 10],
  [10, "Muse Spark Open", "Meta open model line", 10],
  [11, "Chat + Tools", "Agent category", 10],
  [12, "Code Agent", "Agent category", 10],
  [13, "General Agent", "Agent category", 10],
  [14, "Multi-Agent System", "Agent category", 10],
  [15, "Industrial Robot", "Robotics category", 10],
  [16, "Basic-Sensor Robot", "Robotics category", 10],
  [17, "Humanoid AI-Brain Robot", "Robotics category", 10],
  [18, "Autonomous Vehicles", "Autonomy category", 10],
  [19, "Cursor / Anysphere", "AI coding product/company", 10],
  [20, "Cognition / Devin", "AI coding agent/company", 10],
  [21, "OpenAI / GPT", "External model provider", 19],
  [22, "Anthropic / Claude", "External model provider", 1],
  [23, "Google DeepMind / Gemini", "External model provider", 10],
  [24, "Meta / Muse and Llama", "External model provider", 10],
  [25, "xAI / Grok", "External model provider", 10],
  [26, "DeepSeek", "External model provider", 10],
  [27, "Alibaba / Qwen", "External model provider", 10],
  [28, "Mistral AI / Mistral", "External model provider; restored omitted item", 10],
  [29, "Z.ai / GLM", "External model provider", 10],
  [30, "Moonshot AI / Kimi", "External model provider", 10],
  [31, "MiniMax", "External model provider", 10],
  [32, "ByteDance / Doubao", "External model provider", 10],
  [33, "Baidu / ERNIE", "External model provider", 10],
  [34, "AI21 Labs / Jamba", "External model provider", 10],
  [35, "Cohere / Command", "External model provider", 10],
  [36, "NVIDIA / Nemotron", "External model provider", 10],
  [37, "Microsoft AI / Phi and Copilot", "External model provider/product", 10],
  [38, "Amazon / Nova", "External model provider", 10],
  [39, "IBM / Granite", "External model provider", 10],
  [40, "LG AI Research / EXAONE", "External model provider", 10],
  [41, "Tencent / Hunyuan", "External model provider", 10],
  [42, "01.AI / Yi", "External model provider", 10],
  [43, "Baichuan AI", "External model provider", 10],
  [44, "Reka AI", "External model provider", 10],
  [45, "Inflection AI / Pi", "External model provider", 10],
  [46, "Aleph Alpha / Pharia", "External model provider", 10],
  [47, "Allen Institute for AI / OLMo", "AI research/model organization", 10],
  [48, "Reflection AI", "AI model and agent company", 10],
  [49, "Thinking Machines Lab", "AI model and systems company", 10],
  [50, "Safe Superintelligence", "AI research organization", 10]
];
export const CETO_BR_POSITIONS = Object.freeze(rows.map(([position, name, type, br]) => Object.freeze({
  position, name, type, br, plannedModelSlots: 10,
  status: "planned-not-connected"
})));
export const CETO_MASTER_POSITION = Object.freeze({
  position: 51,
  name: "Muse Spark 1.3",
  role: "CETO AI MODE central master position",
  br: 999500,
  plannedModelSlots: 1,
  status: "master-allocation-not-a-live-connection"
});
export function getCetoAllocation() {
  const supportBR = CETO_BR_POSITIONS.reduce((sum, row) => sum + row.br, 0);
  const totalBR = supportBR + CETO_MASTER_POSITION.br;
  return {
    system: "CETO AI MODE",
    version: CETO_ALLOCATION_VERSION,
    authority: "CETO AI MODE remains the sole final decision authority; Muse Spark 1.3 is the designated master-weight position in this allocation plan.",
    policy: {
      externalCallsEnabled: false,
      providerConnectionsVerified: 0,
      costCeiling: 0,
      brMeaning: "Logical allocation weight only; not money, API credits, compute, or proof of a live connection."
    },
    supportPositions: CETO_BR_POSITIONS.length,
    supportModelSlotsPerPosition: 10,
    supportModelSlotsPlanned: CETO_BR_POSITIONS.reduce((sum, row) => sum + row.plannedModelSlots, 0),
    supportBR,
    master: CETO_MASTER_POSITION,
    totalBR,
    arithmeticValid: CETO_BR_POSITIONS.length === 50 && supportBR === 500 && totalBR === 1000000,
    connectionRule: "Each support position is intended to select its 10 strongest suitable models/tools for a future verified integration. The exact top-10 lists are not yet verified or connected.",
    positions: CETO_BR_POSITIONS.map(row => ({ ...row })),
  };
}
