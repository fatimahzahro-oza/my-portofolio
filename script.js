const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const icon = document.querySelector(".theme-icon");
const storedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function setTheme(theme) {
  root.classList.toggle("dark", theme === "dark");
  icon.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("theme", theme);
}

setTheme(storedTheme || (prefersDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const nextTheme = root.classList.contains("dark") ? "light" : "dark";
  setTheme(nextTheme);
});

document.getElementById("year").textContent = new Date().getFullYear();
