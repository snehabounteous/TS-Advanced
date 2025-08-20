"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greetUser(user) {
    return `Hello, ${user.firstName} ${user.lastName}!`;
}
const user = { firstName: "Sara", lastName: "Ali" };
const greeting = greetUser(user);
console.log(greeting);
//# sourceMappingURL=Q1.js.map