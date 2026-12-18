import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/index.js";

test("greets a name", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
});

test("greets the world when the name is empty", () => {
  assert.equal(greet(""), "Hello, world!");
  assert.equal(greet(undefined), "Hello, world!");
});
