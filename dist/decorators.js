"use strict";
// // function Logger(target: Function){
// //     console.log("Class Created");
// //     console.log(target.name);
// // }
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
// // @Logger
// // class User{
// //     constructor(){
// //         console.log("User constructor")
// //     }
// // }
// // const user = new User()
// function LogMethod(
//     target: any,
//     propertyKey: string,
//     description: PropertyDescriptor
// )
// {
//     console.log(`Method: ${propertyKey}`);
// }
// class User {
//     @LogMethod
//     login(){
//         console.log("Login");
//     }
// }
function LogProperty(target, propertyKey) {
    console.log(`Property: ${propertyKey}`);
}
class User {
    name = "Mohit";
}
__decorate([
    LogProperty
], User.prototype, "name", void 0);
//# sourceMappingURL=decorators.js.map