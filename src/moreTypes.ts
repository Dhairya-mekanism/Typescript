let response: any = "42"

let numericLength:number = (response as string).length

type Book = {
    name: string
}

let bookString = '{"name":"One thing"}';
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject);

const inputElemnet = document.getElementById("username") as HTMLInputElement


let value: any
value = 'chai'
value = [1,2,3]
value = 2.5
value.toUpperCase()

let newvalue: unknown

newvalue = 'chai'
newvalue = [1,2,3]
newvalue = 2.5

if(typeof newvalue ==='string'){
    newvalue.toUpperCase()
}

console.log(inputElemnet);