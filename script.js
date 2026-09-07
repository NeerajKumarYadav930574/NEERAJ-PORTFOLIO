/* =========================================================
   PORTFOLIO LOADER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("portfolioLoader");
    const percent = document.getElementById("loaderPercent");

    if (!loader) return;

    let current = 0;

    const progressTimer = setInterval(() => {

        current += Math.floor(Math.random() * 8) + 3;

        if (current >= 100) {
            current = 100;
            clearInterval(progressTimer);
        }

        if (percent) {
            percent.textContent =
                String(current).padStart(2, "0") + "%";
        }

    }, 100);


    window.addEventListener("load", () => {

        setTimeout(() => {

            if (percent) {
                percent.textContent = "100%";
            }

            loader.classList.add("loader-complete");

            setTimeout(() => {
                loader.remove();
            }, 900);

        }, 300);

    });

});
/* =========================================================
   NEERAJ-PORTFOLIO
   Main JavaScript
   ========================================================= */


/* ================= MOBILE MENU ================= */

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("mobile-open");
        menuButton.classList.toggle("active");

    });


    /* Close menu when a link is clicked */

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-open");
            menuButton.classList.remove("active");

        });

    });

}


/* ================= NAVBAR SCROLL ================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* ================= PROJECT HOVER ================= */

const projects = document.querySelectorAll(".project");

projects.forEach(project => {

    project.addEventListener("mouseenter", () => {

        projects.forEach(otherProject => {

            if (otherProject !== project) {
                otherProject.style.opacity = "0.4";
            }

        });

    });


    project.addEventListener("mouseleave", () => {

        projects.forEach(otherProject => {

            otherProject.style.opacity = "1";

        });

    });

});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(
    ".section-label, .section-header, .project, .about-content, .skill-group, .fintech-content, .contact-section h2"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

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


/* ================= PROJECT CLICK ================= */

projects.forEach(project => {

    project.addEventListener("click", () => {

        const projectName =
            project.querySelector("h3")?.textContent.trim();

        if (!projectName) return;

        console.log(`Opening project: ${projectName}`);

        /*
         * We'll connect these projects to their
         * individual pages / GitHub repositories later.
         */
    });

});


/* ================= IMAGE PARALLAX ================= */

const profileImage = document.querySelector(".profile-image");

if (profileImage) {

    window.addEventListener("scroll", () => {

        const rect = profileImage.getBoundingClientRect();

        const windowHeight = window.innerHeight;

        if (
            rect.top < windowHeight &&
            rect.bottom > 0
        ) {

            const progress =
                (windowHeight - rect.top) /
                (windowHeight + rect.height);

            const movement =
                (progress - 0.5) * 12;

            profileImage.style.transform =
                `scale(1.03) translateY(${movement}px)`;

        }

    });

}


/* ================= CURRENT YEAR ================= */

const footerYear = document.querySelector("footer span");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} NEERAJ KUMAR YADAV`;

}