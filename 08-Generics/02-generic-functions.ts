// Generic Functions

function uniqueDataTypesFunc<Type>(item: Type, defaultValue: Type): [Type, Type] {
    return [item, defaultValue];
}

// Using Generics with different data types

const num1 = uniqueDataTypesFunc<number>(1, 2);
const str1 = uniqueDataTypesFunc<string>("Something", "New");
const bool1 = uniqueDataTypesFunc<boolean>(true, false);

console.log(num1);
console.log(str1);
console.log(bool1);


// Using Generics with an Interface

interface Dog {
    name: string;
    breed: string;
}

const dog1 = uniqueDataTypesFunc<Dog>(
    { name: "Buddy", breed: "Labrador" },
    { name: "Default", breed: "Unknown" }
);

console.log(dog1);