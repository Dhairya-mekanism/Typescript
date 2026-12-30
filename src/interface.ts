// type chai = {
//     type: string;
//     sugar:number;
//     strong:boolean;
// }
// function makeChai(order: chai){
//     console.log(order);
// }   

// function serveChai(order:chai){
//     console.log(order)
// }

// type TeaRecipe = {
//     water: number;
//     milk: number;
// }

// class MasalaChai implements TeaRecipe {
//     water = 100;
//     milk = 50;
// }

// interface CupSize {
//     size: "small" | "large";
// } 

// class Chai implements CupSize{
//     size: "small" | "large" = "large";
// }


// interface Response {ok:true | false}

// class responseclass implements Response{
//     ok: boolean= true
// }

// type TeaType = "masala" | "ginger" | "lemon";

// function orderChai(t:TeaType){
//     console.log(t);
// }

// type BaseChai = {teaLeaves: number}
// type Extra = {masala: number}

// type Masalachai = BaseChai & Extra

// const cup: Masalachai = {
//     teaLeaves: 2,
//     masala: 1
// }

// type User = {
//     username: string;
//     bio?: string
// }

// const u1: User = { username:"Dhairya"}
// const u2: User = {username: "Dhairya", bio:"Dhairya Jain"}

// type Config = {
//     readonly appName: string;
//     version: number
// }

// const cfg:Config = {
//     appName: "Masterji",
//     version: 1
// }
// cfg.version = 10


interface Chai {
    flavour: string
    price: number
    milk? : boolean
}

interface Shop {
    readonly id: number;
    name: string
}
const masala:Chai= {
    flavour: "masala",
    price: 30
}

const s:Shop = {id:1, name:"Chaicode cafe"}

interface discountCalculator{
    (price:number): number
}

const apply50: discountCalculator= (p)=> p*0.5  
interface TeaMachine{
    start():void
    stop():void
}

const machine: TeaMachine = {
    start(){
        console.log("Machine start")
    },
    stop(){
        console.log("Machine Stop")
    }
}

interface ChaiRating {
    [flavour: string]: number
}

const ratings :ChaiRating = {
    masala: 4.5,
    ginger: 4.5,
}

interface User {
    name: string
}
interface User{
    age: number
}

const u:User={
    name:"Dhairya",
    age:19
}

interface A {a:string}
interface B {b:string}

interface C extends A,B {}

