// Optional cross-device sync backed by a private GitHub Secret Gist owned by the reader.
// Stored under its own localStorage key (never inside storage.ts KEYS) so the Personal Access Token
// can never be exported into ER1. progress codes, sync links, or QR codes.
import {
  mergeProgressSnapshots,
  readProgressSnapshot,
  sanitizeSnapshot,
  writeProgressSnapshot,
  type SavedProgress,
} from './transfer';

export const GIST_CONFIG_KEY = 'easyreview:gist:v1';
export const GIST_FILENAME = 'easyreview-progress.json';
export const GIST_DESCRIPTION = 'Easy Review — AWS study progress (private sync)';
export const GITHUB_TOKEN_URL =
  'https://github.com/settings/tokens/new?scopes=gist&description=Easy%20Review%20progress%20sync';

const API = 'https://api.github.com/gists';

export interface GistConfig {
  token: string;
  gistId?: string;
  lastSynced?: number;
}

interface GistEnvelope {
  version: 1;
  updatedAt: string;
  data: SavedProgress;
}

interface GistRecord {
  id: string;
  public?: boolean;
  files?: Record<string, { content?: string }>;
}

export function readGistConfig(): GistConfig | null {
  try {
    const raw = JSON.parse(localStorage.getItem(GIST_CONFIG_KEY) ?? 'null');
    if (!raw || typeof raw !== 'object' || typeof raw.token !== 'string' || !raw.token.trim()) return null;
    return {
      token: raw.token.trim(),
      gistId: typeof raw.gistId === 'string' && raw.gistId ? raw.gistId : undefined,
      lastSynced: typeof raw.lastSynced === 'number' && Number.isFinite(raw.lastSynced) ? raw.lastSynced : undefined,
    };
  } catch {
    return null;
  }
}

export function writeGistConfig(config: GistConfig): void {
  try {
    localStorage.setItem(GIST_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Unavailable storage: skip persistence without breaking the session.
  }
}

export function clearGistConfig(): void {
  try {
    localStorage.removeItem(GIST_CONFIG_KEY);
  } catch {
    // Unavailable storage.
  }
}

function authHeaders(token: string, json = false): Record<string, string> {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    ...(json ? { 'Content-Type': 'application/json' } : {}),
  };
}

function mapStatusError(status: number): Error {
  if (status === 401 || status === 403) return new Error('gist.error.auth');
  return new Error('gist.error.network');
}

function parseGistContent(content: string | undefined): SavedProgress {
  if (!content) return {};
  try {
    const parsed = JSON.parse(content);
    if (parsed && typeof parsed === 'object' && 'data' in parsed) return sanitizeSnapshot(parsed.data);
    return sanitizeSnapshot(parsed);
  } catch {
    return {};
  }
}

export async function findExistingGist(token: string, fetchImpl: typeof fetch = fetch): Promise<string | undefined> {
  const res = await fetchImpl(`${API}?per_page=100`, {
    headers: authHeaders(token),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => {
    throw new Error('gist.error.network');
  });
  if (!res.ok) throw mapStatusError(res.status);
  const list = (await res.json()) as GistRecord[];
  if (!Array.isArray(list)) return undefined;
  // Prefer a private gist containing our exact filename; fall back to any matching gist owned by the user.
  const match =
    list.find((g) => g.public === false && g.files && GIST_FILENAME in g.files) ??
    list.find((g) => g.files && GIST_FILENAME in g.files);
  return match?.id;
}

export async function pullGist(
  token: string,
  gistId: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SavedProgress | null> {
  const res = await fetchImpl(`${API}/${encodeURIComponent(gistId)}`, {
    headers: authHeaders(token),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => {
    throw new Error('gist.error.network');
  });
  if (res.status === 404) return null;
  if (!res.ok) throw mapStatusError(res.status);
  const gist = (await res.json()) as GistRecord;
  return parseGistContent(gist.files?.[GIST_FILENAME]?.content);
}

export async function pushGist(
  token: string,
  gistId: string | undefined,
  data: SavedProgress,
  fetchImpl: typeof fetch = fetch,
): Promise<string> {
  const envelope: GistEnvelope = {
    version: 1,
    updatedAt: new Date().toISOString(),
    data: sanitizeSnapshot(data),
  };
  const body = JSON.stringify({
    description: GIST_DESCRIPTION,
    ...(gistId ? {} : { public: false }),
    files: {
      [GIST_FILENAME]: { content: JSON.stringify(envelope, null, 2) },
    },
  });
  const url = gistId ? `${API}/${encodeURIComponent(gistId)}` : API;
  const res = await fetchImpl(url, {
    method: gistId ? 'PATCH' : 'POST',
    headers: authHeaders(token, true),
    body,
    signal: AbortSignal.timeout(10_000),
  }).catch(() => {
    throw new Error('gist.error.network');
  });
  if (!res.ok) throw mapStatusError(res.status);
  const saved = (await res.json()) as GistRecord;
  return saved.id;
}

export interface SyncResult {
  gistId: string;
  syncedAt: number;
  localChanged: boolean;
}

// Pulls remote progress (creating or auto-discovering the private Gist if needed), merges non-destructively
// with local progress by timestamp, writes the merged snapshot locally, and pushes it back to the Gist.
export async function syncWithGist(
  tokenOverride?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SyncResult> {
  const existing = readGistConfig();
  const token = (tokenOverride ?? existing?.token ?? '').trim();
  if (!token) throw new Error('gist.error.token');

  let gistId = existing && existing.token === token ? existing.gistId : undefined;
  let remote: SavedProgress | null = null;

  if (gistId) {
    remote = await pullGist(token, gistId, fetchImpl);
    if (remote === null) gistId = undefined;
  }
  if (!gistId) {
    gistId = await findExistingGist(token, fetchImpl);
    if (gistId) remote = await pullGist(token, gistId, fetchImpl);
  }

  const local = readProgressSnapshot();
  const merged = remote ? mergeProgressSnapshots(local, remote) : local;
  const localChanged = JSON.stringify(local) !== JSON.stringify(merged);
  if (localChanged) writeProgressSnapshot(merged);

  const savedId = await pushGist(token, gistId, merged, fetchImpl);
  const syncedAt = Date.now();
  writeGistConfig({ token, gistId: savedId, lastSynced: syncedAt });
  return { gistId: savedId, syncedAt, localChanged };
}
