function wrapInArray<T>(item:T): T[] {
    return [item]
}

wrapInArray("masala")
wrapInArray(42)
wrapInArray({flavour:"ginger"})

function pair <A, B> (a:A, b:B): [A, B]{
    return [a,b]
}

pair("masala",true)


interface Box<T> {
    number: number
    content: T
}

const numberBox: Box<number> = {number:10,content:10}
 
  