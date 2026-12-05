import { readFileSync } from "node:fs";
import { Script } from "node:vm";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const core=readFileSync(new URL("../src/core.mjs",import.meta.url),"utf8");
const server=readFileSync(new URL("../server.mjs",import.meta.url),"utf8");
const checks=[
["HTML document exists",html.includes("<!doctype html>")&&html.includes("</html>")],
["Inline JavaScript syntax valid",(()=>{const m=html.match(/<script>([\s\S]*?)<\/script>/i);if(!m)return false;try{new Script(m[1]);return true}catch{return false}})()],
["Zero-cost policy is enforced",/costCeiling: 0/.test(core)&&/providerCallsEnabled: false/.test(core)],
["External integration status is honest",core.includes('status: "role-only"')&&core.includes('status: "disabled-by-policy"')],
["Server defaults to localhost",/process\.env\.HOST \|\| "127\.0\.0\.1"/.test(server)],
["No hardcoded API key pattern in frontend",!/(AIza[0-9A-Za-z_-]{30,}|sk-[A-Za-z0-9]{20,})/.test(html)]
];
for(const [name,ok] of checks)console.log((ok?"PASS ":"FAIL ")+name);
console.log("\n"+checks.filter(x=>x[1]).length+"/"+checks.length+" checks passed");
if(checks.some(x=>!x[1]))process.exit(1);
