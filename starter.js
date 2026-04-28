// Leo Mulholland
// April 28th, 2026
// Convert Traditional Functions to Arrow Functions

// TODO 1: Rewrite each traditional function as an arrow function
// TODO 2: Then call each function and make sure the function works!

// Converts kilometers to miles
// Traditional function
// function convertToMiles(kilometers) {
//   return kilometers * 0.621371;
// }

// Calculates perimeter of a rectangle
// Traditional function
// function calcRectPerimeter(length, width) {
//   return 2 * (length + width);
// }

// Builds a product description using a template string
// Traditional function
// function describeProduct(name, price) {
//   return `The ${name} costs $${price.toFixed(2)}.`;
// }

// Display user profile
// Traditional function
// function showUserProfile(name, age, city) {
//   return `${name} is ${age} years old and lives in ${city}.`;
// }

// TODO 3: REWRITE YOUR FUNCTIONS AS ARROW FUNCTIONS BELOW THIS LINE


const convertToMiles = (kilometers) => kilometers * 0.621371;
console.log(convertToMiles(50));

const calcRectPerimeter = (length, width) => (length + width) * 2;
console.log(calcRectPerimeter(5,10));

const describeProduct = (food, price) => `The ${food} costs $${price.toFixed(2)}.`;

const food = `Candy`;
console.log(describeProduct(food, 6.99));

const showUserProfile = (name, age, city) => `${name} is ${age} years old and lives in ${city}.`;
const name = `John`
const city = `Traverse City`
console.log(showUserProfile(name, 18, city));
// TODO 4: Use console.log() to display each function's output