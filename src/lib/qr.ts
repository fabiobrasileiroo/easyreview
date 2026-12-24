// Minimal zero-dependency QR Code encoder (ISO/IEC 18004, byte mode, EC level L, versions 1–40).
// Renders a crisp single-path SVG so progress sync links can be scanned on a phone without external packages.

// Error correction codewords per block and total block count for EC level L (versions 1..40).
// Data block lengths are derived from total raw codewords minus EC codewords (ISO/IEC 18004 Table 9).
const EC_PER_BLOCK_L = [
  7, 10, 15, 20, 26, 18, 20, 24, 30, 18,
  20, 24, 26, 30, 22, 24, 28, 30, 28, 28,
  28, 28, 30, 30, 26, 28, 30, 30, 30, 30,
  30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
];
const NUM_BLOCKS_L = [
  1, 1, 1, 1, 1, 2, 2, 2, 2, 4,
  4, 4, 4, 4, 6, 6, 6, 6, 7, 8,
  8, 9, 9, 10, 12, 12, 12, 13, 14, 15,
  16, 17, 18, 19, 19, 20, 21, 22, 24, 25,
];

function alignmentCenters(ver: number): number[] {
  if (ver === 1) return [];
  const count = Math.floor(ver / 7) + 2;
  const step = ver === 32 ? 26 : Math.ceil((ver * 4 + 4) / (count - 1) / 2) * 2;
  const out = [6];
  for (let pos = ver * 4 + 10; out.length < count; pos -= step) out.splice(1, 0, pos);
  return out;
}

function rawDataModules(ver: number): number {
  let n = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const a = Math.floor(ver / 7) + 2;
    n -= (25 * a - 10) * a - 55;
    if (ver >= 7) n -= 36;
  }
  return n;
}

function dataCodewords(ver: number): number {
  return Math.floor(rawDataModules(ver) / 8) - EC_PER_BLOCK_L[ver - 1] * NUM_BLOCKS_L[ver - 1];
}

// GF(256) multiplication modulo x^8 + x^4 + x^3 + x^2 + 1 (0x11d).
function gfMul(a: number, b: number): number {
  let r = 0;
  for (let i = 7; i >= 0; i--) {
    r = (r << 1) ^ ((r >>> 7) * 0x11d);
    if ((b >>> i) & 1) r ^= a;
  }
  return r;
}

function rsDivisor(degree: number): Uint8Array {
  const res = new Uint8Array(degree);
  res[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      res[j] = gfMul(res[j], root);
      if (j + 1 < degree) res[j] ^= res[j + 1];
    }
    root = gfMul(root, 0x02);
  }
  return res;
}

function rsRemainder(data: Uint8Array, divisor: Uint8Array): Uint8Array {
  const rem = new Uint8Array(divisor.length);
  for (const b of data) {
    const factor = b ^ rem[0];
    rem.copyWithin(0, 1);
    rem[rem.length - 1] = 0;
    for (let i = 0; i < divisor.length; i++) rem[i] ^= gfMul(divisor[i], factor);
  }
  return rem;
}

function addEccAndInterleave(data: Uint8Array, ver: number): Uint8Array {
  const numBlocks = NUM_BLOCKS_L[ver - 1];
  const ecLen = EC_PER_BLOCK_L[ver - 1];
  const rawTotal = Math.floor(rawDataModules(ver) / 8);
  const shortBlocks = numBlocks - (rawTotal % numBlocks);
  const shortBlockLen = Math.floor(rawTotal / numBlocks);
  const divisor = rsDivisor(ecLen);

  const blocks: Uint8Array[] = [];
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dLen = shortBlockLen - ecLen + (i < shortBlocks ? 0 : 1);
    const dat = data.subarray(k, k + dLen);
    k += dLen;
    const ecc = rsRemainder(dat, divisor);
    const block = new Uint8Array(shortBlockLen + 1);
    block.set(dat, 0);
    // Keep ECC aligned at the tail so interleaving aligns cleanly across short and long blocks.
    block.set(ecc, shortBlockLen - ecLen + 1);
    blocks.push(block);
  }

  const out = new Uint8Array(rawTotal);
  let idx = 0;
  for (let col = 0; col <= shortBlockLen; col++) {
    for (let b = 0; b < numBlocks; b++) {
      if (col === shortBlockLen - ecLen && b < shortBlocks) continue;
      out[idx++] = blocks[b][col];
    }
  }
  return out;
}

function buildDataCodewords(bytes: Uint8Array, ver: number): Uint8Array {
  const cap = dataCodewords(ver);
  const bits: number[] = [];
  const push = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  // Byte mode indicator (0100), character count (8 bits for v1..9, 16 bits for v10..40), payload bytes.
  push(0b0100, 4);
  push(bytes.length, ver <= 9 ? 8 : 16);
  for (const b of bytes) push(b, 8);
  // Terminator (up to 4 zero bits) and byte alignment.
  push(0, Math.min(4, cap * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const out = new Uint8Array(cap);
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    out[i / 8] = byte;
  }
  for (let i = bits.length / 8, pad = 0xec; i < cap; i++, pad ^= 0xec ^ 0x11) out[i] = pad;
  return out;
}

function drawFunctionPatterns(ver: number): { modules: boolean[][]; isFunc: boolean[][] } {
  const size = ver * 4 + 17;
  const modules = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const isFunc = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  const set = (x: number, y: number, dark: boolean) => {
    modules[y][x] = dark;
    isFunc[y][x] = true;
  };

  // Timing patterns
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  // Three 7x7 finder patterns + separators
  const drawFinder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x < 0 || x >= size || y < 0 || y >= size) continue;
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        set(x, y, dist !== 2 && dist !== 4);
      }
    }
  };
  drawFinder(3, 3);
  drawFinder(size - 4, 3);
  drawFinder(3, size - 4);

  // Alignment patterns
  const centers = alignmentCenters(ver);
  for (let i = 0; i < centers.length; i++) {
    for (let j = 0; j < centers.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === centers.length - 1) || (i === centers.length - 1 && j === 0)) continue;
      const cx = centers[i];
      const cy = centers[j];
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    }
  }

  // Reserve format info & dark module; version info for v >= 7
  drawFormatBits(modules, isFunc, 0);
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const bits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) !== 0;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(a, b, dark);
      set(b, a, dark);
    }
  }
  return { modules, isFunc };
}

