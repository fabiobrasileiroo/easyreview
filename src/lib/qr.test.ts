import { describe, expect, it } from 'vitest';
import { encodeQr, qrSvg } from './qr';

describe('qr encoder', () => {
  it('encodes short and long URLs into valid square matrices with finder patterns', () => {
    const short = encodeQr('https://jhermesn.dev/easyreview/');
    expect(short.version).toBeGreaterThanOrEqual(2);
    expect(short.size).toBe(short.version * 4 + 17);
    expect(short.modules).toHaveLength(short.size);
    // Top-left finder pattern center (3, 3) and outer ring (0, 0) are dark; separator (7, 0) is light.
    expect(short.modules[0][0]).toBe(true);
    expect(short.modules[3][3]).toBe(true);
    expect(short.modules[0][7]).toBe(false);

    const long = encodeQr('https://jhermesn.dev/easyreview/#import=ER1.' + 'A'.repeat(400));
    expect(long.version).toBeGreaterThanOrEqual(12);
    expect(long.size).toBe(long.version * 4 + 17);
  });

  it('renders a crisp single-path SVG with a white quiet zone and escaped aria-label', () => {
    const svg = qrSvg('ER1.test', 'QR "progress" & <sync>');
    expect(svg).toContain('role="img"');
    expect(svg).toContain('aria-label="QR &quot;progress&quot; &amp; &lt;sync>"');
    expect(svg).toContain('fill="#ffffff"');
    expect(svg).toContain('fill="#06090d"');
    expect(svg.match(/<path /g)?.length).toBe(1);
  });

  it('throws transfer.qr.tooLarge when payload exceeds QR byte capacity', () => {
    expect(() => encodeQr('x'.repeat(3000))).toThrow('transfer.qr.tooLarge');
  });
});
