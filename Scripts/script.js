const headerInner = document.querySelector(".header__inner");
const burger = document.querySelector(".burger");

document.addEventListener("click", () => {
  const isOpen = headerInner.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(isOpen));
});
