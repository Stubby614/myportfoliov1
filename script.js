function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

document.addEventListener("DOMContentLoaded", () => {
    const desktopToggle = document.getElementById("theme-toggle");
    const mobileToggle = document.getElementById("theme-toggle-mobile");
    
    function getTheme() {
        return document.documentElement.getAttribute("data-theme") || "light";
    }
    
    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }
    
    function toggleTheme() {
        const currentTheme = getTheme();
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
    }
    
    if (desktopToggle) {
        desktopToggle.addEventListener("click", toggleTheme);
    }
    if (mobileToggle) {
        mobileToggle.addEventListener("click", toggleTheme);
    }
});