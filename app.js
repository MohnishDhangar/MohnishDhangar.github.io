const preferenceKey = 'meneldor-color-mode';
const root = document.documentElement;
let savedMode;
try {
  savedMode = localStorage.getItem(preferenceKey);
} catch {
  // Storage is optional in a private preview.
}
function applyMode(mode) {
  root.dataset.theme = mode;
  document.querySelector('meta[name="theme-color"]').content =
    mode === 'light' ? '#f6f4ed' : '#0d0e10';
}
applyMode(savedMode === 'light' ? 'light' : 'dark');
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme');
  function labelButton() {
    button.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  labelButton();
  button.hidden = false;
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyMode(next);
    labelButton();
    try {
      localStorage.setItem(preferenceKey, next);
    } catch {
      // The chosen mode still applies for this visit.
    }
  });
});
