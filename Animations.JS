const revealTargets = document.querySelectorAll(
    ".intro > *, .section-heading, .featured-grid .project-card, .work-grid .project-card, " +
    ".statement > *, .clients-title, .client-list span, .news-title, .news-card, .contact > *"
);

revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
} else {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealTargets.forEach((element) => revealObserver.observe(element));
}
