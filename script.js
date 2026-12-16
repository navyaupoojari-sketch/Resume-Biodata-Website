// Welcome message
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Navya's Personal Website!");

    // Automatically display current year
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML =
            "<p>© " + new Date().getFullYear() +
            " Navya's Personal Website</p>";
    }

    // Navigation link message
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Opening: " + link.textContent);
        });
    });
});
```