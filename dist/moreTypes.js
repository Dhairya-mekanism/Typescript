"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
let numericLength = response.length;
let bookString = '{"name":"One thing"}';
let bookObject = JSON.parse(bookString);
console.log(bookObject);
const inputElemnet = document.getElementById("username");
let value;
value = 'chai';
value = [1, 2, 3];
value = 2.5;
value.toUpperCase();
let newvalue;
newvalue = 'chai';
newvalue = [1, 2, 3];
newvalue = 2.5;
if (typeof newvalue === 'string') {
    newvalue.toUpperCase();
}
console.log(inputElemnet);
//# sourceMappingURL=moreTypes.js.map