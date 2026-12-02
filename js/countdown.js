console.log("Countdown script loaded");

// Inleverdatum van het project

const deadline = new Date("2026-12-18T23:59:00+01:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const remainingTime = Math.max(0, deadline - now);

    // Dagen, uren, minuten en seconden berekenen

    const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (remainingTime / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (remainingTime / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (remainingTime / 1000) % 60
    );

    // Countdown weergeven

    document.querySelector("#days").textContent =
        String(days).padStart(2, "0");

    document.querySelector("#hours").textContent =
        String(hours).padStart(2, "0");

    document.querySelector("#minutes").textContent =
        String(minutes).padStart(2, "0");

    document.querySelector("#seconds").textContent =
        String(seconds).padStart(2, "0");

    // Wanneer de deadline is bereikt

    if (remainingTime === 0) {

        document.querySelector("#countdownMessage").textContent =
            "De inleverdatum is bereikt!";

    }
}

// Countdown direct starten

updateCountdown();

// Iedere seconde bijwerken

setInterval(updateCountdown, 1000);