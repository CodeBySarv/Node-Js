// Default.js
console.log("Export Everything Using Default Export in ES6 JS");

// Create some data : 

const a = 1;
const b = "Hello";
const c = [1, 2, "Raaj", { key: "value" }];

// Export a single default object (or function, class, etc.)

export default { a, b, c };

// --------------------------------------------------------------------------------

// CommonJS : Default Export 

// const math = module.exports = {
//   add: (a, b) => a + b,
//   multiply: (a, b) => a * b
// };

