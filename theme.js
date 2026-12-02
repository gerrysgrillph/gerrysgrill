// Apply the theme before styles load to avoid a light flash on dark devices.
(() => {
  const deviceTheme = matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('gerrys-theme'); } catch { /* Device theme remains available. */ }
  if (!['light', 'dark'].includes(preference)) preference = null;

  function applyTheme() {
    const dark = (preference || (deviceTheme.matches ? 'dark' : 'light')) === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#191411' : '#b51f28');
    for (const button of document.querySelectorAll('[data-theme-toggle]')) {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  applyTheme();
  deviceTheme.addEventListener('change', () => { if (!preference) applyTheme(); });
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    for (const button of document.querySelectorAll('[data-theme-toggle]')) {
      button.addEventListener('click', () => {
        preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('gerrys-theme', preference); } catch { /* Keep the choice for this page. */ }
        applyTheme();
      });
    }
  });
})();
