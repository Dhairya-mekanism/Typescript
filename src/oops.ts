// class Chai {
//     flavour: string;
//     price: number;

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
    public flavour:string = "Masala";
    private secret: string = "cardamon";
    protected shopName:string = "Chai corner";
    reveal(){
        return this.secret;
    }
}

class brunch extends Chai{
    getName(){
        return this.shopName
    }
}

const c = new brunch()
console.log(c.getName())

class EkChai {
    static shopName = "Chaicode cafe"

    constructor(public flavour: string){}
}
console.log(EkChai.shopName);

abstract class Drink {
    abstract make(): void 
}

class MyChai extends Drink{
    make() {
        console.log("Brewing Chai");
    }
}

class Heater {
    heat(){}
}

class ChaiMaker{
    constructor(private heater: Heater){}
    make(){
        this.heater.heat
    }
}