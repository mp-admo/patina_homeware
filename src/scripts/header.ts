/**
 * Header behaviour: solid background after scrolling, and the mobile menu toggle.
 */
const SCROLL_THRESHOLD = 24;

const header = document.querySelector<HTMLElement>('[data-header]');
const burger = header?.querySelector<HTMLButtonElement>('[data-header-burger]');
const nav = header?.querySelector<HTMLElement>('[data-header-nav]');

function syncSolidState(): void {
  if (!header) return;
  const isOpen = header.classList.contains('header--open');
  header.classList.toggle('header--solid', isOpen || window.scrollY > SCROLL_THRESHOLD);
}

function setMenuOpen(isOpen: boolean): void {
  if (!header || !burger) return;
  header.classList.toggle('header--open', isOpen);
  document.documentElement.classList.toggle('is-locked', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  syncSolidState();
}

if (header && burger && nav) {
  burger.addEventListener('click', () => {
    setMenuOpen(!header.classList.contains('header--open'));
  });

  nav.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  window.addEventListener('scroll', syncSolidState, { passive: true });
  syncSolidState();
}
