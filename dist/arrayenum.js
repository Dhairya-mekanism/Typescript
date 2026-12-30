"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chaiFlavours = ["Masala", "Adrak"];
const chaiPrice = [10, 20];
const rating = [4.5, 5.0];
const menu = [{ name: "Adrak", price: 100 }, { name: "Adrak", price: 100 }];
const cities = ["dehli", "ahmedabad"];
//cities.push('pune')
const table = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let chaiTuple;
chaiTuple = ["masala", 20];
// chaiTuple = [20,"Masala"]
let userInfo;
userInfo = ['Dhairya', 19, true];
const location = [28.66, 39.12];
const chaiItems = ["Masala", 20];
var cupSize;
(function (cupSize) {
    cupSize[cupSize["SMALL"] = 0] = "SMALL";
    cupSize[cupSize["MEDIUM"] = 1] = "MEDIUM";
    cupSize[cupSize["LARGE"] = 2] = "LARGE";
})(cupSize || (cupSize = {}));
const size = cupSize.LARGE;
var Status;
(function (Status) {
    Status[Status["Pending"] = 100] = "Pending";
    Status[Status["Served"] = 101] = "Served";
    Status[Status["Cancelled"] = 102] = "Cancelled"; // 102
})(Status || (Status = {}));
var ChaiType;
(function (ChaiType) {
    ChaiType["MASALA"] = "masala";
    ChaiType["GINGER"] = "Ginger";
})(ChaiType || (ChaiType = {}));
const x = ChaiType.GINGER;
console.log(x);
//# sourceMappingURL=arrayenum.js.map