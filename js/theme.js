console.log("Theme script loaded");

const themeButton = document.querySelector("#themeButton");

let savedTheme = localStorage.getItem("theme");

// Kijken welke modus is opgeslagen
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Veranderen van modus
function changeTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        console.log("Dark Mode ingeschakeld.");
    } else {
        localStorage.setItem("theme", "light");
        console.log("Light Mode ingeschakeld.");
    }
}

themeButton.addEventListener("click", changeTheme);