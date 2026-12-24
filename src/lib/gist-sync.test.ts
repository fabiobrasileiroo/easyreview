import { beforeEach, describe, expect, it, vi } from 'vitest';
import { KEYS } from './storage';
import {
  GIST_CONFIG_KEY,
  GIST_FILENAME,
  clearGistConfig,
  readGistConfig,
  syncWithGist,
  writeGistConfig,
} from './gist-sync';

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('GitHub Secret Gist sync', () => {
  it('creates a private (public: false) Gist on first sync and stores config separately from KEYS', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ 'iam/basics': 100 }));
    const calls: { url: string; method: string; body?: string }[] = [];
    const mockFetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? 'GET';
      calls.push({ url, method, body: typeof init?.body === 'string' ? init.body : undefined });
      if (method === 'GET' && url.includes('per_page=100')) return jsonResponse([]);
      if (method === 'POST') return jsonResponse({ id: 'gist-123' }, 201);
      throw new Error(`unexpected call ${method} ${url}`);
    }) as unknown as typeof fetch;

    const result = await syncWithGist('ghp_test_token', mockFetch);

    expect(result.gistId).toBe('gist-123');
    expect(result.localChanged).toBe(false);
    const post = calls.find((c) => c.method === 'POST')!;
    const payload = JSON.parse(post.body!);
    expect(payload.public).toBe(false);
    expect(Object.keys(payload.files)).toEqual([GIST_FILENAME]);
    expect(JSON.parse(payload.files[GIST_FILENAME].content).data.known).toEqual({ 'iam/basics': 100 });
    expect(readGistConfig()?.token).toBe('ghp_test_token');
    expect(readGistConfig()?.gistId).toBe('gist-123');

    clearGistConfig();
    expect(readGistConfig()).toBeNull();
    expect(localStorage.getItem(GIST_CONFIG_KEY)).toBeNull();
  });

  it('auto-discovers an existing private Gist on a second device and merges progress non-destructively', async () => {
    localStorage.setItem(KEYS.known, JSON.stringify({ 's3/basics': 200 }));
    let patchedBody = '';
    const mockFetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? 'GET';
      if (method === 'GET' && url.includes('per_page=100')) {
        return jsonResponse([{ id: 'existing-gist', public: false, files: { [GIST_FILENAME]: {} } }]);
      }
      if (method === 'GET' && url.endsWith('/existing-gist')) {
        return jsonResponse({
          id: 'existing-gist',
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify({ version: 1, updatedAt: '2026-12-24T00:00:00Z', data: { known: { 'vpc/basics': 300 } } }),
            },
          },
        });
      }
      if (method === 'PATCH' && url.endsWith('/existing-gist')) {
        patchedBody = String(init?.body ?? '');
        return jsonResponse({ id: 'existing-gist' });
      }
      throw new Error(`unexpected call ${method} ${url}`);
    }) as unknown as typeof fetch;

    const result = await syncWithGist('ghp_device2', mockFetch);

    expect(result.gistId).toBe('existing-gist');
    expect(result.localChanged).toBe(true);
    expect(JSON.parse(localStorage.getItem(KEYS.known)!)).toEqual({ 's3/basics': 200, 'vpc/basics': 300 });
    const pushed = JSON.parse(JSON.parse(patchedBody).files[GIST_FILENAME].content);
    expect(pushed.data.known).toEqual({ 's3/basics': 200, 'vpc/basics': 300 });
  });

  it('maps 401/403 and missing token to clear i18n error keys', async () => {
    await expect(syncWithGist('   ')).rejects.toThrow('gist.error.token');
    writeGistConfig({ token: 'bad-token' });
    const mockFetch = vi.fn(async () => jsonResponse({ message: 'Bad credentials' }, 401)) as unknown as typeof fetch;
    await expect(syncWithGist(undefined, mockFetch)).rejects.toThrow('gist.error.auth');
  });
});
