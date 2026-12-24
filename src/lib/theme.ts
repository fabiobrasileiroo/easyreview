// Light/dark theme preference and <meta name="color-scheme"> synchronization.
// Uses a two-state toggle over three underlying states (system default "light dark",
// explicit "light", explicit "dark"): toggling away from the OS scheme stores an override,
// and toggling back to match the current OS scheme removes the override so OS changes apply again.
export type Theme = 'light' | 'dark';
export type Scheme = Theme | 'light dark';

export const THEME_KEY = 'easyreview:theme:v1';
export const THEME_COLORS: Record<Theme, string> = {
  light: '#fafbfc',
  dark: '#06090d',
};

export function readTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function writeTheme(theme: Theme | null): void {
  try {
    if (theme === null) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Unavailable storage (private mode / blocked site data): still apply in memory for this visit.
  }
}

export function systemIsDark(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : true;
}

export function resolveTheme(stored: Theme | null, systemDark: boolean): Theme {
  return stored ?? (systemDark ? 'dark' : 'light');
}

// Next stored override when the user clicks the two-state toggle: flip what is currently rendered,
// and clear the stored value if that matches the current system preference.
export function nextTheme(stored: Theme | null, systemDark: boolean): Theme | null {
  const current = resolveTheme(stored, systemDark);
  const target: Theme = current === 'dark' ? 'light' : 'dark';
  const system: Theme = systemDark ? 'dark' : 'light';
  return target === system ? null : target;
}

export function schemeOf(stored: Theme | null): Scheme {
  return stored ?? 'light dark';
}

// In-memory fallback so toggling still works during the visit when localStorage is blocked.
let fallbackOverride: Theme | null | undefined;

function currentOverride(): Theme | null {
  const stored = readTheme();
  if (stored !== null) return stored;
  return fallbackOverride ?? null;
}

export function applyTheme(doc: Document = document, override: Theme | null = currentOverride()): Theme {
  const scheme = schemeOf(override);
  const colorScheme = doc.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (colorScheme) colorScheme.setAttribute('content', scheme);

  const resolved = resolveTheme(override, systemIsDark());
  const themeColor = doc.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', THEME_COLORS[resolved]);

  const btn = doc.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (btn) {
    const title = resolved === 'dark' ? btn.dataset.toLight : btn.dataset.toDark;
    if (title) btn.title = title;
  }
  return resolved;
}

export function toggleTheme(): Theme {
  const next = nextTheme(currentOverride(), systemIsDark());
  fallbackOverride = next;
  writeTheme(next);
  return applyTheme(document, next);
}

export function bindThemeToggle(): void {
  applyTheme();
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn || btn.dataset.ready) return;
  btn.dataset.ready = '1';
  btn.addEventListener('click', () => {
    toggleTheme();
  });
}

let synced = false;

export function initThemeSync(): void {
  if (synced || typeof document === 'undefined') return;
  synced = true;

  // Preserve the active scheme across Astro ClientRouter document swaps without flashing.
  document.addEventListener('astro:before-swap', (event) => {
    const swap = event as Event & { newDocument?: Document };
    if (swap.newDocument) applyTheme(swap.newDocument);
  });

  // Stay in sync when the user changes the theme in another tab.
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_KEY || event.key === null) {
      fallbackOverride = undefined;
      applyTheme();
    }
  });

  // Refresh theme-color and tooltip when the OS scheme changes; never clear a stored override.
  if (typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      applyTheme();
    });
  }
}
