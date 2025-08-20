"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const products = [
    { name: "Pen", price: 12 },
    { name: "Laptop", price: 1200 },
];
function getProductNames(items) {
    return items.map(item => item.name);
}
console.log(getProductNames(products));
//# sourceMappingURL=Q4.js.map