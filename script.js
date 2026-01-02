// Toggles dark mode using CSS class

const button = document.getElementById("toggleDark");

button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});