// Q. What will be output

// function normalFn(){
//     console.log(arguments)
// }

// normalFn("hello")

//===========================================================

//Q. Check if a string is palindrome

//Ans.

// function isPalindrome(str) {
//   // Step 1: Normalize the input
//   const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");

//   // Step 2: Two-pointer approach
//   let left = 0;
//   let right = cleaned.length - 1;

//   while (left < right) {
//     if (cleaned[left] !== cleaned[right]) {
//       return false;
//     }
//     left++;
//     right--;
//   }

//   return true;
// }
// console.log(isPalindrome("A man a plan a canal Panama")); // true
// console.log(isPalindrome("madam")); // true
// console.log(isPalindrome("hello")); // false
// console.log(isPalindrome("RaceCar!")); // true
// console.log(isPalindrome("Was it a car or a cat I saw?")); // true

//===========================================================

// Q. Write a function that only runs once

//Ans.

// function once(fn) {
//   let done = false;  
//   let result;
//   return function (...args) {
//     if (!done) { // true
//       result = fn.apply(this, args);
//       done = true;
//     }
//     return result;
//   };
// }

// function greet(name) {
//   console.log("Hello " + name);
//   return "Done";
// }

// const onlyOnce = once(greet);

// console.log(onlyOnce("Dhruv"));
// console.log(onlyOnce("Ankit"));
// console.log(onlyOnce("Pagal"));


// done = false
// !done = true   → function chalega ✅

// done = true
// !done = false  → function nahi chalega ❌

//===========================================================

//Q. Write pipe() function

//===========================================================

//Q.Polyfill for bind()

// Ans. 

// Function.prototype.myBind = function (context, ...boundArgs) {
//   const fn = this;
//   return function (...args) {
//     return fn.apply(context, [...boundArgs, ...args]);
//   };
// };

//===========================================================

