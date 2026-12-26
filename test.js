// node test.js
import assert from 'node:assert/strict';
import { W, H, frame, seeMotion } from './moving.js';

// a test shape: a big disc with a hole
const mask = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x - 54, y - 100); mask[y * W + x] = d < 38 && d > 12 ? 1 : 0; }
let inside = 0, nIn = 0, outside = 0, nOut = 0, edge = 0, nEdge = 0, right = 0, all = 0;
for (let step = 0; step < 60; step++) {
  const a = frame(mask, step), b = frame(mask, step + 1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (mask[i]) { inside += a[i]; nIn++; } else { outside += a[i]; nOut++; }
    if (x && mask[i] !== mask[i - 1]) { edge += a[i] === a[i - 1] ? 1 : 0; nEdge++; } if (y && mask[i] !== mask[i - W]) { edge += a[i] === a[i - W] ? 1 : 0; nEdge++; } }
  if (step % 10 === 0) { const see = seeMotion(a, b); for (let i = 0; i < see.length; i++) { all++; if (see[i] === mask[i]) right++; } }
}
const near = (v, name) => assert.ok(Math.abs(v - .5) < .02, `${name} is ${v.toFixed(3)}, should be about 0.5`);
near(inside / nIn, 'light squares inside'); near(outside / nOut, 'light squares outside'); near(edge / nEdge, 'matching squares across the edge');
assert.ok(right / all > .93, `movement shows ${(right / all * 100).toFixed(1)}% of the shape`);
assert.deepEqual(frame(mask, 7), frame(mask, 7), 'the same moment always looks the same');
console.log(`All tests passed. One frame: ${(inside / nIn * 100).toFixed(1)}% light inside, ${(outside / nOut * 100).toFixed(1)}% outside, edge ${(edge / nEdge * 100).toFixed(1)}%. Two frames: ${(right / all * 100).toFixed(1)}% of the shape is clear.`);
