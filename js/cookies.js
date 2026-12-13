console.log("script loaded");

// Controleren of cookies al zijn geaccepteerd

if (document.cookie.includes("cookiesAccepted=true")) {

    console.log("De gebruiker heeft cookies eerder geaccepteerd.");

} else {

    let cookies = confirm("Wil je cookies accepteren?");

    if (cookies === true) {

        document.cookie = "cookiesAccepted=true; max-age=31536000; path=/";

        console.log("De gebruiker heeft cookies geaccepteerd.");

    } else {

        console.log("De gebruiker heeft cookies geweigerd.");

    }
}