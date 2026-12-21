// Interfaces with Methods
interface Person3 {
    firstName: string;
    lastName: string;
    age: number;
    sayHello(): void;
}

function greet(person: Person3) {
    console.log(`Hello, ${person.firstName} ${person.lastName}`);
    person.sayHello();
}

const victor: Person3 = {
    firstName: "Victor",
    lastName: "Doom",
    age: 32,
    sayHello() {
        console.log("Hi There");
    }
};

const thor: Person3 = {
    firstName: "Thor",
    lastName: "Avenger",
    age: 32,
    sayHello() {
        console.log("How are you?");
    }
};

greet(victor);
greet(thor);