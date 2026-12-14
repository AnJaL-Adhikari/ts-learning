// Strings 
let myName: string = "Tom Holland"
myName = "Spiderman"
console.log(myName);

//Numbers
let favNumber: number = 8;
console.log(favNumber);

// Boolean 
let tsHard: boolean = false;
console.log(tsHard);

let tech = "TypeScript"
console.log(tech);

// Any type 
let color: any = "crimson"
color = 20;
color = true;
// color();
console.log(color)

//  Regular Function 
function addOne(num: number) {
    return num + 1
}
const res = addOne(3)
console.log(res)

// Arrow Function
const double = (x : number , y : number) => x * y;
const result = double(2, 10);
console.log(result);

// Default Parameters Value
function greet(person = "Anonoymous") {
    return `Hello ${person}`
}
const greetResult = greet();
// const greetResult = greet("Tom Holland");
console.log(greetResult);

