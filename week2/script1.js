// function sum(a, b) {
//   // return a + b;
//   return parseInt(a) + b;
//   // "parseInt" converts string or any type into "Int" datatpe.
// }

// let ans = sum("3", 5);
// console.log(ans);

// function sum2(n) {
//   let ans = 0;
//   for (let i = 1; i <= n; i++) {
//     ans = ans + i;
//   }
//   return ans;
// }

// let ans2 = sum2(9);
// console.log(ans2);

// Reading a file
// const fsa = require("fs");
// // Synchronous code
// const data1 = fsa.readFileSync("./a.txt", "utf-8");
// console.log(data1);
// const data2 = fsa.readFileSync("./b.txt", "utf-8");
// console.log(data2);

// Asynchronous code better than above. It runs all the tasks at once simultaneously.
// Because it takes less time than Synchronous code and keep on switching between the tasks.
// const fsa = require("fs");
// function run(err, data) {
//   console.log(data);
// }
// fsa.readFile("./a.txt", "utf-8", run);
// // console.log(data1);
// fsa.readFile("./b.txt", "utf-8", run);
// setTimeout(run, 5000);
// // console.log(data2);

// Functional arguments: passing a function as an argument to another function.
// function sum(a, b) {
//   return a + b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function operations(a, b, op) {
//   return op(a, b);
// }
// console.log(operations(3, 4, multiply));

// setTimeout or callback functions:
console.log("hi");
function timeout() {
  console.log("Saurav");
}
setTimeout(timeout, 5000);
console.log("there,");
