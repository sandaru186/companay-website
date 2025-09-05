window.addEventListener("scroll", function () {
    var header = document.querySelector("header");
    header.classList.toggle("stickyNav", window.scrollY > 0);
});

/*
let menuToggle = document.querySelector(".menuToggle");
let header = document.querySelector("header");
menuToggle.onclick = function () {
    header.classList.toggle("active");
};
*/
const menuToggle = document.querySelector('.menuToggle');
const navLinks = document.querySelector('header ul');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});