// ------------------------------
// String Manipulation Functions
// ------------------------------

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// ------------------------------
// Array Functions
// ------------------------------

// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (example: keep only even numbers)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// ------------------------------
// Mathematical Functions
// ------------------------------

// 8. Factorial
function factorial(n) {
    if (n < 0) return "Not defined";
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 9. Prime Number Check
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}

// ------------------------------
// Example Tests
// ------------------------------
console.log(reverseString("hello")); // "olleh"
console.log(countCharacters("hello")); // 5
console.log(capitalizeWords("javascript is fun")); // "Javascript Is Fun"

console.log(findMax([3, 7, 2, 9, 5])); // 9
console.log(findMin([3, 7, 2, 9, 5])); // 2
console.log(sumArray([3, 7, 2, 9, 5])); // 26
console.log(filterArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0)); // [2, 4, 6]

console.log(factorial(5)); // 120
console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]
