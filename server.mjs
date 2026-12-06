import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createBrainState, getStatus, getIntegrationStatus, validatePlutonGuards, createTask, assignTask, addFinding, finalizeTask, coordinateTask, exportAudit } from "./src/core.mjs";
import { getBrainMap } from "./src/brain-map.mjs";
import { getFirmNetworkSummary, getFirmRecord } from "./src/firm-network.mjs";
import { getAllLevelToolProfiles, getLevelToolProfile } from "./src/level-tool-profiles.mjs";
import { getModelCatalogSummary, MODEL_CATALOG, selectModelSlotsForFirm } from "./src/model-catalog.mjs";
import { getCetoAllocation } from "./src/ceto-allocation.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dataDir = join(root, "data");
const stateFile = join(dataDir, "brain-state.json");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 8787);
let state = createBrainState();
await mkdir(dataDir, { recursive: true });
if (existsSync(stateFile)) {
  try { state = JSON.parse(await readFile(stateFile, "utf8")); } catch { /* keep fresh state if local file is invalid */ }
}
async function persist() {
  const temp = stateFile + ".tmp";
  await writeFile(temp, JSON.stringify(state, null, 2), "utf8");
  await writeFile(stateFile, await readFile(temp));
}
function send(res, code, value, type = "application/json; charset=utf-8") {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store", "x-content-type-options": "nosniff" });
  res.end(type.startsWith("application/json") ? JSON.stringify(value) : value);
}
async function body(req) {
  let raw = ""; for await (const chunk of req) { raw += chunk; if (raw.length > 20000) throw new Error("Request body too large."); }
  return raw ? JSON.parse(raw) : {};
}
const mime = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8" };
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { ok: true, service: "ceto-ai-mode-local", networkProviders: "disabled", persistence: "local-file" });
    if (req.method === "GET" && url.pathname === "/api/status") return send(res, 200, getStatus(state));
    if (req.method === "GET" && url.pathname === "/api/brain-map") return send(res, 200, getBrainMap());
    if (req.method === "GET" && url.pathname === "/api/firm-network") return send(res, 200, getFirmNetworkSummary());
    if (req.method === "GET" && url.pathname === "/api/levels") return send(res, 200, { levels: getAllLevelToolProfiles(), externalToolsEnabled: false });
    const levelRoute = url.pathname.match(/^\/api\/levels\/(\d+)$/);
    if (req.method === "GET" && levelRoute) return send(res, 200, { ...getLevelToolProfile(levelRoute[1]), externalToolsEnabled: false });
    if (req.method === "GET" && url.pathname === "/api/model-catalog") return send(res, 200, { ...getModelCatalogSummary(), models: MODEL_CATALOG });
    if (req.method === "GET" && url.pathname === "/api/ceto-allocation") return send(res, 200, getCetoAllocation());
    const firmRoute = url.pathname.match(/^\/api\/firms\/([^/]+)\/levels\/(\d+)\/firms\/(\d+)$/);
    if (req.method === "GET" && firmRoute) return send(res, 200, getFirmRecord(decodeURIComponent(firmRoute[1]), firmRoute[2], firmRoute[3]));
    const firmModelsRoute = url.pathname.match(/^\/api\/firms\/([^/]+)\/levels\/(\d+)\/firms\/(\d+)\/models$/);
    if (req.method === "GET" && firmModelsRoute) return send(res, 200, selectModelSlotsForFirm(decodeURIComponent(firmModelsRoute[1]), firmModelsRoute[2], firmModelsRoute[3]));
    if (req.method === "GET" && url.pathname === "/api/integrations") return send(res, 200, getIntegrationStatus());
    if (req.method === "GET" && url.pathname === "/api/pluton/check") return send(res, 200, validatePlutonGuards());
    if (req.method === "GET" && url.pathname === "/api/tasks") return send(res, 200, state.tasks);
    if (req.method === "GET" && url.pathname === "/api/audit") return send(res, 200, exportAudit(state));
    if (req.method === "POST" && url.pathname === "/api/tasks") { const task = createTask(state, await body(req)); await persist(); return send(res, 201, task); }
    const route = url.pathname.match(/^\/api\/tasks\/(\d+)\/(assign|findings|finalize|coordinate)$/);
    if (req.method === "POST" && route) {
      const [, id, action] = route, input = await body(req);
      let result;
      if (action === "assign") result = assignTask(state, id, input.role);
      else if (action === "findings") result = addFinding(state, id, input);
      else if (action === "finalize") result = finalizeTask(state, id, input);
      else result = coordinateTask(state, id);
      await persist(); return send(res, 200, result);
    }
    if (req.method === "GET") {
      const requested = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname).replace(/^\/+/, "");
      const file = normalize(join(root, requested));
      if (!file.startsWith(root) || !existsSync(file)) return send(res, 404, { error: "Not found" });
      const content = await readFile(file);
      return send(res, 200, content, mime[extname(file)] || "application/octet-stream");
    }
    return send(res, 404, { error: "Route not found" });
  } catch (error) { return send(res, 400, { error: error.message || "Request failed" }); }
});
server.listen(port, host, () => console.log(`CETO AI MODE local server: http://${host}:${port}`));
