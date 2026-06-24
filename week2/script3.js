const fs = require("fs");
function setTimeoutPromisified(duration) {
  return new Promise(function (resolve) {
    setTimeout(resolve, duration);
  });
}

// function callback() {
//   console.log("5 second has passed");
// }
// setTimeoutPromisified(5000).then(callback);

function readFileAsync() {
  return new Promise(function (resolve, reject) {
    fs.readFile("a.txt", "utf-8", function (err, data) {
      if (err) {
        reject("file not found");
      } else {
        resolve(data);
      }
    });
  });
}
readFileAsync()
  .then(function (data) {
    console.log("File has been read" + data);
  })
  .catch(function (e) {
    console.log(e);
  });

async function solve() {
  await setTimeoutPromisified(1000);
  console.log("hi");
  await setTimeoutPromisified(3000);
  console.log("hello");
  await setTimeoutPromisified(5000);
  console.log("hi there");
}
solve();
console.log("after solve function");

// callback hell
// setTimeout(function () {
//   console.log("hi");
//   setTimeout(function () {
//     console.log("hello");
//     setTimeout(function () {
//       console.log("hi there");
//     }, 5000);
//   }, 3000);
// }, 1000);
// console.log("Outside the callback hell");
