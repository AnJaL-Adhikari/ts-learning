// Type Aliases
type User = {
    name: string;
    age: number;
    location: string;
};

const printUserInfo = (user: User) => {
    return `Name: ${user.name} Age: ${user.age} Location: ${user.location}`;
};

const resultPrintUserInfo = printUserInfo({
    name: "Loki",
    age: 100,
    location: "Asgard"
});

console.log(resultPrintUserInfo);