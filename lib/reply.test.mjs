import assert from "node:assert/strict";
import { test } from "node:test";
import { gmailComposeUrl, mailtoUrl, whatsappUrl } from "./reply.ts";

test("Gmail link encodes every value", () => {
  const url = new URL(gmailComposeUrl("sara+brief@example.com", "Sara & Omar"));
  assert.equal(url.origin + url.pathname, "https://mail.google.com/mail/");
  assert.equal(url.searchParams.get("view"), "cm");
  assert.equal(url.searchParams.get("fs"), "1");
  assert.equal(url.searchParams.get("to"), "sara+brief@example.com");
  assert.equal(url.searchParams.get("su"), "Your project brief — Clarity Media Production");
  assert.match(url.searchParams.get("body"), /^Hello Sara & Omar,\n\nThank you for contacting/);
  assert.ok(!gmailComposeUrl("a@b.com", "x y").includes(" "));
});

test("mailto fallback carries the same subject and body", () => {
  const url = mailtoUrl("sara@example.com", "Sara");
  assert.ok(url.startsWith("mailto:sara@example.com?subject="));
  assert.ok(decodeURIComponent(url).includes("Hello Sara,"));
});

test("WhatsApp link uses digits and an encoded text, also for Arabic names", () => {
  const url = whatsappUrl("201095767137", "سارة أحمد");
  assert.ok(url.startsWith("https://wa.me/201095767137?text="));
  assert.ok(decodeURIComponent(url).includes("Hello سارة أحمد,"));
  assert.ok(!url.includes(" "));
});
