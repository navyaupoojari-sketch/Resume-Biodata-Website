
// Welcome message when the website loads
window.addEventListener("DOMContentLoaded", function() {
    console.log("Welcome to My Personal Website!");

    // Display current year in footer
    const footer = document.querySelector("footer");

    if (footer) {
        const year = new Date().getFullYear();
        footer.innerHTML += "<p>Website created using HTML, CSS and JavaScript | " + year + "</p>";
    }
});

// Display a message when a navigation link is clicked
const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Opening: " + link.textContent);
    });
});
