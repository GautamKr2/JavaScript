// Uses of setTimeout function
/*console.log("one");
console.log("two");

setTimeout(() => {
    console.log("hello");
}, 4000);

console.log("three");
console.log("four");


// Callback function
function sum(a,b) {
    console.log("a + b =", a+b);
}
function calcSum(a, b, sumCallback) {
    sumCallback(a, b);
}
calcSum(3, 6, sum);
calcSum(5, 8, (a, b) => {
    console.log(a+b);
});



// Callback hell
function getData(dataId, getNextData) {
    setTimeout(() => {
        if(getNextData) {
            getNextData();
        }
        console.log("data", dataId);
    }, 2000);
}
getData(1, () => {
    getData(2, () => {
        getData(3, () => {
            getData(4);
        });
    });
});*/


// Promises (a new concept to resolve callback hell)
// Promise object
// let promise = new Promise((resolve, reject) => {
//     console.log("Ihave a promise.");
//     resolve(123);
//     // reject(765);
// });
// console.log(promise);

// Real life promise in companies
// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataId);
//             resolve("Success");
//             // reject(890);
//             if(getNextData) {
//                 getNextData();
//             }
//         }, 2000);
//     });
// }
// let promise = getData(1);
// const print = () => {
//     console.log(promise);
// }
// setTimeout(print, 1000);
// setTimeout(print, 3000);

// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("Ihave a promise.");
//         // resolve("Success");
//         reject("Failure");
//     });
// };
// let promise = getPromise()
// // If promise fulfilled
// promise.then((res) => {
//     console.log("Promise fulfilled ", res);
// });
// // If promise rejected
// promise.catch((err) => {
//     console.log("Promise rejected ", err);
// });





// Starting point to understanding of promise chaining
// Working of promises
/*function asyncFunc() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data");
            resolve("Success");
        }, 3000);
    });
}
console.log("Fetching data....");
let p1 = asyncFunc();
p1.then((res) => {
    console.log(res);
});*/ // Working of promises end

// Fetching data one after another
/*function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data1");
            resolve("Success");
        }, 3000);
    });
}
function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data2");
            resolve("Success");
        }, 3000);
    });
}
// console.log("Fetching data1...");
// let p1 = asyncFunc1(); // Both data1 and data2 fetching at the same time
// p1.then((res) => {
//     console.log(res);
// });
// console.log("Fetching data2....");
// let p2 = asyncFunc2();
// p2.then((res) => {
//     console.log(res);
// });
console.log("Fetching data1....");
// let p1 = asyncFunc1();
// p1.then((res) => { // If data1 fetched then start for fetching data2
//     console.log("Fetching data2....");
//     let p2 = asyncFunc2();
//     p2.then((res) => { // If data2 fetched then ececute next line
//         console.log(res);
//     });
// });
asyncFunc1().then((res) => {
    console.log("fetching data2....");
    asyncFunc2().then((res) => {
        console.log(res);
    });
});*/ // Completion of fetching data1 after another

// Now Promises chaining at the place of callback hell
/*function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("Success");
        }, 2000);
    });
}
console.log("Fetching data1...");
// getData(1).then((res) => {
//     console.log("Fetching data2...");
//     getData(2).then((res) => {
//         console.log(res);
//     });
// });
getData(1) // Actual promise chaining
    .then((res) => {
        console.log("Fetching data2...");
        return getData(2);
    })
    .then((res) => {
        console.log("Fetching data3...");
        return getData(3);
    })
    .then((res) => {
        console.log(res);
    });*/






// Starting of understanding of Async-Await concept
// Working of async function
/*async function hello() {
    console.log("Hello");
}
hello();
const hi = async () => {
    console.log("Hii");
};
hi();*/

// Working of Await function
/*function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Weather data");
            resolve("Data fetched");
        }, 5000);
    });
}
async function getWeatherData() {
    await api();
    await api();
}*/

// Replaces of callback and promises chaining
function getData(dataId) {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            console.log("data", dataId);
            resolve("Success");
        }, 2000);
    });
}
// async function getAllData() {
//     console.log("Fetching data1...");
//     await getData(1);
//     console.log("Fetching data2...");
//     await getData(2);
//     console.log("Fetching data3...");
//     let res = await getData(3);
//     console.log(res);
// }
// getAllData();
(async () => {
    console.log("Fetching data1...");
    await getData(1);
    console.log("Fetching data1...");
    await getData(2);
    console.log("Fetching data1...");
    let res = await getData(3);
    console.log(res);
}) ();