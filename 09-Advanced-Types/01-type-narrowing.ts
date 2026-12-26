// Type Guards
type MyType = string | number;

function exampleFunction(value: MyType): void {
    if (typeof value === "string") {
        console.log(value.toLocaleUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

exampleFunction("hello"); // HELLO
exampleFunction(2); // 2.00

// instanceof Operator
class Dog {
    bark(): void {
        console.log('Woff woff');
    }
}

class Cat {
    meow(): void {
        console.log('Meow meow');
    }
}

function animalSound(animal: Dog | Cat): void {
    if (animal instanceof Dog) {
        animal.bark();
    } else {
        animal.meow();
    }
}

const myDog = new Dog();
const myCat = new Cat();

animalSound(myDog);
animalSound(myCat);