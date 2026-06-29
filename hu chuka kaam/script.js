let data = document.getElementsByClassName("Chu");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    data[0].classList.toggle("container");
});

let mode = ["black","white"];
let i = 0;
let Theme = document.getElementById("theme")
Theme.addEventListener("click",
    function(){
        if(mode[i]=="black"){
            Theme.textContent = "light mode"
            document.body.style.backgroundColor = mode[i];
        }
        else{
            Theme.textContent = "dark mode"
            document.body.style.backgroundColor = mode[i];
        }
        i++;
        if(i == mode.length){
            i=0;
        }
    }
    
)