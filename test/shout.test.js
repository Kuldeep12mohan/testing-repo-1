import test from "node:test";
import assert from "node:assert/strict";
import { shout } from "../src/index.js";

test("shout uppercases and adds !", () => {
  assert.equal(shout("hello"), "HELLO!");
});

test("shout returns empty string for empty string input", () => {
  assert.equal(shout(""), "");
});

test("shout returns empty string for non-string input", () => {
  assert.equal(shout(undefined), "");
  assert.equal(shout(null), "");
  assert.equal(shout(123), "");
  assert.equal(shout({}), "");
});
