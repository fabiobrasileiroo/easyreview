import { readFileSync } from 'node:fs';

const white = new Map<string, boolean>();

// AWS's general icons (client, document, database) are plain white drawings with no background of their own,
// so they need a dark one behind them on a light page. The files stay as AWS ships them. Build time only.
export function isWhiteIcon(id: string): boolean {
  if (!white.has(id)) white.set(id, !/(?:fill|stroke|stop-color)="#(?!fff(?:fff)?")/i.test(readFileSync(`public/aws-icons/${id}.svg`, 'utf8')));
  return white.get(id)!;
}
