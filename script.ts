const menuToggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const navLinks = document.querySelector<HTMLElement>("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    }
  });
}

const currentYear = String(new Date().getFullYear());
const year = document.querySelector<HTMLElement>("#current-year");
const portfolioYear = document.querySelector<HTMLElement>("#portfolio-year");

if (year) {
  year.textContent = currentYear;
}

if (portfolioYear) {
  portfolioYear.textContent = currentYear;
}
