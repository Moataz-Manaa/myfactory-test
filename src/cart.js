/** The total price of a cart, in cents. Items are { price, quantity }. */
export function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
