// TRACKING 360

// Website loading message
document.addEventListener("DOMContentLoaded", function () {
    console.log("TRACKING 360 Website Loaded Successfully!");
});

// Smooth navigation
document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Opening: " + link.textContent);
    });
});

// External service links
document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Opening external service...");
    });
});

// Current year automatically
const footerYear = document.querySelector("footer p:last-child");

if (footerYear) {
    footerYear.textContent = "© " + new Date().getFullYear() + " TRACKING 360";
}