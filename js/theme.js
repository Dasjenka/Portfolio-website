
console.log("script loaded");

const themeButton = document.querySelector("#themeButton");

// Dark Mode en Light Mode inschakelen
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        console.log("Gebruiker heeft Dark Mode ingeschakeld.");
    } else {
        console.log("Gebruiker heeft Light Mode ingeschakeld.");
    }
});

// Hover over de thema-knop
themeButton.addEventListener("mouseenter", function() {
    console.log("Gebruiker hovert over de thema-knop.");
});
