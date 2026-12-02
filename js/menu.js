
console.log("Menu script loaded");

const menuButton = document.querySelector("#menuButton");
const navList = document.querySelector("#navList");

// Hamburger menu openen en sluiten

menuButton.addEventListener("click", function() {

    navList.classList.toggle("menu-open");

    if (navList.classList.contains("menu-open")) {
        menuButton.setAttribute("aria-expanded", "true");
        console.log("Hamburger menu geopend.");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
        console.log("Hamburger menu gesloten.");
    }

});

