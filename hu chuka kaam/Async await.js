// function fetchData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received");
//         }, 2000);
//     });
// }

// async function getData() {
//     const result = await fetchData();
//     console.log(result);
// }

// getData();



// // function greet(name){
// //     console.log(name)
// // }

// // setTimeout(greet, 5000, "Nikhil")

// // let count = 0;

// // function Timer(){
// //    console.log(count);
// //    count++;
// // }

// // setInterval(Timer,2000)






// function loginUser(callback){
//     console.log("login succesful");
//     callback();
// }

// function comment(callback) {
//     console.log("Comments fetched")
//     callback();
// }

// loginUser(function(){
//     comment(function(){
//         console.log("Data fetched")
//     })
// })


function login() {
    return new Promise(function (resolve, reject) {
        console.log("user login fetched");
        resolve();
    });
}


function comments() {
    return new Promise(function (resolve, reject) {
        console.log("Comments fetched");
        resolve();
    });
}

function error() {
    return new Promise(function (resolve, reject) {
        console.log("khatarnak error");
        resolve();
    });
}

login()
    .then(function () {
        return comments();
    })
    .catch(function (error) {
        console.log(error)
    })
