// Draws the hidden shapes on a tiny canvas, one pixel per square, and turns them into masks.
import { W, H, frame } from './moving.js';
export const PINK = '#f3b6ff', DARK = '#2a0f1e', LIME = '#c8ff2e';
const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
const mask = new Uint8Array(W * H);
function read() { const d = g.getImageData(0, 0, W, H).data; for (let i = 0; i < mask.length; i++) mask[i] = d[i * 4 + 3] > 127 ? 1 : 0; return mask; }
const oval = (x, y, a, b) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };

export function catMask(t) {
  g.clearRect(0, 0, W, H); g.fillStyle = g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round';
  const wag = Math.sin(t * 3.4), tilt = Math.sin(t * 1.7) * .1, blink = t % 2.6 > 2.42;
  g.lineWidth = 9; g.beginPath(); g.moveTo(68, 158); g.bezierCurveTo(98, 162, 98 + wag * 4, 138, 91 + wag * 9, 116); g.stroke();
  oval(54, 140, 23, 26); g.fillRect(33, 146, 42, 20); oval(41, 164, 10, 5); oval(67, 164, 10, 5); oval(54, 120, 16, 18);
  g.save(); g.translate(54, 106); g.rotate(tilt); g.translate(0, -16);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 23, -1); g.lineTo(s * 21, -29); g.lineTo(s * 3, -13); g.fill(); }
  oval(0, 0, 25, 18.5);
  g.globalCompositeOperation = 'destination-out'; for (const s of [-1, 1]) oval(s * 10, -2, 4.6, blink ? 1 : 5.6); g.beginPath(); g.moveTo(-4, 7); g.lineTo(4, 7); g.lineTo(0, 11.5); g.fill(); g.restore();
  g.globalCompositeOperation = 'destination-out'; g.fillRect(52.5, 148, 3, 20); g.globalCompositeOperation = 'source-over';
  return read();
}
export function letterMask(s, font, y = 112, tall = 96) {
  g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.font = `200px ${font}`; g.textAlign = 'left'; const m = g.measureText(s), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  const wide = Math.min(72, w * tall / h * 1.35); g.save(); g.translate(W / 2 - wide / 2, y - tall / 2); g.scale(wide / w, tall / h); g.fillText(s, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent); g.restore();
  return read();
}
const bits = new Uint8Array(W * H), img = new ImageData(W, H), pic = document.createElement('canvas'); pic.width = W; pic.height = H; const pg = pic.getContext('2d');
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), P = rgb(PINK), D = rgb('#6b2a5c'), L = rgb(LIME);
// tint 0..1 colours the squares inside the shape, to explain the trick
export function paint(ctx, m, step, tint, w, h) {
  frame(m, step, bits); const d = img.data;
  for (let i = 0; i < bits.length; i++) { const on = bits[i], q = on && m[i] ? tint : 0; for (let k = 0; k < 3; k++) d[i * 4 + k] = on ? P[k] + (L[k] - P[k]) * q : D[k]; d[i * 4 + 3] = 255; }
  pg.putImageData(img, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(pic, 0, 0, w, h); ctx.imageSmoothingEnabled = true;
}
