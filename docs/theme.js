// Apply the saved preference before the page paints. The device is the default.
(() => {
  'use strict';
  const key = 'suna-cho:theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const deviceTheme = () => system.matches ? 'dark' : 'light';
  const root = document.documentElement;
  let controls = [];

  function savedTheme() {
    try {
      const value = localStorage.getItem(key);
      if (value === 'dark' || value === 'light') return value;
    } catch {
      // Private browsers may block storage. The switch still works in this tab.
    }
    return deviceTheme();
  }

  function apply(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    for (const button of controls) {
      button.setAttribute('aria-checked', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  function choose(theme) {
    apply(theme);
    try {
      if (theme === deviceTheme()) localStorage.removeItem(key);
      else localStorage.setItem(key, theme);
    } catch {
      // The current page already reflects the selection.
    }
  }

  apply(savedTheme());
  document.addEventListener('DOMContentLoaded', () => {
    controls = document.querySelectorAll('.theme-switch');
    apply(root.dataset.theme);
    for (const button of controls) {
      button.addEventListener('click', () => {
        choose(root.dataset.theme === 'dark' ? 'light' : 'dark');
      });
      button.hidden = false;
    }
  });

  // A new OS setting supersedes a previous manual override.
  system.addEventListener('change', () => choose(deviceTheme()));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(savedTheme());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(savedTheme());
  });
})();
