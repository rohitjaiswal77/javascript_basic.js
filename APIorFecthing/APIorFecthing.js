// The main purpose of Promises is to handle tasks that take time to complete (asynchronous operations). Instead of stopping your program, JavaScript continues running and waits for the result.

//Think of it like ordering food 🍕

//Imagine you order a pizza.

//You place the order. ✅
//The restaurant starts making it. ⏳
//You don't stand at the counter doing nothing. You go home or do other work.
//Later:
//If the pizza is ready → You receive it. ✅ (resolve)
//If the restaurant can't make it → They tell you. ❌ (reject)

//  A Promise works the same way.

//Why do we need Promises?

//Without Promises, JavaScript would have to wait for slow tasks like:

//Fetching data from an API
//Downloading an image
//Reading a file
//Waiting for a timer

//These tasks can take seconds. Promises let your app keep running while they finish.

//+++++++++++++++++++++++++++++++++++Promises have three states:

//Pending: The initial state. The task is still running.
//Fulfilled: The task completed successfully.
//Rejected: The task failed.

//+++++++++++promises used for asynchronos opertaion for fake notify and show the result after some time delay

function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                name: "Hitman",
                followers: 120
            });
        }, 3000);
    });
}

console.log("Loading...");

getUser()
    .then((user) => {
        console.log(user);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("Website is still working...");

//example 2 
function buyProduct(stock) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (stock > 0) {
                resolve("Order Confirmed");
            } else {
                reject("Out of Stock");
            }
        }, 3000);
    });
}

buyProduct(5)
    .then((msg) => console.log(msg))
    .catch((err) => console.log(err));


//another example
const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({ username: "hitesh", password: "123" })
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

promiseFour
    .then((user) => {
        console.log(user);
        return user.username
    }).then((username) => {
        console.log(username);
    }).catch(function (error) {
        console.log(error);
    }).finally(() => console.log("The promise is either resolved or rejected"))


//fetching data from api using promise : fetch is a built-in function in JavaScript that allows you to make HTTP requests to retrieve data from a server. It returns a Promise, which means you can use .then() and .catch() to handle the response and any errors that may occur.
//fetching used scraping data from api and show the result in console or in browser
fetch('https://api.github.com/users/hiteshchoudhary')
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => console.log(error))
