"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const defaultOrder = {
    id: 0,
    customer: "John",
    items: [],
    status: "pending"
};
function createOrder(customer, items) {
    return { ...defaultOrder, id: Date.now(), customer, items };
}
function updateOrder(order, updates) {
    return { ...order, ...updates };
}
function getOrderSummary(order) {
    return `${order.customer} - ${order.status}: ${order.items.length} items`;
}
console.log(createOrder(defaultOrder.customer, defaultOrder.items));
console.log(updateOrder(defaultOrder, { status: "shipped" }));
console.log(getOrderSummary(defaultOrder));
//# sourceMappingURL=Q6.js.map