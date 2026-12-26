'use strict';

// All entries remain readable when JavaScript is disabled.
document.querySelectorAll('.switcher').forEach(group => {
  const buttons = group.querySelectorAll('button');
  const list = document.getElementById(buttons[0].getAttribute('aria-controls'));
  const extra = [...list.querySelectorAll('[data-extra]')];

  function show(view) {
    for (const entry of extra) entry.hidden = view !== 'all';
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    }
  }
  function hasLinkedEntry() {
    return extra.some(entry => entry.id && location.hash === '#' + entry.id);
  }

  for (const button of buttons) {
    if (button.hasAttribute('data-count')) {
      button.textContent = 'All (' + list.childElementCount + ')';
    }
    button.addEventListener('click', () => show(button.dataset.view));
  }
  show(hasLinkedEntry() ? 'all' : 'selected');
  group.hidden = false;
  window.addEventListener('hashchange', () => {
    if (hasLinkedEntry()) show('all');
  });
});

// Keep the browser's normal controls available everywhere else.
const portrait = document.querySelector('.portrait');
for (const type of ['contextmenu', 'dragstart']) {
  portrait.addEventListener(type, event => event.preventDefault());
}
