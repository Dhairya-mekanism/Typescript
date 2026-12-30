function getCHai(kind:string | number ){
    if (typeof kind ==='string'){
        return `Making ${kind} chai...`

    }
    return `Chai order: ${kind}`
} 

function serverChai(msg?:string){
    if(msg){
        return `Serving ${msg}`;
    }
    return `Serving default masala chai`;
}

function orderChai(size: "small" | "medium" | "large" | number){
    if(size === "small"){
        return `small cutting chai...`
    }
    if(size === 'medium' || size === 'large'){
        return `make extra chai`
    }
    return `chai order #${size}`
}

class KuhladChai {
    serve(){
        return `Serving Kuhlad chai`
    }
}

class CuttingChai {
    serve(){
        return `Serving Cutting chai`
    }
}

function serve(chai: KuhladChai | CuttingChai){
    if(chai instanceof KuhladChai){
        return chai.serve()
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj:any): obj is ChaiOrder{
    return(
        typeof obj === "object" && 
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number" 
    )
}

function serveOrder (item:ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`
}

type MasalaChai = { type: "masala"; spicelevel: number};
type GingerChai = {type:"ginger"; amount: number};
type ElaichiChai = {type:"elaichi", aroma: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order: Chai){
    switch(order.type){
        case "masala":
            return `Masala chai`;
            break;
    
        case 'elaichi':
            return `elaichi chai`;
            break;
        case  'ginger':
            return `ginger chai`;
            
    }
}

function brew(order: MasalaChai | GingerChai | ElaichiChai){
    if("spicelevel" in order){
        return "Its masala chai"
    }
}

console.log(serveOrder({type:"masala",sugar:20}))
console.log(MakeChai({type:"elaichi",aroma:10}))

// function isStringArray(arr: unknown): arr is string[]{

// }