"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findMax(arr) {
    if (arr.length === 0)
        return null;
    return Math.max(...arr);
}
const numberArray = [1, 2, 3, 4, 5, 6];
const numberArray2 = [];
console.log(findMax(numberArray));
console.log(findMax(numberArray2));
//# sourceMappingURL=Q3.js.map