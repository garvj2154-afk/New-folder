const bheem = document.querySelector(".Bheem");
const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {
    bheem.classList.toggle("k");
    btn.classList.toggle("active");

    btn.textContent = btn.classList.contains("active")
        ? "Remove Colours"
        : "Add Colours";
});
