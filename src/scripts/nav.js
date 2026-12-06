const nav = document.querySelector(".nav");
const toggleBtn = document.querySelector(".nav__toggle");

toggleBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav--open");
  toggleBtn.setAttribute("aria-expanded", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
});