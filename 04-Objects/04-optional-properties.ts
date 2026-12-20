// Optional and Readonly Properties
type Person2 = {
    name: string;
    readonly age: number;
    location?: string;
};

const user: Person2 = {
    name: "Tom Holland",
    age: 24
};

// user.age = 15; // Error: Cannot modify a readonly property.

console.log(
    `Name: ${user.name} Age: ${user.age} Location: ${user.location}`
);