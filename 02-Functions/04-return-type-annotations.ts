// Regular Function
function double1(x: number): number {
    return x * x;
}

const double1Result = double1(2);

console.log(double1Result);

// Arrow Function
const double2 = (x: number): number => {
    return x * x;
};

console.log(double2(2));