console.log("script loaded");

function updateBegroeting() {
    const uur = new Date().getHours();
    let begroeting;

    if (uur < 6) {
        begroeting = "GOEDENACHT";
    } else if (uur < 12) {
        begroeting = "GOEDEMORGEN";
    } else if (uur < 18) {
        begroeting = "GOEDEMIDDAG";
    } else {
        begroeting = "GOEDENAVOND";
    }

    document.querySelector("#welcomeMessage").textContent = begroeting;
}

updateBegroeting();
setInterval(updateBegroeting, 1000);

console.log("Huidige computertijd:", new Date().toLocaleTimeString());