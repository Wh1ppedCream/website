const nav = document.querySelector("#site-nav");
const toggle = document.querySelector(".menu-toggle");
const page = document.body.dataset.page;

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  const href = link.getAttribute("href");
  const isCurrent =
    (page === "home" && href === "index.html") ||
    href === `${page}.html`;

  if (isCurrent) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
});

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
