// Default Parameters
function greeting(person = "Anonymous") {
    return `Hello ${person}`;
}

const greetResult = greeting();
// const greetResult = greet("Tom Holland");

console.log(greetResult);