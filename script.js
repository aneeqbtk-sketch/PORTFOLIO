
/* =========================================
   ANEEQ ARIF - PORTFOLIO JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. TYPING ANIMATION */

    const typingText = document.getElementById("typingText");

    const professions = [
        ".NET Developer",
        "Software Engineer",
        "Backend Developer",
        "Full Stack Developer",
        "ASP.NET Developer"
    ];

    let professionIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typingText) return;

        const currentProfession = professions[professionIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentProfession.substring(0, characterIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting &&
            characterIndex === currentProfession.length) {

            speed = 1600;
            deleting = true;

        }
        else if (deleting && characterIndex === 0) {

            deleting = false;

            professionIndex =
                (professionIndex + 1) % professions.length;

            speed = 400;

        }

        setTimeout(typeEffect, speed);
    }

    if (typingText) {
        typeEffect();
    }


    /* 2. MOBILE NAVIGATION */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        const menuIcon = menuToggle.querySelector("i");

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            if (menuIcon) {

                if (navLinks.classList.contains("open")) {
                    menuIcon.className = "fa-solid fa-xmark";
                } else {
                    menuIcon.className = "fa-solid fa-bars";
                }

            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");

                if (menuIcon) {
                    menuIcon.className = "fa-solid fa-bars";
                }

            });

        });

    }


    /* 3. ACTIVE NAVIGATION */

    const sections = document.querySelectorAll("section[id]");
    const navigationLinks =
        document.querySelectorAll(".nav-links a");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    /* 4. SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-text, .stat-card, " +
        ".skill-card, .timeline-item, .project-card, " +
        ".certification-card, .contact-card, .contact-cta"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* 5. BACK TO TOP */

    const backToTop =
        document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 450) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* 6. CURRENT YEAR */

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* 7. SMOOTH NAVIGATION */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* 8. KEEP HERO INTRO VISIBLE */

    const heroText = document.querySelector(".hero-text");

    if (heroText) {
        heroText.style.opacity = "1";
        heroText.style.visibility = "visible";
    }

});
