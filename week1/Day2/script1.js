/*
taking input from the user
function myFunction() {
  let person = prompt("Please enter your name");
  if (person != null) {
    document.getElementById("demo").innerHTML =
      "Hello " + person + "! I really love You";
  }
}
*/
// var a = 3;
// a = "Saiju";
// a = true;
// console.log(a);

// let favName = "Saiju";
// const age = 21;
// console.log(favName);
// console.log(age);

// var isStudent = true;
// console.log(isStudent);
// isStudent = 34;
// isStudent = "Saiju";
// console.log(isStudent);

// we will not use the 'var' to declare the variables rather we use let & const
// we can not change the value of the variable declared using the 'const' keyword
// we will mostly use the 'let' keyword to declare variables.

// Data types in javascript:- number, string, boolean, array, etc.
// let user1 = "Saiju";
// let user2 = "Chirag";
// let user3 = "Manav";
// console.log(user1);

// let users = ["Saiju", "Chirag", "Manav", "I doesn't exist"];
// console.log(users[3]);

// Operators in Javascript:- arithmetic, logical, comparison operators, etc.
// let number = 23;
// let isTrue = true && false;
// let isEqual = 10 === 10;

// Functions in javascript:-
// function sum(a, b) {
//   let totalSum = a + b;
//   return totalSum;
// }
// console.log(sum(2, "3"));

// function canVote(age) {
//   if (age > 18) {
//     return true;
//   } else {
//     return false;
//   }
// }
// let ans = canVote(32);
// console.log(ans);

// Loops in javascript:-
// let users = ["Saiju", "Chirag", "Manav", "I doesn't exist"];

// for (let i = 0; i < 4; i++) {
//   console.log(users[i]);
// }

// Objects in javascript:-
// let user = {
//   name: "Saiju",
//   age: 21,
//   gender: "Mrs.",
// };
// console.log(user.name + " is " + user.age + " years old.");
// function greet(user) {
//   console.log("Hi " + user.gender + user.name + ", I really love you.");
//   if (user.age < 18) {
//     console.log(user.name + " you can not vote!");
//   } else {
//     console.log(user.name + " can vote!");
//   }
// }
// greet(user);

// Arrays in Javascript:-
// let user = ["Saiju", "Chirag", "Manav", "I doesn't exist"];
// console.log(user[3]);

// Array of objects:-
// let user = [
//   {
//     name: "Saiju",
//     age: 21,
//   },
//   {
//     name: "Chirag",
//     age: 20,
//   },
// ];
// console.log(user[0].age);
// Question:-
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let even_Num = numbers.filter((num) => num % 2 == 0);
// // used filter method to extract even number array.
// console.log(even_Num);

// nested objects:-
// let user = [
//   "Chirag",
//   "Manav",
//   {
//     name: "Saiju",
//     age: 21,
//     gender: "female",
//     country: ["India", { city: "Haryana" }],
//   },
// ];
// console.log(user[2].country[1]);

// Question:-
let person = [
  {
    name: "Saiju",
    age: 21,
    gender: "female",
  },
  {
    name: "Chirag",
    age: 20,
    gender: "male",
  },
  {
    name: "Manav",
    age: 17,
    gender: "male",
  },
  {
    name: "Somya",
    age: 18,
    gender: "female",
  },
];
// let result = person.filter((user) => user.age > 18).map((user) => user.name);
let result = person
  .filter((user) => user.age > 18 && user.gender == "male")
  .map((user) => user.name);
// used "map()" method to get only name as output.
console.log(result);
