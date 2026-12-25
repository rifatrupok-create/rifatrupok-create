(() => {
  'use strict';

  // The address is assembled here so it never appears whole in the page source,
  // which keeps it away from simple email-harvesting bots.
  const address = ['contact', 'rupokri.ca'].join('@');
  document.querySelector('[data-email]').textContent = address;
  document.querySelectorAll('[data-mail]').forEach(link => {
    const subject = link.dataset.mail;
    link.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    link.hidden = false;
  });
  document.querySelector('[data-email-actions]').hidden = false;

  const status = document.querySelector('[data-status]');
  document.querySelector('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Address copied.';
    } catch (_) {
      status.textContent = 'Copying is blocked in this browser. Select the address above instead.';
    }
  });

  // Appearance follows the device until the visitor picks one.
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const toggle = document.querySelector('[data-theme-toggle]');
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  function sync() {
    toggle.textContent = isDark() ? 'Light appearance' : 'Dark appearance';
    document.querySelector('meta[name="theme-color"]').content = isDark() ? '#000000' : '#ffffff';
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('rupok-theme', root.dataset.theme); } catch (_) {}
    sync();
  });
  system.addEventListener('change', sync);
  toggle.hidden = false;
  sync();
})();
