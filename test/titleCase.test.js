import test from "node:test";
import assert from "node:assert/strict";
import { titleCase, greet } from "../src/index.js";

test("titleCase is exported and is callable", () => {
  assert.equal(typeof titleCase, "function");
  assert.equal(titleCase("ada"), "Ada");
});

test("titleCase: multi-word lowercase", () => {
  assert.equal(titleCase("ada lovelace"), "Ada Lovelace");
});

test("titleCase: all caps", () => {
  assert.equal(titleCase("ADA"), "Ada");
});

test("titleCase: trims and collapses whitespace", () => {
  assert.equal(titleCase("  extra   spaces "), "Extra Spaces");
});

test("titleCase: empty string", () => {
  assert.equal(titleCase(""), "");
});

test("titleCase: non-string returns empty string", () => {
  assert.equal(titleCase(123), "");
});

test("greet uses titleCase for non-empty string names", () => {
  assert.equal(greet("ada lovelace"), "Hello, Ada Lovelace!");
});

test("greet keeps legacy world fallback for empty/missing name", () => {
  assert.equal(greet(""), "Hello, world!");
  assert.equal(greet(undefined), "Hello, world!");
});
