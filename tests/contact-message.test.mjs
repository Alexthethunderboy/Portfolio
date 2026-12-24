import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { isRateLimited, readContactMessage, sendContactMessage } from "../src/lib/contact-message.ts";

const good = { name: "Ada", email: "ada@example.com", message: "Hello & welcome" };
const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

test("accepts and trims a normal message", () => {
  assert.deepEqual(readContactMessage({ ...good, name: "  Ada " }), good);
});

test("keeps line breaks out of the subject", () => {
  assert.equal(readContactMessage({ ...good, name: "Ada\r\nBcc: x@example.com" }).name, "Ada Bcc: x@example.com");
});

test("refuses missing, malformed and oversized input", () => {
  for (const bad of [null, "text", {}, { ...good, name: " " }, { ...good, message: "" }, { ...good, message: 5 },
    { ...good, email: "ada" }, { ...good, email: "a@b.co, c@d.co" }, { ...good, email: "a@b.co\nBcc:c@d.co" },
    { ...good, name: "a".repeat(101) }, { ...good, message: "a".repeat(5001) }]) {
    assert.equal(readContactMessage(bad), null);
  }
});

test("allows five sends, refuses the sixth, then recovers", () => {
  const start = 1_000_000;
  for (let i = 0; i < 5; i += 1) assert.equal(isRateLimited("one", start + i), false);
  assert.equal(isRateLimited("one", start + 6), true);
  assert.equal(isRateLimited("two", start + 6), false);
  assert.equal(isRateLimited("one", start + 11 * 60 * 1000), false);
});

test("sends to the owner, replies to the visitor, and repeats safely", async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => { calls.push({ url, ...options }); return new Response("{}", { status: 200 }); };
  await sendContactMessage(good, "owner@example.com", "test-key");
  await sendContactMessage(good, "owner@example.com", "test-key");
  const body = JSON.parse(calls[0].body);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.deepEqual([body.to, body.reply_to], [["owner@example.com"], ["ada@example.com"]]);
  assert.equal(calls[0].headers["Idempotency-Key"], calls[1].headers["Idempotency-Key"]);
});

test("reports a refused email as a failure", async () => {
  globalThis.fetch = async () => new Response("{}", { status: 403 });
  await assert.rejects(sendContactMessage(good, "owner@example.com", "test-key"), /403/);
});
