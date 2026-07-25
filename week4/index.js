const chalk = require("chalk");
const fs = require("fs");

// console.log(chalk);

function addSum(a, b) {
  return a + b;
}

const sum = addSum(4, 8);
console.log(sum);
console.log(__dirname);

fs.readFile("info.txt", "utf-8", function (err, data) {
  if (err) {
    console.log(err);
  } else {
    console.log(data);
  }
});
