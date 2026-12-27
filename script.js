
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

/* RESERVATION FORM */

const bookingForm = document.getElementById("bookingForm");

const bookingDate = document.getElementById("bookingDate");

const bookingMessage = document.getElementById("bookingMessage");

// Prevent past dates
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Form submission
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    bookingMessage.textContent =
        "Thank you! Your reservation request has been received.";

    bookingForm.reset();

    bookingDate.min = localToday;
});

/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    '.about-section, .menu-section, .experience-section, .reservation, .main-footer, .menu-card'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('active');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

