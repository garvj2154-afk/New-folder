const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

function turnOff() {
    red.style.background = "#444";
    yellow.style.background = "#444";
    green.style.background = "#444";

    red.style.boxShadow = "none";
    yellow.style.boxShadow = "none";
    green.style.boxShadow = "none";
}

function showRed() {
    turnOff();
    red.style.background = "red";
    red.style.boxShadow = "0 0 30px red";
}

function showYellow() {
    turnOff();
    yellow.style.background = "yellow";
    yellow.style.boxShadow = "0 0 30px yellow";
}

function showGreen() {
    turnOff();
    green.style.background = "lime";
    green.style.boxShadow = "0 0 30px lime";
}
