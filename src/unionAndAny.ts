let subs:number | string = '1M'

let request: 'pending' | 'success' | 'error'

request  = 'success'

let seats: 'aisle' | 'window' | 'middle' = 'aisle';

seats = 'window';

const orders = ['12','24','28', '42'];

let currentorder:string | undefined;

for (let order of orders){
    if(order === '28'){
        currentorder = order
        break
    }
    currentorder = '11'
}

console.log(currentorder);