// function login(callback) {
//     console.log("User Logged In");
//     callback();
// }

// function getProfile(callback) {
//     console.log("Profile Fetched");
//     callback();
// }

// function getPosts(callback) {
//     console.log("Posts Fetched");
//     callback();
// }

// function getComments(callback) {
//     console.log("Comments Fetched");
//     callback();
// }

// login(function() {

//     getProfile(function() {

//         getPosts(function() {

//             getComments(function() {

//                 console.log("All Data Loaded");

//             });

//         });

//     });

// });



// function login() {
//     return new Promise(function (resolve, reject) {
//         console.log("user logged in ");

//         resolve()
//     });
// }

// function getProfile() {
//     return new Promise(function (resolve, reject) {
//         console.log("Profile Fetched ");

//         resolve()
//     });
// }


// function getPosts() {
//     return new Promise(function (resolve, reject) {
//         console.log("Posts Fetched ");

//         resolve()
//     });
// }


// function getComments() {
//     return new Promise(function (resolve, reject) {
//         console.log("Comments fetched");

//         resolve()
//     });
// }


// login().then(function () {
//     return getProfile();
// }).then(function () {
//     return getPosts();
// }).then(function () {
//     return getComments();
// }).then(function () {
//     console.log("all data mil gaya");
// }).catch(function (err) {
//     console.log(err)
// })


let promise = new Promise(function (resolve, reject) {

    let flag = false;

    if (flag == true) {
        resolve("Chal gaya");
    } else {
        reject("Error AA gaya");
    }
});


promise.then(function(result){
    console.log(result)
}).catch(function(err){
    console.log(err)
})