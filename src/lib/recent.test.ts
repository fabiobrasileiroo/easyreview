import { afterEach, describe, expect, it, vi } from 'vitest';
import { readRecent } from './recent';

const stored = (path: string) =>
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ cert: 'saa-c03', code: 'SAA-C03', path, title: 'S3', at: 1 }) });

describe('readRecent', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('keeps a page of this site', () => {
    vi.stubEnv('BASE_URL', '/easyreview/');
    stored('/easyreview/saa-c03/s3/');
    expect(readRecent()?.path).toBe('/easyreview/saa-c03/s3/');
  });

  it.each(['//evil.example/easyreview/', '/other/', 'javascript:alert(1)', 'https://evil.example/'])('rejects %j', (path) => {
    vi.stubEnv('BASE_URL', '/easyreview/');
    stored(path);
    expect(readRecent()).toBeNull();
  });
});
