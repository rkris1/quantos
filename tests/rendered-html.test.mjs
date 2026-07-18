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
  assert.match(html, /Stop funding ideas/);
  assert.match(html, /QuantOS helps you decide which ideas deserve to survive/);
  assert.match(html, /WALLETEDGE EVM/);
  assert.match(html, /Request beta access/);
  assert.doesNotMatch(html, /Your site is taking shape|Codex is working/);
});

test("includes the staged evidence review implementation", async () => {
  const source = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /QUANTOS IS CHALLENGING THE EVIDENCE/);
  assert.match(source, /Run full evidence review/);
  assert.match(source, /Decision Lab/);
  assert.match(source, /Evidence vault/);
  assert.match(source, /CAPITAL DECISION/);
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
