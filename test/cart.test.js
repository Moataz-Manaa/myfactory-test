import assert from "node:assert/strict";
import { test } from "node:test";

import { total } from "../src/cart.js";

test("an empty cart costs nothing", () => {
  assert.equal(total([]), 0);
});

test("the total counts every item", () => {
  const items = [
    { price: 250, quantity: 2 },
    { price: 100, quantity: 1 },
  ];
  assert.equal(total(items), 600);
});
