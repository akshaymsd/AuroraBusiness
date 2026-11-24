const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});
sections.forEach((section) => {
    observer.observe(section);
});


// Select the mobile menu button
const menuToggle = document.querySelector(".menu-toggle");

// Select the navigation links
const navLinks = document.querySelector(".nav-links");

// Open and close the mobile menu
menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });

});


// Select all counter elements
const counters = document.querySelectorAll(".counter");

// Create an observer for the counters
const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 50));

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                counter.textContent = current + "+";

            }, 30);

            counterObserver.unobserve(counter);
        }

    });

});

// Observe every counter
counters.forEach((counter) => {
    counterObserver.observe(counter);
});

// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("form-status");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        showPopup("Please fill in all fields.", "error");
        return;
    }

    showPopup("Thank you! Your message is ready.", "success");

    contactForm.reset();

});

function showPopup(message, type) {

    const popup = document.getElementById("form-status");

    popup.textContent = message;
    popup.className = "popup-message " + type;

    setTimeout(function () {
        popup.className = "popup-message";
        popup.textContent = "";
    }, 3000);

}


// BACK TO TOP BUTTON

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");
console.log("BackToTop element:", backToTop);

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// WEBSITE LOADER

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 1000);
    }

});

// DARK AND LIGHT MODE


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("auroraTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Update button text
function updateThemeButton() {
    if (!themeToggle) return;

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode
        ? "🌙 Dark Mode"
        : "☀️ Light Mode";
}

// Set correct button text on page load
updateThemeButton();

// Change theme when clicked
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const isLightMode = document.body.classList.contains("light-mode");

        localStorage.setItem(
            "auroraTheme",
            isLightMode ? "light" : "dark"
        );

        updateThemeButton();

    });
}

// SCROLL PROGRESS BAR

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", function () {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    scrollProgress.style.width = scrollPercentage + "%";

});
