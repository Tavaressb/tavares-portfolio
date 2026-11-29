
// ==========================================
// 1. MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );
});

// Close menu after selecting a link
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    });
});


// ==========================================
// 2. SCROLL REVEAL ANIMATIONS
// ==========================================

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

// Observe all elements with the reveal class
document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
});


// ==========================================
// 3. LIGHT AND DARK MODE
// ==========================================

const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

html.setAttribute("data-theme", savedTheme);

// Update button appearance
function updateThemeButton() {
    const currentTheme = html.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.textContent = "☀ Light";
        themeToggle.setAttribute(
            "aria-label",
            "Activate light mode"
        );
    } else {
        themeToggle.textContent = "☾ Dark";
        themeToggle.setAttribute(
            "aria-label",
            "Activate dark mode"
        );
    }
}

// Set initial button
updateThemeButton();

// Switch themes when clicked
themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    html.setAttribute("data-theme", newTheme);

    // Save selected theme
    localStorage.setItem("portfolio-theme", newTheme);

    // Update button
    updateThemeButton();
});
