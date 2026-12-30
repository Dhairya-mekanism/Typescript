"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let subs = '1M';
let request;
request = 'success';
let seats = 'aisle';
seats = 'window';
const orders = ['12', '24', '28', '42'];
let currentorder;
for (let order of orders) {
    if (order === '28') {
        currentorder = order;
        break;
    }
    currentorder = '11';
}
console.log(currentorder);
//# sourceMappingURL=unionAndAny.js.map