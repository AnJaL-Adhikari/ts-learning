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
function greet(person = "Anonymous") {
    return `Hello ${person}`
}
const greetResult = greet();
// const greetResult = greet("Tom Holland");
console.log(greetResult);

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
// function printMessage(message: string): void {
//     console.log(`This is my ${message}`)
// }
// printMessage("message");


function printMessage(message : string){
    console.log(`This is my ${message}`)
     return message;
}
printMessage("message");

// Never
function throwError(msg : string) : never {
    throw new Error(msg)
}

function infinteLoop() : never {
    while(true){}
}

let x : never;

function neverReturns() : never{
    while(true){}
}

x = neverReturns();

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

// Multi Dimensional Array
const singleDi : number[] = [1,2,3,4,5]
const multiDi : number[][] = [[1,2,3,4,5]]
const triple : number[][][] = [[[1,2,3,4,5]]]
console.log(singleDi)
console.log(multiDi)
console.log(triple)

// Objects
const person : {firstName : string , secondName : string , age : number} = {

    firstName : "Tom",
    secondName : "Holland",
    age : 30
}
console.log(`Name: ${person.firstName} ${person.secondName} Age: ${person.age}`)



// Using objects as function return value

function NewUser() : {userName : string, userID : number , location : string}  {
    return{
    userName : "Loki",
    userID : 1,
    location : "Asgard"
    }
}
const userResult = NewUser();
console.log(`Username: ${userResult.userName} UserID: ${userResult.userID} Location: ${userResult.location}`)


// Type Aliases
type User = {
    name: string;
    age: number;
    location: string;
}

const printUserInfo = (user: User) => {
    return `Name: ${user.name} Age: ${user.age} Location: ${user.location}`
}

const resultPrintUserInfo = printUserInfo({ name: "Loki", age: 100, location: "Asgard" });
console.log(resultPrintUserInfo);


// Optional Property
type Person = {
    name: string;
    readonly age: number;
    location?: string; //location property is optional
}

const user: Person = {
    name: "Tom Holland",
    age: 24,
}

// user.age = 15  ( Cannot assign because it is a read-only property)

console.log(`Name: ${user.name} Age: ${user.age} Location: ${user.location}`)

// Intersection Types
type Product = {
    name: string;
    quantity: number
}

type Price = {
    rate: number,
    profit: number
}

type ProductPrice = Product & Price;

const order: ProductPrice = {
    name: "Pencil",
    quantity: 10,
    rate: 10,
    profit: 2
}

console.log(`Name: ${order.name} Quantity: ${order.quantity} Rate: ${order.rate} Profit: ${order.profit}`);

// Unions 
let password : string | number = 20;

type UserDetails = {
    name: string;
    age : number;
    location: string;
}

type AccountDetails = {
    email : string;
    password: string;
}

let userOne : UserDetails | AccountDetails = {
    // name : "TOM",
    // age: 20,
    // location : "DHARAN"

    email : "tom@gmail.com",
    password: "Tom@123"
}

const itemOne : (number | string)[] = [1,2,3,'hello']  
console.log(itemOne)

//Literal Types
let newColor : 'red' | 'crimson' | 'blue';
newColor = "red";    // Valid
//newColor = "yellow"    //Invalid
console.log(newColor);

let isTrue : true | false;
isTrue = true;
console.log(isTrue);

// Tuples
let myTuple : [number , string] 
myTuple = [2 , "Hello World"]
console.log(myTuple);

const products : (number | string)[] = ['item 1' , 12];
console.log(products)

const games : [string , number , boolean] = [ "Game1", 2 , true ];
console.log(games);

//Enums 
enum WeatherConditions {
    Sunny = "sunny",
    Cloudy = "cloudy",
    Rainy = "rainy",
    Snowy = "snowy"
}
// console.log(WeatherConditions);

const currentWeather = WeatherConditions.Snowy;
console.log(`The current weather is ${currentWeather}.`)