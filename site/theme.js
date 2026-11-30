// Apply the reading theme before CSS loads, then connect the theme control.
(() => {
  const key = 'certification-guide-theme';
  const choices = ['system', 'light', 'dark'];
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const validPreference = value => choices.includes(value) ? value : 'system';
  let preference = 'system';
  try {
    preference = validPreference(localStorage.getItem(key));
  } catch {
    // Storage may be blocked; the control still works for this visit.
  }

  function applyTheme() {
    const theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#171d19' : '#f5f3ed');
    const select = document.getElementById('theme-select');
    if (select) select.value = preference;
  }

  applyTheme();
  system.addEventListener('change', () => {
    if (preference === 'system') applyTheme();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = validPreference(event.newValue);
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('theme-select');
    if (!select) return;
    select.value = preference;
    select.disabled = false;
    select.addEventListener('change', () => {
      preference = validPreference(select.value);
      applyTheme();
      try {
        if (preference === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, preference);
      } catch {
        // Keep the selected theme even if persistence is unavailable.
      }
    });
  });
})();
