/* =========================================
   PATKOOL DIGITAL — INTERACTIVE EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {
        const menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-button";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = "☰";

        navbar.insertBefore(menuButton, navLinks);

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuButton.innerHTML = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuButton.innerHTML = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    // SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".service-card, .work-card, .about-content, .about-visual, .section-heading, .cta-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // CURRENT YEAR
    const footerYear = document.querySelector(".footer-inner > span");

    if (footerYear) {
        footerYear.textContent =
            `© ${new Date().getFullYear()} PATKOOL DIGITAL. All rights reserved.`;
    }

    // ACTIVE NAVIGATION LINKS
    const sections = document.querySelectorAll("main section[id]");
    const desktopLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    desktopLinks.forEach(link => {
                        link.classList.toggle(
                            "active-link",
                            link.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }
            });
        }, {
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

});
