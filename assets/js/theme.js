// Apply the saved palette before the stylesheet paints the page.
(() => {
  const root = document.documentElement;
  const key = 'katie-lu-theme';
  let toggle;

  function apply(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    if (!toggle) return;
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  function restore() {
    try {
      apply(localStorage.getItem(key) === 'dark');
    } catch {
      // The button still works when the browser blocks storage.
    }
  }

  restore();
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    apply(root.dataset.theme === 'dark');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      apply(root.dataset.theme !== 'dark');
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
  });
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
})();
