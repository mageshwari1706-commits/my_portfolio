/* ===== Scroll Reveal Animation ===== */

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

sections.forEach((section) => {
    observer.observe(section);
});


/* ===== Navigation Active Effect ===== */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    link.addEventListener("click", function () {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});


/* ===== Project Button Message ===== */

const projectLinks = document.querySelectorAll(".project-link");

projectLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        if (this.getAttribute("href") === "#") {
            event.preventDefault();

            alert("Project details will be added soon!");
        }

    });

});


/* ===== Contact Social Links ===== */

const socialLinks = document.querySelectorAll(".social-links a");

socialLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        if (this.getAttribute("href") === "#") {
            event.preventDefault();

            alert("My social profile link will be added soon!");
        }

    });

});


/* ===== Current Year ===== */

const footerText = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footerText.innerHTML =
    `© ${currentYear} Mageshwari S. All Rights Reserved.`;