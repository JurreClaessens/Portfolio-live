// Donkere stand: wordt zonder defer geladen, zodat de juiste kleuren er
// meteen staan en de pagina niet eerst wit oplicht.
const THEME_KEY = "theme";
const root = document.documentElement;

function prefersDark() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(dark) {
  root.classList.toggle("dark", dark);
  const button = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-toggle-label");
  if (button) button.setAttribute("aria-pressed", String(dark));
  if (label) label.textContent = dark ? "Lichte modus" : "Donkere modus";
}

applyTheme(prefersDark());

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(root.classList.contains("dark"));
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    applyTheme(dark);
  });
});
