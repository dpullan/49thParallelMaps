window.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelector(".nav-links");

    setTimeout(() => {
        navLinks.classList.add("show");
    }, 1000);

});

function toggleNav() {
	let nav = document.getElementById("nav-links");
	nav.style.display = (nav.style.display === "none") ? "flex" : "none";
}