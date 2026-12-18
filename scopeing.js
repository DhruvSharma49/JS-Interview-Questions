//Q What will be output

// ANS.

// var a=200;      //var block scope follw nahi karta a ek global scope me hai
// {
//     var a=700
//      console.log("var",a)
// }

// let b=a;

// {
//     let b=400;
//     console.log("Block Scope let",b)
// }

// console.log("Global Scope let",b)
// console.log("Global Scope var",a)

//===========================================================

//Q What will be output

// ANS.

// var a=200;      //var block scope follw nahi karta a ek global scope me hai
// {
//     let a=700
// }
// let b=a;
// {
//     var b=400;      // var b already declare ho chucka hai using let b=a. Same scope ma let ka baad var se same name dubara nahib kar sakte
//     console.log("Block Scope",b)
// }

// console.log("Global Scope",b)

//===========================================================

//Q can we re-declare var?

// ANS.

// var khud se problem nahi hai — problem hoti hai let/const ke saath mix hone par.
// var x = 10;
// var x = 20;   //allowed
// console.log(x);

// let b = a;   // b already declared (let)

// {
//     var b = 400; //error
// }

// var block scope nahi maanta,var b global scope me jaakar declare hota hai,Lekin waha b pehle hi let se declare ho chuka ha

//===========================================================

//  Question can we re-declare let?

// ANS.

// let x = 10;
// let x = 20;   // SyntaxError: Identifier 'x' has already been declared

// let x = 10;

// {
//   let x = 20; // new block, new variable
//   console.log(x); // 20
// }

// console.log(x); // 10

//===========================================================

// Q What is TDZ (Temporal Dead Zone)?

// ANS.

// TDZ is the time between hoisting and initialization where accessing a let or const variable throws an error.

// In let case
// console.log(a); //ReferenceError
// let a = 10;
// a hoist ho chuka hai
// but initialize nahi hua
// // isliye TDZ me hai

// In const case

// console.log(b); // undefined
// var b = 20;     //var hoist hota hai with undefined, isliye TDZ nahi hota

// In block case
// {
//   console.log(x); // ❌ TDZ
//   let x = 5;
// }

// | Feature               | `var`                 | `let`        | `const`      |
// | --------------------- | --------------------  | -----------  |------------- |
// | Scope                 | Function scope        | Block scope  | Block scope  |
// | Re-declare same scope | ✅ Yes               | ❌ No        | ❌ No        |
// | Re-assign             | ✅ Yes               | ✅ Yes       | ❌ No        |
// | Hoisting              | ✅ Yes (`undefined`) | ✅ Yes (TDZ) | ✅ Yes (TDZ) |
// | TDZ                   | ❌ No                | ✅ Yes       | ✅ Yes       |
// | Block `{}` respect    | ❌ No                | ✅ Yes       | ✅ Yes       |
// | Must initialize       | ❌ No                | ❌ No        | ✅ Yes       | 

// IMPORTANT (const object)

// const user = { name: "Ram" };
// user.name = "Shyam"; // allowed because const value ko freeze nahi karta, sirf reference ko lock karta hai.
// console.log(user)

// const PI = 3.14;   // default
// let count = 0;    // when value changes
// var ❌ avoid

//===========================================================

//Q const me must initialize kyu hota hai ?

// ANS.

// const x; // ❌ SyntaxError
// const ka matlab hota hai constant binding
//  Matlab: ek baar value set hui = fixed
// Kis cheez ko constant rakhe?
// Baad me assign karna allowed nahi hota

//===========================================================

// Q let / var me kyu allowed hai?

// ANS.

// let a;
// a = 10; // ✅ allowed

// var b;
// b = 20; // ✅ allowed

// let aur var re-assign allow karte hain
// Unka kaam flexible variable banana hai

// TDZ angle (important)
// const y = 10; // ✔ initialized
//const bhi hoist hota hai, lekin:
// TDZ me hota hai
// Initialization ke baad hi accessible

// Agar initial value na ho:
// TDZ kab khatam hoga? ❌
// Isliye JS compile time pe hi error de deta

// "const requires initialization because it creates an immutable binding at declaration time."

// const arr = [1,2,3];
// arr.push(4); // ✅ allowed

// Reference constant hai, value nahi

//===========================================================

//Q What will be output

// let a = 200;
// let a = 400;

// ANS.

// console.log(a);

// let a =200;
//  a = 400;

//===========================================================

//Q.What will be output

// ANS.

// let a = { y: 5 };
// let b = a;

// // b.y = 10;
// b = { y: 20 };

// console.log(a.y);
// console.log(b.y);

//===========================================================

//Q.What will be outputz

// ANS.

// var a=10;

// function test(){
//     console.log(a)
//     var a=20;
// }
//  console.log(a)
// test()

//===========================================================

//Q. What will be output

// ANS.

// let a = 10;

// {
//   let a = 20;
//   console.log("Block Scope:", a);
// }

// console.log("Global Scope:", a);

//===========================================================

//Q. What will be output

// ANS.

// {
//     console.log(x)
//     var x=5
// }

//===========================================================

//Q. What will be output

// {
//     console.log(x)
//     let x=5
// }

//===========================================================

//Q. What will be output

// let a = 10;

// function foo() {
//   console.log(a);
// }

// function bar() {
//   let a = 20;
//   foo();
// }

// bar();

//===========================================================

//Q. What will be output

// console.log(a)
// var a=55;    //showing undefined
// console.log("var",a)

// function sayMyname(){
//     var b =90;
//     console.log("hello",b)
// }

// sayMyname()

//===========================================================

//Q. What will be output

// let num = "10"

// if(num == 10){

// console.log("this is number")
// }
// else{ 

// console.log("this is not a number")
// }
 
//===========================================================

// Q. Difference between == and ===?

// The == operator compares two values after performing type coercion if necessary.

// The === operator compares both value and data type without performing type coercion.

// That's why === is generally preferred in JavaScript.

                    // console.log(5 == "5");  // true

                    // console.log(5 === "5"); // false
                    
//===========================================================
                   