// Q Difference between async/await and .then()?

//✅Answer

// 1. .then()
// Promise successfully resolve hone par .then() execute hota hai.

                    // fetch("https://jsonplaceholder.typicode.com/users")
                    //     .then(response => response.json())
                    //     .then(data => console.log(data))
                    //     .catch(error => console.log(error));

// 2. async/await
// - async keyword function ko asynchronous banata hai.
// - await Promise ke settle hone tak us async function ke andar execution ko pause karta hai.
// - Isse code synchronous style jaisa readable lagta hai.

                        // async function getUsers() {
                        //     try {
                        //         const response = await fetch(
                        //             "https://jsonplaceholder.typicode.com/users"
                        //         );

                        //         const data = await response.json();

                        //         console.log(data);
                        //     } catch (error) {
                        //         console.log(error);
                        //     }
                        // }

                        // getUsers();

// Both async/await and .then() are used to handle Promises in JavaScript.

// The .then() method is used to handle the successful result of a Promise, while .catch() handles errors.

// Async/await provides a cleaner and more readable way to work with Promises.

// The async keyword is used before a function, and the await keyword pauses execution inside that async function until the Promise settles.

// We can use try/catch with async/await to handle errors.

// Q What is a Promise in JavaScript?

//✅Answer

//Promise JavaScript ka ek object hai jo future mein asynchronous operation ke result ko represent karta hai.

                                                //Pending
                                    //Operation abhi complete nahi hua hai.



                    // Fulfilled                                            //Rejected
                    // Resolved                                             //Failed
        // Operation successfully complete ho gaya.                    //Operation fail ho gaya.
 
// A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

// A Promise has three states:

// 1. Pending – The operation is still in progress.
// 2. Fulfilled – The operation has completed successfully.
// 3. Rejected – The operation has failed.

// We use Promises to handle asynchronous operations in JavaScript.      

                        // const myPromise = new Promise((resolve, reject) => {
                        //     let success = true;

                        //     if (success) {
                        //         resolve("Task completed");
                        //     } else {
                        //         reject("Task failed");
                        //     }
                        // });

                        // myPromise
                        //     .then(result => console.log(result))
                        //     .catch(error => console.log(error));