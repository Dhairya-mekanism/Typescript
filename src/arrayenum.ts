const chaiFlavours: string[] = ["Masala","Adrak"];
const chaiPrice: number[] = [10,20];

const rating: Array<number> = [4.5,5.0];

type Chai = {
    name:string;
    price: number;
}

const menu: Chai[] = [{name:"Adrak",price:100}, {name:"Adrak",price:100}];

const cities: readonly string[] = ["dehli","ahmedabad"];
//cities.push('pune')

const table : number[][] = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

let chaiTuple:[string,number];

chaiTuple = ["masala", 20]
// chaiTuple = [20,"Masala"]

let userInfo: [string,number,boolean?];
userInfo = ['Dhairya', 19, true]

const location: readonly [number,number] = [28.66,39.12];

const chaiItems: [name: string, price:number] = ["Masala", 20];

enum cupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = cupSize.LARGE

enum Status{
    Pending = 100,
    Served, // 101
    Cancelled // 102
}

enum ChaiType {
    MASALA = 'masala',
    GINGER = 'Ginger'
}

const x = ChaiType.GINGER
console.log(x)
 