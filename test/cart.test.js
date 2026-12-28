import assert from "node:assert/strict";
import { test } from "node:test";

import { isEmpty, total } from "../src/cart.js";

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

test("isEmpty: a cart without items is empty", () => {
  assert.equal(isEmpty([]), true);
});

test("isEmpty: a cart with only items of quantity 0 is empty", () => {
  assert.equal(isEmpty([{ price: 250, quantity: 0 }]), true);
});

test("isEmpty: a cart with something in it is not empty", () => {
  const items = [
    { price: 250, quantity: 0 },
    { price: 100, quantity: 1 },
  ];
  assert.equal(isEmpty(items), false);
});
