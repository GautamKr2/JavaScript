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

const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("Ihave a promise.");
        resolve("Success"); 
    });
};
// If promise fulfilled
getPromise.then(() => {
    console.log("Promise fulfilled");
});
// If promise rejected
getPromise.catch(() => {
    console.log("Promise rejected");
});