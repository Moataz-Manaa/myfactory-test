/** The total price of a cart, in cents. Items are { price, quantity }. */
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/** Whether a cart has nothing in it. Items with quantity 0 don't count. */
export function isEmpty(items) {
  return items.every((item) => item.quantity === 0);
}
