// MODULE 11 · PRACTICE WORKSHEET
// Fundamentals of Strings & Objects


// Task 1.1 — Spot the Difference
let str = "hello";
let arr = ["h", "e", "l", "l", "o"];
// Log str.length and arr.length. What do you notice?
console.log(str.length);
console.log(arr.length)
// Try str[0] and arr[0]. Do both work the same way?
console.log(str[0]);
console.log(arr[0]);
// Try str.push("!") — what happens? Why does this fail for strings but not arrays?
str[0] = "P"; //did not worked, cause string is immutable
console.log(str)
arr[0] = "P"; //array is mutable
console.log(arr)

// Task 1.2 — Convert Between Them
// Convert the string "JavaScript" into an array of characters.
const sentence = "JavaScript";
console.log(sentence.split(""));

// Convert the array ["c", "a", "t"] back into a single string "cat".
const name = ["c", "a", "t"];
const newValue = name.join('');
console.log(newValue)