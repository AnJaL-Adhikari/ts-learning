// Class Properties
class Person1 {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const person1 = new Person1("John", 20);

console.log(person1);