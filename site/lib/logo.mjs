/** Original wordmark (DM Sans ExtraBold, .045em tracking, white + gold) converted to outlines. */
import { readFile } from 'node:fs/promises';
import opentype from 'opentype.js';
import wawoff2 from 'wawoff2';
export async function wordmark(fontPath) {
  const ttf = Buffer.from(await wawoff2.decompress(await readFile(fontPath)));
  const font = opentype.parse(ttf.buffer.slice(ttf.byteOffset, ttf.byteOffset + ttf.length));
  const S = 100, track = 4.5;
  let x = 0;
  const run = (s) => {
    let d = '';
    const gs = [...s].map((c) => font.charToGlyph(c));
    gs.forEach((g, i) => {
      d += g.getPath(x, 72, S).toPathData(1);
      x += (g.advanceWidth / font.unitsPerEm) * S + track + (gs[i + 1] ? (font.getKerningValue(g, gs[i + 1]) / font.unitsPerEm) * S : 0);
    });
    return d;
  };
  const a = run('NORTHERN '), b = run('ESTATES');
  return { a, b, w: Math.ceil(x - track), h: 74 };
}
