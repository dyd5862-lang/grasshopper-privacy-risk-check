import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, unlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/static-csp.mjs", import.meta.url));
const base = "default-src 'self'; script-src 'self'; frame-ancestors 'none'";
const pages = ["index", "risk", "safeguards", "ai-hacking", "emergency"];

test("Vercel's edge policy hashes the delivered HTML and rejects a missing assessment", async t => {
  const cwd = await mkdtemp(path.join(tmpdir(), "assessment-csp-"));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  async function put(relative, value) {
    const file = path.join(cwd, relative);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, value);
  }
  const local = ".next/routes-manifest.json";
  const edge = ".next/output/config.json";
  await put(local, JSON.stringify({ headers: [{ source: "/:path*", headers: [{ key: "Content-Security-Policy", value: base }] }] }));
  await put(edge, JSON.stringify({ version: 3, routes: [{ src: "/(.*)", headers: { "Content-Security-Policy": base, "X-Frame-Options": "DENY" }, continue: true }, { handle: "filesystem" }] }));
  // Both adapter layouts occur: served prerender fallbacks and static HTML.
  const files = [".next/output/functions/index.prerender-fallback.html", ".next/output/static/risk.html",
    ".next/output/functions/safeguards.prerender-fallback.html", ".next/output/functions/ai-hacking.prerender-fallback.html", ".next/output/functions/emergency.prerender-fallback.html"];
  for (const [index, file] of files.entries()) {
    await put(file, '<script src="/bundle.js"></script><script>' + JSON.stringify(pages[index]) + "</script>");
  }
  const build = () => spawnSync(process.execPath, [script], { cwd, encoding: "utf8" });
  const first = build();
  assert.equal(first.status, 0, first.stderr);
  const config = JSON.parse(await readFile(path.join(cwd, edge), "utf8"));
  const policy = config.routes[0].headers["Content-Security-Policy"];
  for (const page of pages) {
    const digest = createHash("sha256").update(JSON.stringify(page)).digest("base64");
    assert.ok(policy.includes("'sha256-" + digest + "'"));
  }
  assert.equal(config.routes[0].headers["X-Frame-Options"], "DENY");
  assert.deepEqual(config.routes[1], { handle: "filesystem" });
  assert.equal(JSON.parse(await readFile(path.join(cwd, local), "utf8")).headers[0].headers[0].value, policy);
  await unlink(path.join(cwd, files[1]));
  const missing = build();
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /Missing prerendered assessment route: risk/);
});
