"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getCHai(kind) {
    if (typeof kind === 'string') {
        return `Making ${kind} chai...`;
    }
    return `Chai order: ${kind}`;
}
function serverChai(msg) {
    if (msg) {
        return `Serving ${msg}`;
    }
    return `Serving default masala chai`;
}
function orderChai(size) {
    if (size === "small") {
        return `small cutting chai...`;
    }
    if (size === 'medium' || size === 'large') {
        return `make extra chai`;
    }
    return `chai order #${size}`;
}
class KuhladChai {
    serve() {
        return `Serving Kuhlad chai`;
    }
}
class CuttingChai {
    serve() {
        return `Serving Cutting chai`;
    }
}
function serve(chai) {
    if (chai instanceof KuhladChai) {
        return chai.serve();
    }
}
function isChaiOrder(obj) {
    return (typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function serveOrder(item) {
    if (isChaiOrder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} sugar`;
    }
    return `Serving custom chai: ${item}`;
}
function MakeChai(order) {
    switch (order.type) {
        case "masala":
            return `Masala chai`;
            break;
        case 'elaichi':
            return `elaichi chai`;
            break;
        case 'ginger':
            return `ginger chai`;
    }
}
function brew(order) {
    if ("spicelevel" in order) {
        return "Its masala chai";
    }
}
console.log(serveOrder({ type: "masala", sugar: 20 }));
console.log(MakeChai({ type: "elaichi", aroma: 10 }));
// function isStringArray(arr: unknown): arr is string[]{
// }
//# sourceMappingURL=typeNarrowing.js.map