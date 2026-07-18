import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server renders the QuantOS submission experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>QuantOS/);
  assert.match(html, /Capital follows evidence/);
  assert.match(html, /Research graveyard/);
  assert.match(html, /Open committee decision/);
  assert.doesNotMatch(html, /Your site is taking shape|Codex is working/);
});

test("includes the evidence-constrained committee implementation", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /AI INVESTMENT COMMITTEE/);
  assert.match(source, /MISSING BEFORE PROMOTION/);
  assert.match(source, /Deterministic metrics computed before model review/);
});

test("ships six sanitized immutable evidence snapshots", async () => {
  const root = new URL("../evidence/", import.meta.url);
  const files = (await readdir(root)).filter((name) => name.endsWith(".json"));
  assert.equal(files.length, 6);
  for (const file of files) {
    const record = JSON.parse(await readFile(new URL(file, root), "utf8"));
    assert.equal(record.schemaVersion, "1.0");
    assert.equal(record.snapshot.immutable, true);
    assert.ok(record.experimentId);
    assert.ok(record.committee.decision);
  }
});
