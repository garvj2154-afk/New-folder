
function change() {
    let container = document.getElementsByClassName("container")[0];
    let btn = document.getElementsByClassName("btn");
    let data = prompt("Enter your name");

    container.textContent = "Hello  " + (data)
}
