
// Select HTML elements
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// Mobile navigation menu
if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a link
    const navLinks = document.querySelectorAll("#navbar a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}

// Automatically update footer year
const footer = document.querySelector("footer p");

if (footer) {

    footer.textContent =
        "© " + new Date().getFullYear() +
        " Aruna. Designed with HTML, CSS & JavaScript.";

}
