// Keyboard help for the study notes: wide tables and glossary definitions.

// A table wider than the page scrolls sideways (global.css). The keyboard only scrolls what takes focus, so while
// a table overflows it gets a tab stop, named after its section.
export function bindTables() {
  const tables = [...document.querySelectorAll<HTMLTableElement>('.article table')];
  if (!tables.length) return;
  const update = () => {
    for (const table of tables) {
      if (table.scrollWidth <= table.clientWidth) table.removeAttribute('tabindex');
      else table.tabIndex = 0;
    }
  };
  for (const table of tables) table.setAttribute('aria-label', table.closest('section')?.querySelector('h2')?.textContent?.trim() ?? document.title);
  new ResizeObserver(update).observe(document.querySelector('.article')!);
}

// Glossary definitions open on hover or focus with CSS alone. Escape hides them until the next term.
export function initReading() {
  const root = document.documentElement;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') root.classList.add('tips-off');
  });
  for (const type of ['pointerover', 'focusin']) {
    document.addEventListener(type, (e) => {
      if ((e.target as Element).closest('.term')) root.classList.remove('tips-off');
    });
  }
}
