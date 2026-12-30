"use strict";
// class Chai {
//     flavour: string;
//     price: number;
Object.defineProperty(exports, "__esModule", { value: true });
//     constructor(flavour: string){
//         this.flavour = flavour;
//         console.log(this);
//     }
//     // constructor(flavour: string, price:number){
//     //     this.flavour = flavour;
//     //     this.price = price;
//     // }
// }
// const masalaChai = new Chai("Ginger")
// masalaChai.flavour = "masala";
// masalaChai.price = 100;
class Chai {
    flavour = "Masala";
    secret = "cardamon";
    shopName = "Chai corner";
    reveal() {
        return this.secret;
    }
}
class brunch extends Chai {
    getName() {
        return this.shopName;
    }
}
const c = new brunch();
console.log(c.getName());
class EkChai {
    flavour;
    static shopName = "Chaicode cafe";
    constructor(flavour) {
        this.flavour = flavour;
    }
}
console.log(EkChai.shopName);
class Drink {
}
class MyChai extends Drink {
    make() {
        console.log("Brewing Chai");
    }
}
class Heater {
    heat() { }
}
class ChaiMaker {
    heater;
    constructor(heater) {
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
//# sourceMappingURL=oops.js.map