import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import test from "node:test";

const execFileAsync = promisify(execFile);
const mxScript = new URL("../core/verify-email-mx.sh", import.meta.url).pathname;
const lockScript = new URL(
  "../core/with-external-action-lock.sh",
  import.meta.url,
).pathname;

test("accepts a domain with a usable MX record", async () => {
  const { stdout } = await execFileAsync(mxScript, ["hello@gmail.com"]);
  assert.match(stdout, /^MX_OK domain=gmail\.com count=\d+/);
});

test("blocks the observed no-MX failure", async () => {
  await assert.rejects(
    execFileAsync(mxScript, ["growth@opalforce.ai"]),
    (error) => {
      assert.equal(error.code, 65);
      assert.match(error.stderr, /^NO_MX domain=opalforce\.ai/);
      return true;
    },
  );
});

test("records a successful action once and refuses its duplicate", async () => {
  const guardRoot = await mkdtemp(`${tmpdir()}/moremoney-action-guard-`);
  const env = { ...process.env, MOREMONEY_ACTION_GUARD_ROOT: guardRoot };
  const key = "test:proof-console:stable-key";

  try {
    const first = await execFileAsync(
      lockScript,
      [key, "/usr/bin/true"],
      { env },
    );
    assert.match(first.stdout, /^COMPLETED action_sha256=[a-f0-9]{64}/);

    await assert.rejects(
      execFileAsync(lockScript, [key, "/usr/bin/true"], { env }),
      (error) => {
        assert.equal(error.code, 75);
        assert.match(
          error.stdout,
          /^ALREADY_COMPLETED action_sha256=[a-f0-9]{64}/,
        );
        return true;
      },
    );
  } finally {
    await rm(guardRoot, { recursive: true, force: true });
  }
});
