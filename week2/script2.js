// class Rectangle {
//   // here width, height, color are the properties of the class.
//   // "constructor" initialise the object in the class in a way.
//   constructor(width, height, color) {
//     this.width = width;
//     this.height = height;
//     this.color = color;
//   }

//   area() {
//     const area = this.width * this.height;
//     return area;
//   }

//   paint() {
//     console.log("Color of rectangle is " + this.color);
//   }
// }
// const rect = new Rectangle(2, 4, "red");
// const area = rect.area();
// console.log(area);
// let ans3 = rect.paint();
// console.log(ans3);

// class Circle extends Rectangle {
//   constructor(radius, color) {
//     super(0, 0, color);
//     this.radius = radius;
//   }
//   area() {
//     let area = this.radius * this.radius * Math.PI;
//     return area;
//   }
//   painting() {
//     console.log("Color of circle is " + this.color);
//   }
// }
// let cir = new Circle(10, "blue");
// let area2 = cir.area();
// console.log(area2);
// cir.painting();

// another example --------------------------------------------------------------------
// class Person {
//   // here name, age, gender are the properties of the class.
//   constructor(name, age, gender) {
//     this.name = name;
//     this.age = age;
//     this.gender = gender;
//   }
//   sentence() {
//     let line = this.name + " is " + this.age + " years old.";
//     console.log(this);
//     return line;
//   }
//   her_gender() {
//     return this.name + " is a " + this.gender + ".";
//   }
// }
// let per = new Person("Saijal", 22, "female");
// let ans = per.sentence();
// console.log(ans);
// let ans2 = per.her_gender();
// console.log(ans2);

// Date method in Javascript--------------------------------------------------------------
// let time = new Date();
// let day = time.toISOString().slice(0, 10);
// let day2 = time.toLocaleTimeString();
// let now = time.getTime();
// console.log(day2);
// console.log(now);
// const today = new Date();
// const birthday = new Date("December 17, 1995 03:24:00"); // DISCOURAGED: may not work in all runtimes
// const birthday2 = new Date("1995-12-17T03:24:00"); // This is standardized and will work reliably
// const birthday3 = new Date(1995, 11, 17); // the month is 0-indexed
// const birthday4 = new Date(1995, 11, 17, 3, 24, 0);
// const birthday5 = new Date(628021800000); // passing epoch timestamp
// console.log(birthday.toLocaleTimeString());
// console.log(birthday2.getTime());
// console.log(birthday3.getMonth());
// console.log(birthday4.getDate());
// console.log(birthday5.getTime());

// Map methos in Javascript  -----------------------------------------------------------
// const map = new Map();
// map.set("name", "Alice");
// map.set("age", 30);
// console.log(map.get("name"));

// --------------------------------------------------------------------------------------
// Promises in Javascript.
// function setTimeoutPromisified(ms) {
//   // returns an object of the promise class.
//   let p = new Promise((resolve) => setTimeout(resolve, ms));
//   return p;
// }
// function callback() {
//   console.log("3 seconds have passed");
// }
// setTimeoutPromisified(3000).then(callback);

// function random(resolve) {
//   setTimeout(resolve, 3000);
// }
// let p = new Promise(random);
// console.log(p);

// function callback2() {
//   console.log("my name is saurav");
// }
// p.then(callback2);

// --------------------------------------------------------------------------------------
// let fs = require("fs");
// function readTheFile(sendTheFinalValueHere) {
//   fs.readFile(
//     "/Users/sauravmalik/Desktop/Cohort-3/week2/a.txt",
//     "utf-8",
//     function (err, data) {
//       sendTheFinalValueHere(data);
//     }
//   );
// }
// function readFile(fileName) {
//   return new Promise(readTheFile);
// }
// let p = readFile();

// function callback3(contents) {
//   console.log(contents);
// }
// p.then(callback3);

function setTimeoutPromisified(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function solve() {
  await setTimeoutPromisified(1000);
  console.log("hi");
  await setTimeoutPromisified(3000);
  console.log("hello");
  await setTimeoutPromisified(5000);
  console.log("hi there");
}

solve();
