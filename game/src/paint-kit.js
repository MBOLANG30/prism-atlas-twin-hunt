// paint-kit.js — shared brushes for every painted world.
// All randomness is seeded, so the ORIGINAL and TWIN panels receive the
// exact same scatter of stars, stones and sparkles; only the planted
// differences may diverge.

export function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function verticalGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// A four-point sparkle star, the atlas motif repeated in every sky.
export function sparkle(ctx, x, y, r, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

export function starField(ctx, w, h, seed, count, t, maxY = 0.62) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w;
    const y = rnd() * h * maxY;
    const r = 0.8 + rnd() * 1.9;
    const tw = 0.55 + 0.45 * Math.sin(t * 1.7 + i * 1.37);
    disc(ctx, x, y, r, `rgba(255,252,230,${(0.35 + 0.6 * tw).toFixed(3)})`);
    if (i % 17 === 0) sparkle(ctx, x, y, 6 + r * 2.4, "#fff3c4", 0.5 + 0.4 * tw);
  }
}

// Soft drifting motes / snow / plankton / dust, tinted per world.
export function driftingMotes(ctx, w, h, seed, count, t, color, size = 2.4, fall = 9) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const bx = rnd() * w;
    const by = rnd() * h;
    const speed = 0.5 + rnd();
    const x = (bx + Math.sin(t * 0.4 * speed + i) * 14 + w) % w;
    const y = (by + t * fall * speed) % h;
    disc(ctx, x, y, size * (0.5 + rnd() * 0.8), color);
  }
}

export function pineTree(ctx, x, y, s, trunk, leaves) {
  roundRect(ctx, x - 3 * s, y - 16 * s, 6 * s, 18 * s, 2 * s, trunk);
  for (let i = 0; i < 3; i++) {
    const wHalf = (26 - i * 6) * s;
    const baseY = y - 12 * s - i * 20 * s;
    polygon(ctx, [[x - wHalf, baseY], [x + wHalf, baseY], [x, baseY - 34 * s]], leaves[i % leaves.length]);
  }
}

export function palmTree(ctx, x, y, s, lean, trunk, frond) {
  ctx.strokeStyle = trunk;
  ctx.lineWidth = 7 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 18 * s, y - 52 * s, x + lean * 40 * s, y - 86 * s);
  ctx.stroke();
  const tx = x + lean * 40 * s;
  const ty = y - 86 * s;
  ctx.strokeStyle = frond;
  ctx.lineWidth = 4.5 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(
      tx + Math.cos(a) * 34 * s, ty - Math.sin(a) * 30 * s - 8 * s,
      tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 26 * s + 20 * s);
    ctx.stroke();
  }
  disc(ctx, tx - 6 * s, ty + 5 * s, 5 * s, "#8a5a2b");
  disc(ctx, tx + 6 * s, ty + 6 * s, 5 * s, "#a06a33");
}

export function cloudPuff(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, color);
  ellipse(ctx, x + 2 * s, y - 10 * s, 24 * s, 15 * s, color);
}

export function flagOnPole(ctx, x, y, s, color, t, flip = 1) {
  line(ctx, x, y, x, y - 44 * s, "#5b4632", 3.4 * s);
  const wave = Math.sin(t * 5 + x * 0.05) * 3 * s;
  polygon(ctx, [
    [x, y - 44 * s],
    [x + flip * 30 * s, y - 38 * s + wave],
    [x, y - 29 * s],
  ], color);
}

export function lanternGlow(ctx, x, y, r, color, t, phase = 0) {
  const flicker = 0.82 + 0.18 * Math.sin(t * 7 + phase);
  const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(255,180,80,0)");
  ctx.save();
  ctx.globalAlpha = 0.5 * flicker;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  roundRect(ctx, x - r * 0.62, y - r * 0.85, r * 1.24, r * 1.7, r * 0.5, "#ffca7a");
  ring(ctx, x, y, r * 0.62, "rgba(146,64,14,.55)", 1.6);
  disc(ctx, x, y, r * 0.3, "#fff3d6");
}

// Little round-bodied bird with a flapping wing; used by several worlds.
export function roundBird(ctx, x, y, s, body, wing, beak, t, phase = 0, flip = 1) {
  const bob = Math.sin(t * 3.2 + phase) * 2.2 * s;
  const yy = y + bob;
  ellipse(ctx, x, yy, 15 * s, 12 * s, body);
  disc(ctx, x + flip * 11 * s, yy - 8 * s, 8.5 * s, body);
  polygon(ctx, [
    [x + flip * 18 * s, yy - 9 * s],
    [x + flip * 27 * s, yy - 6 * s],
    [x + flip * 18 * s, yy - 3 * s],
  ], beak);
  disc(ctx, x + flip * 13 * s, yy - 10 * s, 2.1 * s, "#1c1830");
  disc(ctx, x + flip * 13.8 * s, yy - 10.8 * s, 0.8 * s, "#ffffff");
  const flap = Math.sin(t * 9 + phase) * 0.55;
  ctx.save();
  ctx.translate(x - flip * 2 * s, yy - 2 * s);
  ctx.rotate(flip * (-0.25 - flap * 0.5));
  ellipse(ctx, -flip * 8 * s, 0, 12 * s, 6 * s, wing);
  ctx.restore();
  polygon(ctx, [
    [x - flip * 13 * s, yy - 2 * s],
    [x - flip * 26 * s, yy - 8 * s],
    [x - flip * 24 * s, yy + 4 * s],
  ], wing);
  ellipse(ctx, x + flip * 3 * s, yy + 5 * s, 9 * s, 6.5 * s, "rgba(255,255,255,.55)");
}
