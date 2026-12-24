import { beforeEach, describe, expect, it, vi } from 'vitest';
import { KEYS } from './storage';
import { GIST_CONFIG_KEY } from './gist-sync';
import { buildImportUrl, countProgress, decodeCode, exportCode, extractImportCode, importCode, mergeProgressSnapshots } from './transfer';

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
});

describe('progress code', () => {
  it('round-trips every saved key', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ 'codedeploy/agent-setup': 1 }));
    localStorage.setItem(KEYS.progress, JSON.stringify({ 'codedeploy-011': { due: 1, ivl: 3 } }));
    const code = await exportCode();
    localStorage.removeItem(KEYS.known);
    localStorage.removeItem(KEYS.progress);

    await importCode(code);

    expect(JSON.parse(localStorage.getItem(KEYS.known)!)).toEqual({ 'codedeploy/agent-setup': 1 });
    expect(JSON.parse(localStorage.getItem(KEYS.progress)!)).toEqual({ 'codedeploy-011': { due: 1, ivl: 3 } });
  });

  it('replaces progress the code does not hold', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ a: 1 }));
    const code = await exportCode();
    localStorage.setItem(KEYS.progress, JSON.stringify({ stale: {} }));

    await importCode(code);

    expect(localStorage.getItem(KEYS.progress)).toBeNull();
  });

  it.each([
    ['not a code', 'transfer.error.notCode'],
    ['ER1.@@@', 'transfer.error.damaged'],
  ])('rejects %j', async (code, message) => {
    await expect(importCode(code)).rejects.toThrow(message);
  });

  it('rejects a code with no progress and leaves storage alone', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ a: 1 }));
    const empty = await (async () => {
      localStorage.removeItem(KEYS.known);
      const c = await exportCode();
      localStorage.setItem(KEYS.known, JSON.stringify({ a: 1 }));
      return c;
    })();

    await expect(importCode(empty)).rejects.toThrow('transfer.error.empty');
    expect(localStorage.getItem(KEYS.known)).toBe('{"a":1}');
  });

  it('never exports the GitHub Gist token key into progress codes', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ 's3/basics': 10 }));
    localStorage.setItem(GIST_CONFIG_KEY, JSON.stringify({ token: 'ghp_secret_token_never_leak' }));

    const code = await exportCode();
    const decoded = await decodeCode(code);
    expect(JSON.stringify(decoded)).not.toContain('ghp_secret_token_never_leak');
    expect(countProgress(decoded)).toEqual({ known: 1, cards: 0 });
  });

  it('merges progress non-destructively by keeping the newest timestamp per item', async () => {
    const merged = mergeProgressSnapshots(
      {
        known: { 'a/1': 100, 'b/2': 300 },
        progress: { c1: { at: 200, reps: 2 }, c2: { at: 500, reps: 4 } },
        recent: { cert: 'aif-c01', code: 'AIF-C01', path: '/aif-c01/', title: 'Overview', at: 100 },
        complete: { 'aif-c01': true },
      },
      {
        known: { 'a/1': 250, 'c/3': 400 },
        progress: { c1: { at: 350, reps: 3 }, c2: { at: 100, reps: 1 }, c3: { at: 600, reps: 1 } },
        recent: { cert: 'saa-c03', code: 'SAA-C03', path: '/saa-c03/', title: 'VPC', at: 500 },
        complete: { 'clf-c02': true },
      },
    );
    expect(merged.known).toEqual({ 'a/1': 250, 'b/2': 300, 'c/3': 400 });
    expect(merged.progress).toEqual({
      c1: { at: 350, reps: 3 },
      c2: { at: 500, reps: 4 },
      c3: { at: 600, reps: 1 },
    });
    expect((merged.recent as { cert: string }).cert).toBe('saa-c03');
    expect(merged.complete).toEqual({ 'aif-c01': true, 'clf-c02': true });
  });

  it('builds and extracts #import= URLs and merges incoming codes', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ 's3/basics': 100 }));
    const code = await exportCode();
    const url = buildImportUrl(code, 'https://jhermesn.dev/easyreview/pt-br/#old');
    expect(url).toBe(`https://jhermesn.dev/easyreview/pt-br/#import=${code}`);
    expect(extractImportCode(new URL(url).hash)).toBe(code);
    expect(extractImportCode('#section-id')).toBeNull();

    localStorage.setItem(KEYS.known, JSON.stringify({ 'vpc/basics': 200 }));
    await importCode(code, 'merge');
    expect(JSON.parse(localStorage.getItem(KEYS.known)!)).toEqual({ 's3/basics': 100, 'vpc/basics': 200 });
  });
});
