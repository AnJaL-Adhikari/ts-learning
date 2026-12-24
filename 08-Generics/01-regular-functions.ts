// Regular Functions Without Generics

function printNumber(item: number, defaultValue: number): [number, number] {
    return [item, defaultValue];
}

function printString(item: string, defaultValue: string): [string, string] {
    return [item, defaultValue];
}

function printBoolean(item: boolean, defaultValue: boolean): [boolean, boolean] {
    return [item, defaultValue];
}

// Function calls

const num = printNumber(12, 20);
console.log(num);

const str = printString("Hello", "World");
console.log(str);

const bool = printBoolean(true, false);
console.log(bool);