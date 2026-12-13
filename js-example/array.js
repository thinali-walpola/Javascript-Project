let colors = ["red", "green", "blue"];

colors.splice(1, 1);

console.log(colors);

let color = ["red", "green", "blue"];

color.splice(1, 1, "yellow", "purple");

console.log(color);

console.log("Try clicking the Run button.");
let clr = ["red", "green", "blue"];

clr.splice(1, 2, "yellow", "purple");

console.log(clr);

let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 2, 6, 7, 8);

console.log(numbers); // [1, 6, 7, 8, 4, 5]

let number = [10, 20, 30, 40, 50];

number.splice(2, 1, 100, 200);

console.log(number);

let original = [1, 2, 3, 4, 5];
let copy = [...original];
copy.splice(2, 1, 6);

console.log(original); // [1, 2, 3, 4, 5]
console.log(copy);     // [1, 2, 6, 4, 5]

let fruits = ["apple", "banana", "orange"];
let newFruits = [...fruits];

newFruits.splice(0, 1, "mango");

console.log(fruits);
console.log(newFruits);

let array = [1, 2, 3, 4, 5];
array.splice(0);

console.log(array); // []

array.splice(2);

console.log(array); // []

let n = [10, 20, 30, 40, 50, 30, 60];
console.log(n.includes(30, 3)); // true
console.log(n.includes(30, 4)); // true


let mixedArray = [1, "2", 3, "4", 5];
console.log(mixedArray.includes(2));  // false
console.log(mixedArray.includes("2")); // true

let arr = [1, 2, 3, 4, 5];
console.log(arr.includes(3, 3));
let arr = [1, 2, 3, 4, 5];

console.log(arr.includes(3, 0)); // true
console.log(arr.includes(3, 1)); // true
console.log(arr.includes(3, 2)); // true
console.log(arr.includes(3, 3)); // false
console.log(arr.includes(3, 4)); // false

let fruits = ["apple", "banana", "orange", "mango"];

console.log(fruits.includes("banana", 2));

const originalArray = [1, 2, 3];
const copyArray = [].concat(originalArray);

console.log(copyArray); // [1, 2, 3]
console.log(copyArray === originalArray); // false


const originalArray = [1, 2, 3];
const copyArray = originalArray.slice();

console.log(copyArray); // [1, 2, 3]
console.log(copyArray === originalArray); // false