function drawFormatBits(modules: boolean[][], isFunc: boolean[][], mask: number): void {
  const size = modules.length;
  // EC level L format indicator = 01
  const data = (0b01 << 3) | mask;
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const bits = ((data << 10) | rem) ^ 0x5412;
  const set = (x: number, y: number, dark: boolean) => {
    modules[y][x] = dark;
    isFunc[y][x] = true;
  };
  for (let i = 0; i <= 5; i++) set(8, i, ((bits >>> i) & 1) !== 0);
  set(8, 7, ((bits >>> 6) & 1) !== 0);
  set(8, 8, ((bits >>> 7) & 1) !== 0);
  set(7, 8, ((bits >>> 8) & 1) !== 0);
  for (let i = 9; i < 15; i++) set(14 - i, 8, ((bits >>> i) & 1) !== 0);

  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, ((bits >>> i) & 1) !== 0);
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, ((bits >>> i) & 1) !== 0);
  set(8, size - 8, true); // Always-dark module
}

function drawCodewords(modules: boolean[][], isFunc: boolean[][], data: Uint8Array): void {
  const size = modules.length;
  let bitIdx = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!isFunc[y][x] && bitIdx < data.length * 8) {
          modules[y][x] = ((data[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
          bitIdx++;
        }
      }
    }
  }
}

const MASKS: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

function applyMask(modules: boolean[][], isFunc: boolean[][], mask: number): void {
  const fn = MASKS[mask];
  const size = modules.length;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!isFunc[y][x] && fn(x, y)) modules[y][x] = !modules[y][x];
    }
  }
}

function penaltyScore(modules: boolean[][]): number {
  const size = modules.length;
  let score = 0;
  // Rule 1 (runs >= 5) & Rule 3 (finder-like patterns) on rows and columns
  const checkLine = (get: (i: number) => boolean) => {
    let runColor = get(0);
    let runLen = 1;
    const runs: number[] = [];
    for (let i = 1; i < size; i++) {
      const c = get(i);
      if (c === runColor) runLen++;
      else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runs.push(runLen);
        runColor = c;
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
    runs.push(runLen);
    // Pattern 1:1:3:1:1 surrounded by >= 4 light modules on either side
    let color = get(0);
    for (let i = 0; i + 4 < runs.length; i++, color = !color) {
      if (!color) continue;
      const n = runs[i];
      if (runs[i + 1] === n && runs[i + 2] === 3 * n && runs[i + 3] === n && runs[i + 4] === n) {
        if ((i > 0 && runs[i - 1] >= 4 * n) || (i + 5 < runs.length && runs[i + 5] >= 4 * n)) score += 40;
      }
    }
  };
  for (let y = 0; y < size; y++) checkLine((x) => modules[y][x]);
  for (let x = 0; x < size; x++) checkLine((y) => modules[y][x]);

  // Rule 2: 2x2 blocks of same color
  let dark = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const c = modules[y][x];
      if (c) dark++;
      if (x + 1 < size && y + 1 < size && c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) score += 3;
    }
  }
  // Rule 4: dark ratio balance
  const k = Math.ceil(Math.abs(dark * 20 - size * size * 10) / (size * size)) - 1;
  score += Math.max(0, k) * 10;
  return score;
}

export interface QrMatrix {
  version: number;
  size: number;
  modules: boolean[][];
}

export function encodeQr(text: string): QrMatrix {
  const bytes = new TextEncoder().encode(text);
  let ver = 0;
  for (let v = 1; v <= 40; v++) {
    const headerBits = 4 + (v <= 9 ? 8 : 16);
    if (headerBits + bytes.length * 8 <= dataCodewords(v) * 8) {
      ver = v;
      break;
    }
  }
  if (!ver) throw new Error('transfer.qr.tooLarge');

  const codewords = addEccAndInterleave(buildDataCodewords(bytes, ver), ver);
  const { modules, isFunc } = drawFunctionPatterns(ver);
  drawCodewords(modules, isFunc, codewords);

  let bestMask = 0;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    applyMask(modules, isFunc, mask);
    drawFormatBits(modules, isFunc, mask);
    const s = penaltyScore(modules);
    if (s < bestScore) {
      bestScore = s;
      bestMask = mask;
    }
    applyMask(modules, isFunc, mask);
  }
  applyMask(modules, isFunc, bestMask);
  drawFormatBits(modules, isFunc, bestMask);
  return { version: ver, size: modules.length, modules };
}

// High-contrast light quiet zone + dark modules so phone cameras scan reliably in both light and dark themes.
export function qrSvg(text: string, label = 'QR code', margin = 4): string {
  const { size, modules } = encodeQr(text);
  const total = size + margin * 2;
  const parts: string[] = [];
  for (let y = 0; y < size; y++) {
    let x = 0;
    while (x < size) {
      if (!modules[y][x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < size && modules[y][x]) x++;
      parts.push(`M${start + margin} ${y + margin}h${x - start}v1h-${x - start}z`);
    }
  }
  const safeLabel = label.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${safeLabel}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path fill="#06090d" d="${parts.join('')}"/></svg>`;
}
