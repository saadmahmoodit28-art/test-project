const test = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("./hello");

test("greet defaults to World", () => {
  assert.equal(greet(), "Hello, World!");
  assert.equal(greet("   "), "Hello, World!");
});

test("greet uses provided name", () => {
  assert.equal(greet("Saad"), "Hello, Saad!");
});
