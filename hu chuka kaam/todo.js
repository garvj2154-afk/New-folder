const input = document.getElementById("input");
const btn = document.getElementById("btn");
const taskList = document.getElementById("TaskList");

function addTask() {
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task">
            <input type="checkbox" class="check">
            <span>${task}</span>
        </div>
        <button class="delete">Del</button>
    `;

    const checkbox = li.querySelector(".check");
    const text = li.querySelector("span");

    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            text.style.textDecoration = "line-through";
            text.style.opacity = "0.6";
        } else {
            text.style.textDecoration = "none";
            text.style.opacity = "1";
        }
    });

    li.querySelector(".delete").addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);
    input.value = "";
    input.focus();
}

btn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});