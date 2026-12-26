// A picture you can only see while it moves.
// Every square is random. Squares inside the shape come from one random sheet that slides up,
// squares outside come from another sheet that slides down. One still frame is pure noise.
export const W = 108, H = 192;
function sheet(seed) { let s = seed; const a = new Uint8Array(W * H); for (let i = 0; i < a.length; i++) { s = s * 48271 % 2147483647; a[i] = s / 2147483647 < .5 ? 1 : 0; } return a; }
const UP = sheet(20261), DOWN = sheet(77773);
const wrap = y => ((y % H) + H) % H;

// mask: 1 inside the shape, 0 outside. step: how many squares the sheets have moved. Returns 0 or 1 for every square.
export function frame(mask, step, out = new Uint8Array(W * H)) {
  for (let y = 0; y < H; y++) { const u = wrap(y + step) * W, d = wrap(y - step) * W; for (let x = 0; x < W; x++) { const i = y * W + x; out[i] = mask[i] ? UP[u + x] : DOWN[d + x]; } }
  return out;
}

// What an eye does: compare two frames and ask, for each area, "did this move up or down?"
export function seeMotion(a, b, size = 3) {
  const out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let up = 0, down = 0;
    for (let j = -size; j <= size; j++) for (let i = -size; i <= size; i++) { const X = x + i, Y = y + j; if (X < 0 || X >= W || Y < 1 || Y >= H - 1) continue; const v = b[Y * W + X]; if (v === a[(Y + 1) * W + X]) up++; if (v === a[(Y - 1) * W + X]) down++; }
    out[y * W + x] = up > down ? 1 : 0; }
  return out;
}
