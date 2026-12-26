// Generic Function to Reverse a Pair
function reversePair<T, U>(value1: T, value2: U): [U, T] {
    return [value2, value1];
}

const reversedPair = reversePair("Hello", 2);

console.log(reversedPair);