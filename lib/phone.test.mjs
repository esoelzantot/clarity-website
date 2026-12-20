// Run with: npm test   (Node's built-in test runner; it runs the TypeScript file directly)
import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizePhone } from "./phone.ts";

const EG = "201095767137";

test("international numbers", () => {
  assert.equal(normalizePhone("+201095767137"), EG);
  assert.equal(normalizePhone("00201095767137"), EG);
  assert.equal(normalizePhone("201095767137"), EG);
  assert.equal(normalizePhone("+44 7700 900123"), "447700900123");
  assert.equal(normalizePhone("0044 7700 900123"), "447700900123");
});

test("local Egyptian numbers: drop the leading 0, add 20", () => {
  assert.equal(normalizePhone("01095767137"), EG);
  assert.equal(normalizePhone("1095767137"), EG);
});

test("spaces, dashes, dots and parentheses are ignored", () => {
  assert.equal(normalizePhone("+20 109 576 7137"), EG);
  assert.equal(normalizePhone("010-9576-7137"), EG);
  assert.equal(normalizePhone("(010) 9576 7137"), EG);
  assert.equal(normalizePhone("+20 (0) 109 576 7137"), EG);
  assert.equal(normalizePhone("010.9576.7137"), EG);
});

test("Arabic-Indic and Persian digits", () => {
  assert.equal(normalizePhone("٠١٠٩٥٧٦٧١٣٧"), EG);
  assert.equal(normalizePhone("+٢٠١٠٩٥٧٦٧١٣٧"), EG);
  assert.equal(normalizePhone("۰۱۰۹۵۷۶۷۱۳۷"), EG);
});

test("the default country code is a setting", () => {
  assert.equal(normalizePhone("0501234567", "971"), "971501234567");
  assert.equal(normalizePhone("0501234567", "+971"), "971501234567");
  assert.equal(normalizePhone("+201095767137", "971"), EG);
});

test("too short, too long or not a number", () => {
  assert.equal(normalizePhone(""), null);
  assert.equal(normalizePhone("   "), null);
  assert.equal(normalizePhone("abc"), null);
  assert.equal(normalizePhone("123"), null);
  assert.equal(normalizePhone("+123456"), null);
  assert.equal(normalizePhone("+1234567"), null);
  assert.equal(normalizePhone("+1234567890123456"), null); // 16 digits
  assert.equal(normalizePhone("+0000000000"), null);
});

test("length limits are 8 and 15 digits", () => {
  assert.equal(normalizePhone("+12345678"), "12345678");
  assert.equal(normalizePhone("+123456789012345"), "123456789012345");
});
