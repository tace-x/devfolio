const themeToggle = document.querySelector("#theme-toggle");
const navigationLinks = [...document.querySelectorAll("nav a")];
const sections = [...document.querySelectorAll("main section[id], footer[id]")];
const storedTheme = localStorage.getItem("devfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
  themeToggle.firstElementChild.textContent = isDark ? "☀" : "◐";
}

applyTheme(storedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("devfolio-theme", nextTheme);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

function updatePageIndicators() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0
    ? window.scrollY / scrollableHeight
    : 0;
  document.body.style.setProperty("--scroll-progress", progress);

  const currentSection = sections.reduce((current, section) => {
    return section.getBoundingClientRect().top <= 140 ? section : current;
  }, null);
  navigationLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      currentSection &&
      link.getAttribute("href") === `#${currentSection.id}`,
    );
  });
}

window.addEventListener("scroll", updatePageIndicators, { passive: true });
window.addEventListener("resize", updatePageIndicators);
updatePageIndicators();
