// Union Types
let password: string | number = 20;

type UserDetails = {
    name: string;
    age: number;
    location: string;
};

type AccountDetails = {
    email: string;
    password: string;
};

let userOne: UserDetails | AccountDetails = {
    email: "tom@gmail.com",
    password: "Tom@123"
};

const itemOne: (number | string)[] = [1, 2, 3, "hello"];

console.log(itemOne);