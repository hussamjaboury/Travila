const preloader = document.querySelector("[data-preloader]");
window.addEventListener("load", (_) => {
  preloader.classList.add("remove");
});

//navbar toggler for mobile
const navbar = document.querySelector("[data-navbar]");
const overlay = document.querySelector(".overlay");
const dataNavTogglers = document.querySelector("[data-nav-toggler]");
const closeNav = document.querySelectorAll("[data-nav-toggle]");

const toggleNav = (_) => {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
};

const addEventOnElements = (elements, eventType, callback) => {
  elements.forEach((e) => e.addEventListener(eventType, callback));
};

addEventOnElements([dataNavTogglers, ...closeNav], "click", toggleNav);

//header active
const header = document.querySelector(".header");
document.addEventListener("scroll", (_) =>
  header.classList[window.scrollY > 100 ? "add" : "remove"]("active")
);
let sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("[data-navbar] a");

document.addEventListener("scroll", function () {
  sections.forEach((section) => {
    const top = window.scrollY;
    const offset = section.offsetTop - 180;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(id)) {
          link.classList.add("active");
        }
      });
    }
  });
});

// dynamic year copyright
document.querySelector(".current-yr-cp").textContent = new Date().getFullYear();
