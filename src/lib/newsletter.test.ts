import test from "node:test";
import assert from "node:assert/strict";
import { recordSignup, signupAddress } from "../server/newsletter";

test("newsletter accepts a single email and preserves plus tags", () => {
  assert.equal(signupAddress({ email: " Ana+GT@Example.org " }), "ana+gt@example.org");
  for (const email of ["", "no@domain", "a@.edu", "a@b.com,c@d.net", "a@b.edu\r\nBcc:x@y.edu", "a..b@example.com", "@a.com", "=cmd@a.com"]) {
    assert.throws(() => signupAddress({ email }));
  }
  assert.throws(() => signupAddress({ email: "x@y.edu", cc: "x@z.edu" }));
});

test("newsletter posts just the encoded address, and requires an acknowledgement", async () => {
  await recordSignup("ana+gt@example.org", async (url, init) => {
    assert.equal(new URL(String(url)).hostname, "docs.google.com");
    assert.equal(init?.method, "POST");
    assert.equal(init?.redirect, "error");
    assert.equal(String(init?.body), "entry.1801085889=ana%2Bgt%40example.org");
    return new Response("Your response has been recorded.");
  });
  for (const status of [200, 400, 503]) {
    await assert.rejects(recordSignup("ana@example.org", async () => new Response("Closed", { status })));
  }
});
