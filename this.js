//Q. Why the output is blank solve it

// let button = document.getElementById("parameterBox")

// const user = {
//   name: "Sameer",
//   greet() {
//     console.log(this.name);
//   }
// };

// button.addEventListener("click", user.greet);

//===========================================================

//Q. What will be output

// ANS.

// Because the js internally ye karta hai 
// handler=user,greet;
// handler()

// Sloution is call event like this........

// button.addEventListener("click", () => user.greet.bind(user));
                        //OR
// button.addEventListener("click", () => user.greet());

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     setTimeout(() => {
//       console.log(this.name);
//     }, );
//   }
// };

// obj.greet();//sammer

//Q. Why the output is blank solve it

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     setTimeout(function (){
//       console.log(this.name);
//     },0);
//   }
// };

// obj.greet();// undefined 

//===========================================================

//Q. What will be output

// const user = {
//   name: "Sameer",
//   greet() {

//       console.log(this.name);
//   }
// };

// const sayhi=user.greet
// sayhi()

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     function test() {
//       console.log(this.name);
//     }
//     test.call(this);

//   }
// };

// obj.greet();

//===========================================================

//Q. What will be output

// "use strict";

// const test = () => {
//   console.log(this);
// };
// test();  // empty object in node and undefined in browser

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet: function () {
//     return function () {
//       console.log(this.name);
//     };
//   }
// };

// obj.greet()();

//===========================================================

//Q. What will be output

// var name = "Global";

// const obj = {
//   name: "Sameer",
//   greet() {
//     console.log(this.name);
//   }
// };

//  (obj.greet)();

//===========================================================

//Q. What will be output

// function test() {
//   console.log(this);
// }

// const obj = {
//   test
// };

// obj.test();

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     setTimeout(function () {
//       console.log(this);
//     }, 0);
//   }
// };

// obj.greet();

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     return function () {
//       return () => {
//         console.log(this.name);
//       };
//     };
//   }
// };

// obj.greet()()();

//===========================================================

//Q. What will be output

// var name = "Global";

// const obj = {
//   name: "Sameer",
//   greet() {
//     console.log(this.name);
//   }
// };

// setTimeout(obj.greet, 0);

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     arguments[0]();
//   }
// };

// obj.greet(function () {
//   console.log(this.name);
// });

//===========================================================

//Q. What will be output

// "use strict";

// function test() {
//   console.log(this);
// }
// test()

//===========================================================

//Q. What will be output

// const obj = { test };
// obj.test();

// const obj = {
//   name: "Sameer",
//   greet() {
//     return function () {
//       return () => {
//         console.log(this.name);
//       };
//     }.call(this);
//   }
// };

// obj.greet()();

//===========================================================

//Q. What will be output

// const obj = {
//   name: "Sameer",
//   greet() {
//     return function () {
//       console.log(this.name);
//     };
//   }
// };

// obj.greet()();


