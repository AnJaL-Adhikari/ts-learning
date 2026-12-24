// Generic Key-Value Function

function getRandomKeyValuePair<T>(obj: { [key: string]: T }): {
    key: string;
    value: T;
} {
    const keys = Object.keys(obj);
    const randKey = keys[Math.floor(Math.random() * keys.length)];

    return {
        key: randKey,
        value: obj[randKey]
    };
}

// String Object
const stringObj = { a: 'apple', b: 'banana', c: 'cherry' };

const res = getRandomKeyValuePair<string>(stringObj);
console.log(res);


// Number Object
const numberObj = { one: 1, two: 2, three: 3 };

const randomNumberPair = getRandomKeyValuePair<number>(numberObj);
console.log(randomNumberPair);