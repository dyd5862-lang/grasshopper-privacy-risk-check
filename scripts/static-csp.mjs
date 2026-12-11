// Next and Vercel consume this routing manifest after the production build. Hash the
// exact prerendered Flight/bootstrap bytes from that build, including its error pages.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const app = ".next/server/app";
const manifestPath = ".next/routes-manifest.json";
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const policy = manifest.headers.flatMap(rule => rule.headers).find(h => h.key === "Content-Security-Policy");
if (!policy || !policy.value.includes("script-src 'self';")) throw Error("Missing production script policy");
const hashes = new Set();
const files = (await readdir(app, { recursive: true })).filter(f => f.endsWith(".html"));
if (!["index","risk","safeguards","ai-hacking"].every(route => files.includes(route + ".html"))) throw Error("Missing prerendered assessment route");
for (const name of files) {
  const html = await readFile(path.join(app, name), "utf8");
  for (const [, attributes, content] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!content || /\bsrc\s*=/.test(attributes)) continue;
    hashes.add("'sha256-" + createHash("sha256").update(content).digest("base64") + "'");
  }
}
if (!hashes.size) throw Error("Missing Next inline bootstrap");
policy.value = policy.value.replace("script-src 'self';", "script-src 'self' " + [...hashes].join(" ") + ";");
await writeFile(manifestPath, JSON.stringify(manifest));
console.log("CSP verified for", files.length, "static pages and", hashes.size, "inline scripts");
