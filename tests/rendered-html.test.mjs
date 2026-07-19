import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the truthful revenue dashboard", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>MoreMoney — Revenue Proof OS<\/title>/i);
  assert.match(html, /Revenue without/);
  assert.match(html, /¥10,000,000/);
  assert.match(html, /VERIFIED CASH/);
  assert.match(html, /¥1,000/);
  assert.match(html, /RUN PREFLIGHT/);
  assert.match(html, /LOAD REAL FAILURE/);
  assert.match(html, /CODEX \+ GPT-5\.6/);
  assert.doesNotMatch(html, /codex-preview|loading skeleton/i);
});

test("ships inspectable control states without a real write path", async () => {
  const [proofConsole, page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/components/ProofConsole.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(proofConsole, /growth@opalforce\.ai/);
  assert.match(proofConsole, /NO_MX/);
  assert.match(proofConsole, /DUPLICATE REFUSED/);
  assert.match(proofConsole, /This sandbox never sends a real message/);
  assert.doesNotMatch(proofConsole, /\bfetch\s*\(|XMLHttpRequest|mailto:/);
  assert.match(page, /prize unearned/);
  assert.match(layout, /moremoney-revenue-proof/);
  assert.match(packageJson, /"name": "moremoney-revenue-proof"/);
  assert.doesNotMatch(packageJson, /drizzle|react-loading-skeleton/);
});
