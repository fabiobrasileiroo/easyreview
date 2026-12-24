import { beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_COLORS, THEME_KEY, nextTheme, readTheme, resolveTheme, schemeOf, writeTheme } from './theme';

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
});

describe('theme state transitions', () => {
  it('follows the system preference when no override is stored', () => {
    expect(resolveTheme(null, true)).toBe('dark');
    expect(resolveTheme(null, false)).toBe('light');
    expect(schemeOf(null)).toBe('light dark');
  });

  it('prefers an explicit override over the system preference', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(schemeOf('light')).toBe('light');
    expect(schemeOf('dark')).toBe('dark');
  });

  it('stores an override when toggling away from the OS scheme and clears it when toggling back', () => {
    // OS is light: toggle -> pin dark; OS turns dark -> stays dark; OS turns light -> toggle clears back to system.
    const pinned = nextTheme(null, false);
    expect(pinned).toBe('dark');
    expect(resolveTheme(pinned, true)).toBe('dark');
    expect(resolveTheme(pinned, false)).toBe('dark');
    expect(nextTheme(pinned, false)).toBeNull();

    // OS is dark: toggle -> pin light; toggle again -> clear back to system.
    const lightPinned = nextTheme(null, true);
    expect(lightPinned).toBe('light');
    expect(nextTheme(lightPinned, true)).toBeNull();
  });

  it('persists and clears the override in localStorage and ignores unknown values', () => {
    expect(readTheme()).toBeNull();
    writeTheme('light');
    expect(localStorage.getItem(THEME_KEY)).toBe('light');
    expect(readTheme()).toBe('light');

    localStorage.setItem(THEME_KEY, 'sepia');
    expect(readTheme()).toBeNull();

    writeTheme(null);
    expect(localStorage.getItem(THEME_KEY)).toBeNull();
    expect(THEME_COLORS.light).not.toBe(THEME_COLORS.dark);
  });

  it('handles blocked localStorage without throwing', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
      removeItem: () => { throw new Error('blocked'); },
    });
    expect(readTheme()).toBeNull();
    expect(() => writeTheme('light')).not.toThrow();
    expect(() => writeTheme(null)).not.toThrow();
  });
});
