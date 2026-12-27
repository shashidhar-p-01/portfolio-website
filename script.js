const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

const heroTitle = document.querySelector("#hero-title");
if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;

    heroTitle.querySelectorAll(".hero-title-line").forEach((line, lineIndex) => {
      const letters = document.createDocumentFragment();
      Array.from(line.textContent).forEach((letter, index) => {
        if (letter === " ") {
          letters.append(" ");
          return;
        }
        const span = document.createElement("span");
        span.className = "hero-title-letter";
        span.style.setProperty("--delay", `${index * 32 + lineIndex * 60}ms`);
        span.textContent = letter;
        letters.append(span);
      });
      line.replaceChildren(letters);
    });
    observer.disconnect();
  }, { threshold: 0.1 });
  observer.observe(heroTitle);
}

const revealSections = document.querySelectorAll("main > section:not(#top)");
if (revealSections.length && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  let revealTimer;
  const revealCenteredSection = () => {
    const viewportMiddle = window.innerHeight / 2;
    for (const section of revealSections) {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= viewportMiddle && bottom >= viewportMiddle) {
        section.classList.add("is-revealed");
        break;
      }
    }
  };

  window.addEventListener("scroll", () => {
    window.clearTimeout(revealTimer);
    revealTimer = window.setTimeout(revealCenteredSection, 160);
  }, { passive: true });
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.matches("a")) return;
  navToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!navLinks.classList.contains("open")) return;
  navToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  navToggle.focus();
});
