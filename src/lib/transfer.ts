// Moves saved progress between browsers as a text code, a shareable URL hash (#import=ER1....),
// or a GitHub Secret Gist snapshot: the storage keys as JSON, deflate-compressed and base64url-encoded,
// behind a version prefix.
import { KEYS, readJson, writeJson } from './storage';

const PREFIX = 'ER1.';
export const IMPORT_HASH_PREFIX = '#import=';

export type SavedProgress = Partial<Record<keyof typeof KEYS, unknown>>;

export interface ProgressCounts {
  known: number;
  cards: number;
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  return new Uint8Array(await new Response(new Blob([new Uint8Array(bytes)]).stream().pipeThrough(stream)).arrayBuffer());
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const fromBase64Url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

export function readProgressSnapshot(): SavedProgress {
  const saved: SavedProgress = {};
  for (const [name, key] of Object.entries(KEYS)) {
    const value = readJson<unknown>(key, null);
    if (isRecord(value)) saved[name as keyof typeof KEYS] = value;
  }
  return saved;
}

export function sanitizeSnapshot(raw: unknown): SavedProgress {
  if (!isRecord(raw)) return {};
  const out: SavedProgress = {};
  for (const name of Object.keys(KEYS) as (keyof typeof KEYS)[]) {
    const value = raw[name];
    if (isRecord(value)) out[name] = value;
  }
  return out;
}

export function countProgress(saved: SavedProgress): ProgressCounts {
  const known = isRecord(saved.known) ? Object.keys(saved.known).length : 0;
  const cards = isRecord(saved.progress) ? Object.keys(saved.progress).length : 0;
  return { known, cards };
}

export function writeProgressSnapshot(saved: SavedProgress): void {
  const clean = sanitizeSnapshot(saved);
  for (const key of Object.values(KEYS)) localStorage.removeItem(key);
  for (const [name, value] of Object.entries(clean)) writeJson(KEYS[name as keyof typeof KEYS], value);
}

// Non-destructive timestamp-aware merge so studying on desktop and phone never drops newer progress.
export function mergeProgressSnapshots(local: SavedProgress, remote: SavedProgress): SavedProgress {
  const a = sanitizeSnapshot(local);
  const b = sanitizeSnapshot(remote);
  const merged: SavedProgress = {};

  // Known sections: keep union, taking the latest timestamp when both have the section.
  const known: Record<string, number> = {};
  for (const src of [a.known, b.known]) {
    if (!isRecord(src)) continue;
    for (const [id, ts] of Object.entries(src)) {
      if (typeof ts === 'number' && Number.isFinite(ts) && ts > (known[id] ?? -1)) known[id] = ts;
    }
  }
  if (Object.keys(known).length) merged.known = known;

  // Flashcard states: keep union, preferring the card review with the newer `at` timestamp.
  const progress: Record<string, Record<string, unknown>> = {};
  for (const src of [a.progress, b.progress]) {
    if (!isRecord(src)) continue;
    for (const [id, state] of Object.entries(src)) {
      if (!isRecord(state)) continue;
      const cur = progress[id];
      const curAt = typeof cur?.at === 'number' ? cur.at : -1;
      const nextAt = typeof state.at === 'number' ? state.at : 0;
      if (!cur || nextAt >= curAt) progress[id] = state;
    }
  }
  if (Object.keys(progress).length) merged.progress = progress;

  // Recent page: keep whichever device navigated most recently.
  const ra = isRecord(a.recent) ? a.recent : null;
  const rb = isRecord(b.recent) ? b.recent : null;
  if (ra || rb) {
    const atA = typeof ra?.at === 'number' ? ra.at : -1;
    const atB = typeof rb?.at === 'number' ? rb.at : -1;
    merged.recent = atB > atA ? rb! : ra!;
  }

  // Boolean cert flags: union (OR).
  for (const flagKey of ['complete', 'celebrated'] as const) {
    const out: Record<string, boolean> = {};
    for (const src of [a[flagKey], b[flagKey]]) {
      if (!isRecord(src)) continue;
      for (const [cert, val] of Object.entries(src)) if (val) out[cert] = true;
    }
    if (Object.keys(out).length) merged[flagKey] = out;
  }

  return merged;
}

export async function encodeSnapshot(saved: SavedProgress): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(sanitizeSnapshot(saved)));
  return PREFIX + toBase64Url(await pipe(json, new CompressionStream('deflate-raw')));
}

export async function exportCode(): Promise<string> {
  return encodeSnapshot(readProgressSnapshot());
}

// Validates and decodes an ER1. code without modifying localStorage.
export async function decodeCode(code: string): Promise<SavedProgress> {
  const trimmed = code.replace(/\s+/g, '');
  if (!trimmed.startsWith(PREFIX)) throw new Error('transfer.error.notCode');
  let raw: unknown;
  try {
    const bytes = await pipe(fromBase64Url(trimmed.slice(PREFIX.length)), new DecompressionStream('deflate-raw'));
    raw = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error('transfer.error.damaged');
  }
  const clean = sanitizeSnapshot(raw);
  if (!Object.keys(clean).length) throw new Error('transfer.error.empty');
  return clean;
}

// Replaces or merges this browser's progress with the code's. Throws on anything that isn't a code from this site;
// the error message is an interface string key (src/i18n), so the page can show it in the reader's language.
export async function importCode(code: string, mode: 'replace' | 'merge' = 'replace'): Promise<void> {
  const incoming = await decodeCode(code);
  const next = mode === 'merge' ? mergeProgressSnapshots(readProgressSnapshot(), incoming) : incoming;
  writeProgressSnapshot(next);
}

// Shareable link using the URL hash so the progress payload is never transmitted to any server.
export function buildImportUrl(code: string, pageUrl: string): string {
  const url = new URL(pageUrl);
  url.hash = `${IMPORT_HASH_PREFIX}${code}`;
  return url.toString();
}

export function extractImportCode(hash: string): string | null {
  if (!hash.startsWith(IMPORT_HASH_PREFIX)) return null;
  const code = decodeURIComponent(hash.slice(IMPORT_HASH_PREFIX.length)).trim();
  return code.startsWith(PREFIX) ? code : null;
}
