// // Strings 
// let myName: string = "Tom Holland"
// myName = "Spiderman"
// console.log(myName);

// //Numbers
// let favNumber: number = 8;
// console.log(favNumber);

// // Boolean 
// let tsHard: boolean = false;
// console.log(tsHard);

// let tech = "TypeScript"
// console.log(tech);

// // Any type 
// let color: any = "crimson"
// color = 20;
// color = true;
// // color();
// console.log(color)

// //  Regular Function 
// function addOne(num: number) {
//     return num + 1
// }
// const res = addOne(3)
// console.log(res)

// // Arrow Function
// const double = (x : number , y : number) => x * y;
// const result = double(2, 10);
// console.log(result);

// // Default Parameters Value
// function greet(person = "Anonymous") {
//     return `Hello ${person}`
// }
// const greetResult = greet();
// // const greetResult = greet("Tom Holland");
// console.log(greetResult);

// Regular Annotations 

// Regular Function
function double1(x: number): number {
    return x * x;
}

const double1Result = double1(2)
console.log(double1Result)

// Arrow function
const double2 = (x: number): number => {
    return x * x;
}
console.log(double2(2))

// Void 
function printMessage(message: string): void {
    console.log(`This is my ${message}`)
}
printMessage("message");


// function printMessage(message : string){
//     console.log(`This is my ${message}`)
//      return message;
// }
// printMessage("message");

// Never
// function throwError(msg : string) : never {
//     throw new Error(msg)
// }

// function infinteLoop() : never {
//     while(true){}
// }

// let x : never;

// function neverReturns() : never{
//     while(true){}
// }

// x = neverReturns();

// Array
const nums: number[] = [1, 2, 4, 6];
const str: string[] = ["one", "two", "three"];
console.log(nums)
console.log(str)

// Push items into an array
const items: string[] = [];
items.push("Bob");
console.log(items);

// Alternative syntax of Array
const numList: Array <number> = [1, 2, 3, 4, 5, 6]
console.log(numList)