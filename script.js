
/* =====================================
   ANIMACIÓN DE ESCRITURA
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const comment = document.querySelector(
        ".code-comment span:last-child"
    );

    if (!comment) return;

    const text = "// Creando experiencias digitales";

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        comment.textContent = text;
        return;
    }

    let index = 0;

    comment.textContent = "";

    function typeText() {
        if (index < text.length) {
            comment.textContent += text.charAt(index);
            index++;

            setTimeout(typeText, 65);
        }
    }

    setTimeout(typeText, 700);

});


/* =====================================
   BARRA DE PROGRESO
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("scrollProgress");

    if (!progressBar) return;

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width =
            `${Math.min(100, Math.max(0, progress))}%`;
    }

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();

});


/* =====================================
   ANIMACIONES DE APARICIÓN
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(
        ".section-heading, .about-card, .skill-card, " +
        ".skills-highlight, .project-card, .contact-container"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    elements.forEach((element) => {

        element.classList.add("reveal");

        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add("visible");
        } else {
            element.classList.add("reveal-ready");
            observer.observe(element);
        }

    });

});


