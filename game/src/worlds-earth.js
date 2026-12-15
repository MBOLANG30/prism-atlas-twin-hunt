// worlds-earth.js — three painted worlds of sea, sand and stage-light.
// Same contract as worlds-sky.js: the twin painter receives the altered
// difference ids; everything else, animation included, stays identical.

import {
  seededRandom, verticalGradient, disc, ring, ellipse, polygon, roundRect,
  line, sparkle, starField, driftingMotes, palmTree, cloudPuff, flagOnPole,
  lanternGlow, roundBird,
} from "./paint-kit.js";

/* ================= 2 · Coral Reef Laboratory ================= */
export function paintReef(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#7fe3e0"], [0.35, "#2ba8c9"], [0.75, "#14719e"], [1, "#0d4d73"]]);
  // Sun rays through the water
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = "#fffbe8";
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 128 + Math.sin(t * 0.5 + i) * 10;
    polygon(ctx, [[x, 0], [x + 44, 0], [x + 110, H], [x + 30, H]], "#fffbe8");
  }
  ctx.restore();
  // Distant reef silhouettes + fish school
  polygon(ctx, [[0, 492], [0, 372], [90, 330], [190, 386], [300, 344], [430, 392], [540, 348], [612, 386], [612, 492]], "rgba(10,70,105,.55)");
  const schoolRnd = seededRandom(202);
  for (let i = 0; i < 16; i++) {
    const fx = ((schoolRnd() * W + t * 17) % (W + 60)) - 30;
    const fy = 66 + schoolRnd() * 96 + Math.sin(t * 2 + i) * 4;
    ellipse(ctx, fx, fy, 10, 4.6, "rgba(20,80,120,.65)");
    polygon(ctx, [[fx - 9, fy], [fx - 17, fy - 5], [fx - 17, fy + 5]], "rgba(20,80,120,.65)");
  }
  // Sandy floor with caustic sparkles
  const sand = ctx.createLinearGradient(0, 420, 0, H);
  sand.addColorStop(0, "#f2dfae");
  sand.addColorStop(1, "#d9b978");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(0, 448);
  ctx.quadraticCurveTo(200, 424, 380, 444);
  ctx.quadraticCurveTo(520, 458, 612, 442);
  ctx.lineTo(612, 492); ctx.lineTo(0, 492);
  ctx.closePath(); ctx.fill();
  const caustic = seededRandom(88);
  for (let i = 0; i < 30; i++) {
    ellipse(ctx, caustic() * W, 448 + caustic() * 38, 12 + caustic() * 16, 3.4, "rgba(255,255,240,.4)");
  }
  // Glass research dome on the reef
  roundRect(ctx, 226, 356, 164, 88, 18, "#9db8c9");
  roundRect(ctx, 226, 356, 164, 24, 12, "#c3d6e2");
  const domeGrad = ctx.createLinearGradient(0, 210, 0, 366);
  domeGrad.addColorStop(0, "rgba(210,250,255,.42)");
  domeGrad.addColorStop(1, "rgba(160,225,245,.14)");
  ctx.fillStyle = domeGrad;
  ctx.beginPath(); ctx.arc(308, 364, 104, Math.PI, 0); ctx.closePath(); ctx.fill();
  // Inside the lab: desk, microscope, charts, plant
  roundRect(ctx, 248, 392, 120, 12, 4, "#7a5238");
  line(ctx, 258, 404, 258, 436, "#5d4030", 6);
  line(ctx, 358, 404, 358, 436, "#5d4030", 6);
  roundRect(ctx, 262, 356, 34, 38, 4, "#fff8e8");
  polylineChart(ctx, 266, 386);
  roundRect(ctx, 316, 352, 40, 42, 4, "#e8f6ff");
  disc(ctx, 336, 368, 11, "#ff8fab");
  ring(ctx, 336, 368, 15, "#2ba8c9", 3);
  line(ctx, 322, 386, 350, 386, "#2ba8c9", 3);
  // Microscope (difference: swapped for a telescope in the twin)
  if (A.has("microscope")) {
    ctx.save();
    ctx.translate(292, 392); ctx.rotate(-0.7);
    roundRect(ctx, -7, -52, 15, 56, 6, "#33477e");
    roundRect(ctx, -10, -60, 21, 12, 4, "#ffd166");
    ctx.restore();
    polygon(ctx, [[278, 392], [306, 392], [292, 368]], "#5d6b9e");
  } else {
    line(ctx, 292, 392, 292, 362, "#33477e", 7);
    ctx.save();
    ctx.translate(292, 360); ctx.rotate(0.5);
    roundRect(ctx, -6, -34, 12, 38, 5, "#33477e");
    disc(ctx, 0, -36, 6, "#ffd166");
    ctx.restore();
    roundRect(ctx, 276, 386, 34, 7, 3, "#33477e");
    disc(ctx, 292, 374, 5, "#7fe3e0");
  }
  // Potted kelp plant in the lab
  polygon(ctx, [[368, 392], [386, 392], [382, 412], [372, 412]], "#c96f4a");
  for (let i = -1; i <= 1; i++) {
    ctx.strokeStyle = "#2f9e63"; ctx.lineWidth = 4.4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(377, 392);
    ctx.quadraticCurveTo(377 + i * 12 + Math.sin(t * 2 + i) * 3, 368, 377 + i * 17, 348 - Math.abs(i) * -8);
    ctx.stroke();
  }
  // Scientist silhouette waving (difference: hair bun colour)
  const scx = 308;
  disc(ctx, scx, 318, 13, "#f2c49b");
  ctx.fillStyle = A.has("scientist-hair") ? "#ff5d8f" : "#4a2f22";
  ctx.beginPath(); ctx.arc(scx, 313, 13.5, Math.PI, 0); ctx.closePath(); ctx.fill();
  disc(ctx, scx, 300, 6.5, A.has("scientist-hair") ? "#ff5d8f" : "#4a2f22");
  roundRect(ctx, scx - 14, 330, 28, 34, 9, "#ffffff");
  roundRect(ctx, scx - 14, 330, 28, 12, 6, "#39d5c0");
  const wave = Math.sin(t * 4.4) * 0.35;
  ctx.save();
  ctx.translate(scx + 13, 336); ctx.rotate(-2.2 + wave);
  line(ctx, 0, 0, 0, 24, "#ffffff", 9);
  disc(ctx, 0, 27, 5.4, "#f2c49b");
  ctx.restore();
  line(ctx, scx - 13, 336, scx - 24, 356, "#ffffff", 9);
  disc(ctx, scx - 4.5, 318, 2, "#1c1830");
  disc(ctx, scx + 4.5, 318, 2, "#1c1830");
  ctx.strokeStyle = "#b06a3b"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(scx, 322, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // Dome frame + airlock + beacon
  ctx.strokeStyle = "rgba(225,250,255,.9)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(308, 364, 104, Math.PI, 0); ctx.stroke();
  for (const a of [0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(308, 364, 104 * Math.cos(a * Math.PI * 0.5) + 6, 104, 0, Math.PI, 0);
    ctx.stroke();
  }
  line(ctx, 204, 364, 412, 364, "rgba(225,250,255,.9)", 5);
  ctx.save();
  ctx.globalAlpha = 0.4; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 8; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(308, 364, 88, Math.PI * 1.16, Math.PI * 1.4); ctx.stroke();
  ctx.restore();
  roundRect(ctx, 288, 404, 40, 40, 12, "#5d7d94");
  disc(ctx, 308, 424, 10, "#bfe8ff");
  ring(ctx, 308, 424, 10, "#33477e", 3.4);
  disc(ctx, 308, 256, 6, Math.sin(t * 3.6) > 0 ? "#ff5252" : "#8a2a2a");
  line(ctx, 308, 262, 308, 276, "#5d7d94", 4);
  // Coral garden left (difference: staghorn turns violet)
  coralBranch(ctx, 74, 452, 1.15, A.has("coral") ? "#b388ff" : "#ff7a59", t);
  coralBranch(ctx, 128, 458, 0.8, "#ff8fab", t + 2);
  brainCoral(ctx, 178, 456, 26, "#ffb35c");
  seaFan(ctx, 36, 420, 1, "#c94f7c", t);
  // Coral garden right
  coralBranch(ctx, 540, 454, 1.05, "#ff7a59", t + 4);
  brainCoral(ctx, 470, 460, 22, "#39d5c0");
  seaFan(ctx, 584, 424, 0.9, "#7c6cff", t + 1);
  // Anemone with clownfish (difference: clownfish loses a stripe)
  anemone(ctx, 452, 438, t);
  const cfx = 452 + Math.sin(t * 1.8) * 8, cfy = 402 + Math.cos(t * 2.3) * 5;
  ellipse(ctx, cfx, cfy, 17, 10.5, "#ff8c42");
  polygon(ctx, [[cfx - 15, cfy], [cfx - 27, cfy - 8], [cfx - 27, cfy + 8]], "#ff8c42");
  ellipse(ctx, cfx + 5, cfy, 4.6, 10, "#ffffff");
  if (!A.has("clownfish")) ellipse(ctx, cfx - 7, cfy, 3.6, 9, "#ffffff");
  disc(ctx, cfx + 11, cfy - 3, 2.4, "#1c1830");
  ellipse(ctx, cfx - 1, cfy + 5, 7, 4, "#ffb35c", 0.5);
  // Sea turtle cruising (difference: shell spots)
  const ttx = 150 + Math.sin(t * 0.42) * 15, tty = 168 + Math.cos(t * 0.6) * 7;
  ellipse(ctx, ttx - 34, tty + 14, 17, 7.5, "#3f9e7a", 0.7 + Math.sin(t * 2.6) * 0.22);
  ellipse(ctx, ttx + 30, tty + 16, 17, 7.5, "#3f9e7a", -0.7 - Math.sin(t * 2.6) * 0.22);
  ellipse(ctx, ttx, tty, 44, 29, "#2f7a5c");
  ellipse(ctx, ttx, tty - 4, 37, 23, "#43a87c");
  const spotCol = A.has("turtle") ? "#ffd166" : "#2f7a5c";
  const spots = [[-18, -12], [2, -17], [20, -9], [-8, 2], [13, 5], [-24, 3]];
  for (const [ox, oy] of spots) {
    polygon(ctx, hexagonPoints(ttx + ox, tty + oy, 8.5), spotCol);
  }
  disc(ctx, ttx + 52, tty - 6, 13, "#43a87c");
  disc(ctx, ttx + 57, tty - 10, 2.6, "#1c1830");
  ellipse(ctx, ttx + 50, tty + 2, 6, 3.4, "#7fd6ae");
  // Jellyfish trio (difference: middle one missing)
  const jellies = [[84, 120, "#ff8fab"], [512, 104, "#b388ff"], [556, 196, "#7fe3e0"]];
  jellies.forEach(([jx, jy, col], i) => {
    if (A.has("jellyfish") && i === 1) return;
    jellyfish(ctx, jx + Math.sin(t * 0.8 + i * 2) * 9, jy + Math.cos(t * 0.9 + i) * 8, 1 - i * 0.12, col, t + i * 2);
  });
  // Seahorse by the right coral (difference: faces the other way)
  seahorse(ctx, 508, 356 + Math.sin(t * 1.6) * 5, A.has("seahorse") ? -1 : 1);
  // Treasure chest (difference: lid open with gold glow)
  const chx = 96, chy = 448;
  roundRect(ctx, chx - 34, chy - 16, 68, 34, 6, "#7a4a35");
  for (let i = 0; i < 3; i++) line(ctx, chx - 34, chy - 6 + i * 10, chx + 34, chy - 6 + i * 10, "rgba(46,26,16,.55)", 3);
  if (A.has("chest")) {
    ctx.save();
    ctx.translate(chx - 34, chy - 16); ctx.rotate(-0.95);
    roundRect(ctx, 0, -20, 68, 20, 9, "#8d5a40");
    ctx.restore();
    ellipse(ctx, chx, chy - 18, 30, 9, "#ffd166");
    for (let i = 0; i < 7; i++) disc(ctx, chx - 24 + i * 8, chy - 20 - (i % 3) * 3, 4.6, "#ffe9b0");
    sparkle(ctx, chx + 12, chy - 34, 9, "#fff3cf", 0.85);
    sparkle(ctx, chx - 16, chy - 28, 7, "#fff3cf", 0.7);
  } else {
    ctx.fillStyle = "#8d5a40";
    ctx.beginPath(); ctx.arc(chx, chy - 14, 34, Math.PI, 0); ctx.closePath(); ctx.fill();
    line(ctx, chx - 34, chy - 14, chx + 34, chy - 14, "#5d3826", 4);
  }
  roundRect(ctx, chx - 7, chy - 22, 14, 18, 4, "#ffd166");
  disc(ctx, chx, chy - 14, 3.4, "#8a6420");
  // Starfish + shells (difference: starfish colour)
  starfish(ctx, 560, 462, 19, A.has("starfish") ? "#39d5c0" : "#ff9e57", 0.4);
  starfish(ctx, 206, 466, 14, "#ff8fab", 1.1);
  shell(ctx, 420, 468, 1, "#ffd6e8");
  shell(ctx, 160, 474, 0.8, "#fff3cf");
  // Bubbles everywhere
  const bub = seededRandom(707);
  for (let i = 0; i < 26; i++) {
    const bx = bub() * W;
    const by = H - ((bub() * H + t * (16 + bub() * 20)) % H);
    ring(ctx, bx, by, 2 + bub() * 4.4, "rgba(230,250,255,.75)", 1.5);
    disc(ctx, bx - 1.4, by - 1.4, 1.1, "rgba(255,255,255,.9)");
  }
  driftingMotes(ctx, W, H, 3131, 40, t, "rgba(220,250,255,.4)", 1.7, 7);
}

function polylineChart(ctx, x, y) {
  ctx.strokeStyle = "#ff5d8f"; ctx.lineWidth = 2.6; ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 8, y - 10); ctx.lineTo(x + 15, y - 5);
  ctx.lineTo(x + 22, y - 17); ctx.lineTo(x + 28, y - 22);
  ctx.stroke();
  line(ctx, x, y + 2, x + 28, y + 2, "#9db8c9", 2);
}

function hexagonPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.82]);
  }
  return pts;
}

function coralBranch(ctx, x, y, s, color, t) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  const branch = (bx, by, len, ang, wid, depth) => {
    if (depth === 0 || len < 7) { disc(ctx, bx, by, wid * 0.75, "#fff0f0"); return; }
    const ex = bx + Math.cos(ang) * len;
    const ey = by + Math.sin(ang) * len;
    ctx.lineWidth = wid;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branch(ex, ey, len * 0.74, ang - 0.42, wid * 0.72, depth - 1);
    branch(ex, ey, len * 0.7, ang + 0.38, wid * 0.72, depth - 1);
  };
  branch(x, y, 44 * s, -Math.PI / 2 + Math.sin(t * 0.8 + x) * 0.03, 11 * s, 4);
}

function brainCoral(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(90,40,20,.45)"; ctx.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) {
    const ringR = r - 5 - i * 6;
    if (ringR <= 2) break;
    ctx.beginPath();
    ctx.arc(x, y, ringR, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
}

function seaFan(ctx, x, y, s, color, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 1.1 + x) * 0.05);
  ctx.strokeStyle = color; ctx.lineWidth = 2.2;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.21;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(Math.cos(a) * 30 * s, Math.sin(a) * 34 * s, Math.cos(a) * 46 * s, Math.sin(a) * 58 * s);
    ctx.stroke();
  }
  for (let r = 16; r <= 52; r += 12) {
    ctx.beginPath(); ctx.arc(0, 0, r * s, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  }
  ctx.restore();
}

function anemone(ctx, x, y, t) {
  ellipse(ctx, x, y + 8, 30, 13, "#c94f7c");
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (1.05 + i * 0.075);
    const sway = Math.sin(t * 2.4 + i * 1.3) * 5;
    ctx.strokeStyle = "#ff8fab"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 22, y + 4);
    ctx.quadraticCurveTo(x + Math.cos(a) * 30 + sway, y - 14, x + Math.cos(a) * 34 + sway * 1.6, y - 28);
    ctx.stroke();
    disc(ctx, x + Math.cos(a) * 34 + sway * 1.6, y - 28, 3.6, "#ffd6e8");
  }
}

function jellyfish(ctx, x, y, s, color, t) {
  const pulse = 1 + Math.sin(t * 2.6) * 0.09;
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 24 * s * pulse, 19 * s, 0, Math.PI, 0);
  ctx.quadraticCurveTo(x + 12 * s, y + 9 * s, x, y + 5 * s);
  ctx.quadraticCurveTo(x - 12 * s, y + 9 * s, x - 24 * s * pulse, y);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.5;
  ellipse(ctx, x - 7 * s, y - 9 * s, 8 * s, 5 * s, "#ffffff", -0.4);
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = color; ctx.lineWidth = 3.2 * s; ctx.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 9 * s, y + 6 * s);
    ctx.bezierCurveTo(
      x + i * 9 * s + Math.sin(t * 3 + i) * 7, y + 26 * s,
      x + i * 9 * s - Math.sin(t * 3 + i) * 7, y + 42 * s,
      x + i * 10 * s + Math.sin(t * 2.4 + i * 2) * 6, y + 58 * s);
    ctx.stroke();
  }
  ctx.restore();
}

function seahorse(ctx, x, y, flip) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(flip, 1);
  ctx.strokeStyle = "#ffb35c"; ctx.lineCap = "round";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.quadraticCurveTo(16, -6, 6, 16);
  ctx.quadraticCurveTo(-4, 34, -16, 30);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-16, 30);
  ctx.quadraticCurveTo(-26, 24, -20, 14);
  ctx.stroke();
  disc(ctx, 4, -36, 11, "#ffb35c");
  roundRect(ctx, 10, -40, 17, 7, 3.5, "#ff9e57");
  disc(ctx, 7, -39, 2.6, "#1c1830");
  for (let i = 0; i < 4; i++) {
    polygon(ctx, [[-4 + i * 2, -48 + i * 3], [2 + i * 2, -58 + i * 3], [6 + i * 2, -46 + i * 3]], "#ff8c42");
  }
  ellipse(ctx, -9, -8, 6, 13, "rgba(255,209,102,.85)", 0.5);
  for (let i = 0; i < 4; i++) line(ctx, -4, -18 + i * 11, 12, -14 + i * 11, "rgba(180,90,20,.55)", 2.6);
  ctx.restore();
}

function starfish(ctx, x, y, r, color, rot) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.48;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  disc(ctx, 0, 0, 3, "rgba(255,255,255,.75)");
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(ctx, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, 2.2, "rgba(255,255,255,.65)");
  }
  ctx.restore();
}

function shell(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y);
  ctx.quadraticCurveTo(x - 16 * s, y - 17 * s, x, y - 19 * s);
  ctx.quadraticCurveTo(x + 16 * s, y - 17 * s, x + 15 * s, y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(180,110,140,.6)"; ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + i * 6.4 * s, y - 16 * s); ctx.stroke();
  }
}

/* ================= 3 · Desert Oasis Caravan ================= */
export function paintOasis(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#2e1a5e"], [0.38, "#8a3a6e"], [0.62, "#e86a5e"], [0.8, "#ffb35c"], [1, "#ffd98a"]]);
  starField(ctx, W, H, 4404, 55, t, 0.3);
  // Low sun with rays (difference: sun wears sunglasses in the twin)
  const sunX = 452, sunY = 196;
  const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 130);
  halo.addColorStop(0, "rgba(255,220,150,.75)");
  halo.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(sunX, sunY, 130, 0, Math.PI * 2); ctx.fill();
  disc(ctx, sunX, sunY, 47, "#ffdf8a");
  disc(ctx, sunX, sunY, 41, "#ffeeb8");
  if (A.has("sun-shades")) {
    roundRect(ctx, sunX - 34, sunY - 13, 28, 17, 7, "#1c1830");
    roundRect(ctx, sunX + 6, sunY - 13, 28, 17, 7, "#1c1830");
    line(ctx, sunX - 6, sunY - 8, sunX + 6, sunY - 8, "#1c1830", 4);
    line(ctx, sunX - 30, sunY - 10, sunX - 18, sunY + 1, "rgba(255,255,255,.75)", 3.4);
    line(ctx, sunX + 10, sunY - 10, sunX + 22, sunY + 1, "rgba(255,255,255,.75)", 3.4);
    ctx.strokeStyle = "#b06a3b"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(sunX, sunY + 12, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  cloudPuff(ctx, 120, 84, 0.95, "rgba(255,190,180,.75)");
  cloudPuff(ctx, 300, 56, 0.7, "rgba(255,205,190,.65)");
  cloudPuff(ctx, 556, 96, 0.62, "rgba(255,190,180,.7)");
  // Birds crossing (difference: one bird missing)
  const birdAt = (bx, by, s) => {
    const flap = Math.sin(t * 6 + bx * 0.1) * 5 * s;
    ctx.strokeStyle = "#2e1a4e"; ctx.lineWidth = 3 * s; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 15 * s, by + flap);
    ctx.quadraticCurveTo(bx - 5 * s, by - 6 * s, bx, by);
    ctx.quadraticCurveTo(bx + 5 * s, by - 6 * s, bx + 15 * s, by + flap);
    ctx.stroke();
  };
  birdAt(150, 130, 1);
  birdAt(196, 108, 0.8);
  if (!A.has("bird")) birdAt(240, 140, 0.9);
  birdAt(104, 162, 0.7);
  // Dunes
  polygon(ctx, [[0, 330], [150, 282], [330, 326], [480, 288], [612, 322], [612, 492], [0, 492]], "#d98a52");
  ctx.fillStyle = "#eda763";
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.quadraticCurveTo(170, 338, 340, 378);
  ctx.quadraticCurveTo(500, 412, 612, 380);
  ctx.lineTo(612, 492); ctx.lineTo(0, 492);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(160,90,40,.5)"; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(30 + i * 30, 420 + i * 17);
    ctx.quadraticCurveTo(200, 398 + i * 17, 380, 424 + i * 15);
    ctx.stroke();
  }
  // Oasis pool with reflections
  ellipse(ctx, 306, 446, 150, 34, "#2ba8c9");
  ellipse(ctx, 306, 442, 142, 30, "#57c8e8");
  ellipse(ctx, 452, 438, 34, 8, "rgba(255,223,138,.8)");
  const rippleRnd = seededRandom(55);
  for (let i = 0; i < 12; i++) {
    const rx = 196 + rippleRnd() * 220;
    const ry = 428 + rippleRnd() * 30;
    ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(rx, ry, 12 + Math.sin(t * 2 + i * 2) * 3, 3.2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Palms (difference: date cluster colour on the left palm)
  palmTree(ctx, 168, 448, 1.28, -1, "#7a5230", "#2f9e63");
  palmTree(ctx, 448, 452, 1.12, 1, "#7a5230", "#35b06e");
  palmTree(ctx, 96, 430, 0.82, 1, "#7a5230", "#2f9e63");
  const dateCol = A.has("dates") ? "#b388ff" : "#ff8c42";
  for (let i = 0; i < 7; i++) {
    disc(ctx, 112 + (i % 3) * 8, 344 + Math.floor(i / 3) * 9, 4.6, dateCol);
  }
  for (let i = 0; i < 6; i++) {
    disc(ctx, 488 + (i % 3) * 8, 362 + Math.floor(i / 3) * 9, 4.4, "#ff8c42");
  }
  // Striped caravan tent (difference: stripe colour)
  const tx = 84, ty = 402;
  polygon(ctx, [[tx - 66, ty], [tx, ty - 88], [tx + 66, ty]], "#fff3e0");
  const stripe = A.has("tent") ? "#39d5c0" : "#c94f6d";
  for (let i = -2; i <= 2; i++) {
    polygon(ctx, [
      [tx + i * 24 - 9, ty],
      [tx + i * 7, ty - 88 + Math.abs(i) * 13],
      [tx + i * 24 + 9, ty],
    ], stripe);
  }
  polygon(ctx, [[tx - 66, ty], [tx, ty - 88], [tx + 66, ty]], "rgba(0,0,0,0)");
  ctx.strokeStyle = "rgba(120,70,40,.5)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tx - 66, ty); ctx.lineTo(tx, ty - 88); ctx.lineTo(tx + 66, ty); ctx.stroke();
  polygon(ctx, [[tx - 17, ty], [tx, ty - 44], [tx + 17, ty]], "#4a2a3a");
  polygon(ctx, [[tx - 17, ty], [tx, ty - 44], [tx - 2, ty]], "#6e3a52");
  flagOnPole(ctx, tx, ty - 86, 0.8, "#ffd166", t);
  line(ctx, tx - 66, ty, tx - 84, ty + 16, "#7a5230", 2.6);
  line(ctx, tx + 66, ty, tx + 84, ty + 16, "#7a5230", 2.6);
  // Camel resting by the pool (difference: blanket pattern)
  camel(ctx, 512, 404, A.has("camel-blanket"), t);
  // Second small tent right-back
  polygon(ctx, [[536, 366], [576, 318], [612, 366]], "#ffe8d6");
  polygon(ctx, [[560, 366], [576, 318], [592, 366]], "#e86a5e");
  polygon(ctx, [[566, 366], [576, 340], [586, 366]], "#4a2a3a");
  // Carpet + tea set foreground (difference: carpet diamond colour)
  ctx.save();
  ctx.translate(238, 462);
  polygon(ctx, [[-64, 12], [-44, -14], [64, -14], [84, 12]], "#a83a5e");
  polygon(ctx, [[-52, 9], [-38, -9], [56, -9], [70, 9]], "#c94f6d");
  const diamond = A.has("carpet") ? "#39d5c0" : "#ffd166";
  for (let i = -1; i <= 1; i++) {
    polygon(ctx, [[i * 34, -7], [i * 34 + 13, 0], [i * 34, 7], [i * 34 - 13, 0]], diamond);
  }
  ctx.restore();
  // Teapot + cups
  ellipse(ctx, 238, 440, 15, 11, "#c9973f");
  polygon(ctx, [[224, 438], [210, 430], [222, 448]], "#c9973f");
  ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(252, 440, 8, -1.1, 1.1); ctx.stroke();
  disc(ctx, 238, 428, 4.4, "#8a6420");
  for (let i = 0; i < 3; i++) {
    const steamPh = (t * 0.5 + i * 0.33) % 1;
    ellipse(ctx, 234 + Math.sin(steamPh * 9 + i) * 3, 422 - steamPh * 16, 3.4, 5,
      `rgba(255,255,255,${(0.65 * (1 - steamPh)).toFixed(3)})`);
  }
  roundRect(ctx, 196, 446, 13, 9, 3, "#39d5c0");
  roundRect(ctx, 268, 446, 13, 9, 3, "#ff5d8f");
  // Jars + lanterns (difference: big jar pattern)
  jar(ctx, 158, 452, 1, A.has("jar"));
  jar(ctx, 186, 458, 0.72, false);
  lanternGlow(ctx, 330, 428, 9, "rgba(255,190,90,.9)", t, 0.6);
  line(ctx, 330, 446, 330, 436, "#5d4030", 3.4);
  lanternGlow(ctx, 128, 420, 8, "rgba(255,190,90,.9)", t, 2.4);
  line(ctx, 128, 436, 128, 428, "#5d4030", 3.2);
  // Goat kid near the tent (difference: bell missing)
  const gx = 196, gy = 410 + Math.sin(t * 3) * 1.4;
  ellipse(ctx, gx, gy, 19, 13, "#fff3e0");
  disc(ctx, gx + 20, gy - 12, 10, "#fff3e0");
  ellipse(ctx, gx + 27, gy - 7, 6.5, 4.6, "#f2dcc0");
  disc(ctx, gx + 22, gy - 15, 2.2, "#1c1830");
  ctx.strokeStyle = "#c9a87a"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(gx + 15, gy - 20); ctx.quadraticCurveTo(gx + 10, gy - 30, gx + 17, gy - 31); ctx.stroke();
  ellipse(ctx, gx + 12, gy - 17, 7, 3.6, "#f2dcc0", -0.7);
  line(ctx, gx - 12, gy + 10, gx - 13, gy + 24, "#f2dcc0", 5.4);
  line(ctx, gx + 11, gy + 10, gx + 12, gy + 24, "#f2dcc0", 5.4);
  polygon(ctx, [[gx - 18, gy - 6], [gx - 28, gy - 16], [gx - 14, gy - 15]], "#fff3e0");
  if (!A.has("goat-bell")) {
    line(ctx, gx + 14, gy - 4, gx + 14, gy + 2, "#c94f6d", 4);
    disc(ctx, gx + 14, gy + 6, 4.6, "#ffd166");
  }
  // Grass tufts + flowers around the pool
  const tuft = seededRandom(99);
  for (let i = 0; i < 22; i++) {
    const gx2 = 150 + tuft() * 320;
    const gy2 = 424 + tuft() * 52;
    if (Math.abs(gx2 - 306) < 128 && gy2 > 428 && gy2 < 472) continue;
    ctx.strokeStyle = "#2f9e63"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(gx2, gy2);
      ctx.quadraticCurveTo(gx2 + b * 5, gy2 - 9, gx2 + b * 8 + Math.sin(t * 2 + i) * 2, gy2 - 15);
      ctx.stroke();
    }
    if (i % 5 === 0) disc(ctx, gx2, gy2 - 16, 3.4, ["#ff8fab", "#ffd166", "#ffffff"][i % 3]);
  }
  driftingMotes(ctx, W, H, 6060, 30, t, "rgba(255,220,170,.5)", 1.9, 6);
}

function camel(ctx, x, y, alteredBlanket, t) {
  const bob = Math.sin(t * 1.5) * 1.6;
  // folded legs
  ellipse(ctx, x - 26, y + 34, 24, 9, "#c98d54");
  ellipse(ctx, x + 30, y + 34, 24, 9, "#c98d54");
  // body + hump
  ellipse(ctx, x, y + 12 + bob, 52, 27, "#dda763");
  ellipse(ctx, x - 4, y - 12 + bob, 26, 20, "#dda763");
  // saddle blanket
  roundRect(ctx, x - 30, y - 26 + bob, 52, 34, 8, alteredBlanket ? "#39d5c0" : "#c94f6d");
  for (let i = 0; i < 4; i++) {
    polygon(ctx, [
      [x - 20 + i * 13, y - 12 + bob],
      [x - 13.5 + i * 13, y - 4 + bob],
      [x - 20 + i * 13, y + 4 + bob],
      [x - 26.5 + i * 13, y - 4 + bob],
    ], "#ffd166");
  }
  line(ctx, x - 30, y + 8 + bob, x + 22, y + 8 + bob, "#ffd166", 3.4);
  // neck + head
  ctx.strokeStyle = "#dda763"; ctx.lineWidth = 19; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 42, y + 2 + bob);
  ctx.quadraticCurveTo(x + 66, y - 22 + bob, x + 62, y - 48 + bob);
  ctx.stroke();
  ellipse(ctx, x + 70, y - 52 + bob, 17, 10.5, "#dda763", 0.25);
  ellipse(ctx, x + 84, y - 47 + bob, 8, 6, "#eec088", 0.25);
  disc(ctx, x + 66, y - 57 + bob, 2.8, "#1c1830");
  line(ctx, x + 60, y - 63 + bob, x + 68, y - 64 + bob, "#8a5a2b", 2.6);
  ellipse(ctx, x + 54, y - 60 + bob, 6, 3.6, "#c98d54", -0.6);
  // tassel bridle
  line(ctx, x + 62, y - 44 + bob, x + 60, y - 30 + bob, "#c94f6d", 3);
  disc(ctx, x + 60, y - 27 + bob, 4.4, "#ffd166");
  // tail
  ctx.strokeStyle = "#c98d54"; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 50, y + 4 + bob);
  ctx.quadraticCurveTo(x - 62, y + 22, x - 56 + Math.sin(t * 3.4) * 4, y + 38);
  ctx.stroke();
  disc(ctx, x - 56 + Math.sin(t * 3.4) * 4, y + 40, 5, "#8a5a2b");
}

function jar(ctx, x, y, s, altered) {
  ctx.fillStyle = "#b06a3b";
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y - 34 * s);
  ctx.quadraticCurveTo(x - 17 * s, y - 16 * s, x - 13 * s, y);
  ctx.lineTo(x + 13 * s, y);
  ctx.quadraticCurveTo(x + 17 * s, y - 16 * s, x + 9 * s, y - 34 * s);
  ctx.closePath(); ctx.fill();
  roundRect(ctx, x - 10 * s, y - 40 * s, 20 * s, 8 * s, 3 * s, "#8a4f2a");
  ctx.strokeStyle = altered ? "#39d5c0" : "#ffd166";
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  for (let i = 0; i <= 6; i++) {
    const px = x - 13 * s + i * 4.4 * s;
    const py = y - 18 * s + (i % 2 === 0 ? -4 * s : 4 * s);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  line(ctx, x - 14 * s, y - 8 * s, x + 14 * s, y - 8 * s, altered ? "#39d5c0" : "#ffd166", 2.6 * s);
}

/* ================= 5 · Wayang Carnival Theatre ================= */
export function paintWayang(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#1d1038"], [0.6, "#33184f"], [1, "#4a1f45"]]);
  starField(ctx, W, H, 5505, 70, t, 0.34);
  disc(ctx, 540, 62, 24, "#fff3cf");
  disc(ctx, 552, 54, 21, "#241040");
  // Stage backdrop: painted mountain + temple silhouette (kelir screen)
  roundRect(ctx, 92, 84, 428, 330, 10, "#f7e3bc");
  const screenGrad = ctx.createLinearGradient(0, 84, 0, 414);
  screenGrad.addColorStop(0, "#ffeecf");
  screenGrad.addColorStop(0.7, "#f7d9a0");
  screenGrad.addColorStop(1, "#eebd7e");
  ctx.fillStyle = screenGrad;
  ctx.beginPath(); ctx.roundRect(92, 84, 428, 330, 10); ctx.fill();
  // gunungan mountain of life on the screen
  polygon(ctx, [[306, 118], [392, 414], [220, 414]], "#7a9e57");
  polygon(ctx, [[306, 118], [392, 414], [306, 414]], "#688a48");
  const leafRnd = seededRandom(1212);
  for (let i = 0; i < 46; i++) {
    const u = leafRnd();
    const ly = 150 + u * 248;
    const half = 8 + u * 72;
    const lx = 306 + (leafRnd() - 0.5) * 2 * half;
    ellipse(ctx, lx, ly, 9 + leafRnd() * 8, 5.4, ["#4a7a3f", "#5d9248", "#87b364"][i % 3], leafRnd() * 3);
  }
  // animals tucked in the mountain
  disc(ctx, 282, 250, 9, "#e8a94e");
  polygon(ctx, [[274, 244], [268, 232], [280, 240]], "#e8a94e");
  polygon(ctx, [[290, 244], [296, 232], [284, 240]], "#e8a94e");
  disc(ctx, 279, 249, 1.8, "#1c1830");
  disc(ctx, 285, 249, 1.8, "#1c1830");
  roundBird(ctx, 340, 300, 0.72, A.has("screen-bird") ? "#ff8c42" : "#4f8cff", A.has("screen-bird") ? "#e86a2e" : "#2b6fd6", "#ffb35c", t, 0.7, -1);
  roundBird(ctx, 262, 348, 0.62, "#ff5d8f", "#c94f6d", "#ffd166", t, 2.9, 1);
  // temple gates on the screen corners
  templeGate(ctx, 138, 414, 0.9);
  templeGate(ctx, 474, 414, 0.9);
  // screen frame + hanging garlands (difference: one garland flower missing)
  ctx.strokeStyle = "#8a6420"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.roundRect(92, 84, 428, 330, 10); ctx.stroke();
  const garland = (x0, x1, sag, missingAt) => {
    ctx.strokeStyle = "#2f9e63"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, 92);
    ctx.quadraticCurveTo((x0 + x1) / 2, 92 + sag * 2, x1, 92);
    ctx.stroke();
    for (let i = 0; i <= 8; i++) {
      if (missingAt === i) continue;
      const u = i / 8;
      const gx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
      const gy = (1 - u) * (1 - u) * 92 + 2 * (1 - u) * u * (92 + sag * 2) + u * u * 92;
      flower(ctx, gx, gy + 4, 7.5, ["#ff8fab", "#ffd166", "#ff8c42", "#ffffff"][i % 4]);
    }
  };
  garland(100, 300, 30, A.has("garland") ? 4 : -1);
  garland(312, 512, 30, -1);
  // Shadow puppets in front of the screen (difference: hero's headdress jewel)
  wayangPuppet(ctx, 196, 300, 1.06, "#3a2418", "#c9973f", A.has("hero-jewel") ? "#39d5c0" : "#ff5d8f", t, 1);
  wayangPuppet(ctx, 424, 306, 0.98, "#2e1c30", "#e0aa4e", "#ffd166", t + 2.2, -1);
  // Stage floor + banana-log puppet stand
  polygon(ctx, [[0, 492], [0, 428], [612, 428], [612, 492]], "#3a1c38");
  for (let i = 0; i < 8; i++) line(ctx, i * 88, 428, i * 88 - 30, 492, "rgba(0,0,0,.4)", 4);
  roundRect(ctx, 120, 414, 372, 17, 8, "#5d8a48");
  for (let i = 0; i < 9; i++) line(ctx, 140 + i * 44, 416, 140 + i * 44, 429, "rgba(30,60,25,.6)", 3.4);
  // Gamelan row: gongs + metallophones (difference: big gong boss colour)
  gong(ctx, 66, 356, 40, A.has("gong") ? "#39d5c0" : "#c9973f");
  gong(ctx, 546, 356, 40, "#c9973f");
  metallophone(ctx, 150, 458, 1);
  metallophone(ctx, 462, 458, 1);
  // Drum centre (difference: drum pattern)
  ellipse(ctx, 306, 462, 44, 15, "#8a4f2a");
  roundRect(ctx, 262, 446, 88, 26, 10, "#a85f33");
  ellipse(ctx, 306, 446, 44, 14, "#f7e3bc");
  ellipse(ctx, 306, 446, 30, 9, "#eed3a4");
  const drumCol = A.has("drum") ? "#39d5c0" : "#c94f6d";
  for (let i = 0; i < 5; i++) {
    polygon(ctx, [
      [278 + i * 14, 452], [285 + i * 14, 460], [278 + i * 14, 468], [271 + i * 14, 460],
    ], drumCol);
  }
  // Curtains with tassels (difference: left curtain tie colour)
  curtain(ctx, 0, 1, A.has("curtain") ? "#39d5c0" : "#ffd166", t);
  curtain(ctx, W, -1, "#ffd166", t + 1.4);
  // Hanging lanterns (difference: middle lantern colour)
  const lanternXs = [150, 306, 462];
  lanternXs.forEach((lx, i) => {
    line(ctx, lx, 0, lx, 44, "#c9973f", 2.8);
    const col = A.has("lantern") && i === 1 ? "#39d5c0" : "#ff8c42";
    lanternGlow(ctx, lx, 60, 13, "rgba(255,170,80,.9)", t, i * 1.9);
    ellipse(ctx, lx, 60, 15, 17, col);
    for (let r = -1; r <= 1; r++) {
      ctx.strokeStyle = "rgba(120,50,20,.55)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(lx, 60, Math.abs(r) * 8 + 4, 17, 0, 0, Math.PI * 2); ctx.stroke();
    }
    line(ctx, lx, 77, lx, 92, "#c94f6d", 3);
    disc(ctx, lx, 95, 3.6, "#ffd166");
  });
  // Peacock-feather fan + masks on the floor (difference: mask expression)
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.34;
    const fx = 96 + Math.cos(a) * 52;
    const fy = 462 + Math.sin(a) * 52;
    line(ctx, 96, 462, fx, fy, "#1e7a5c", 3.4);
    ellipse(ctx, fx, fy, 10, 15, "#1e9e74", a + Math.PI / 2);
    ellipse(ctx, fx, fy, 5.6, 8.4, "#2b6fd6", a + Math.PI / 2);
    ellipse(ctx, fx, fy, 2.8, 4.6, A.has("feather-fan") ? "#ff5d8f" : "#ffd166", a + Math.PI / 2);
  }
  mask(ctx, 516, 462, A.has("mask"));
  // Confetti petals drifting
  const petalRnd = seededRandom(818);
  const petalCols = ["#ff8fab", "#ffd166", "#ffffff", "#ff8c42"];
  for (let i = 0; i < 22; i++) {
    const px = (petalRnd() * W + Math.sin(t * 0.9 + i * 2.1) * 16 + W) % W;
    const py = (petalRnd() * H + t * (13 + petalRnd() * 12)) % H;
    ellipse(ctx, px, py, 5.4, 3, petalCols[i % 4], t * 1.6 + i);
  }
  driftingMotes(ctx, W, H, 7171, 26, t, "rgba(255,220,170,.4)", 1.8, 6);
}

function flower(ctx, x, y, r, color) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    disc(ctx, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.55, color);
  }
  disc(ctx, x, y, r * 0.42, "#ffd166");
}

function templeGate(ctx, x, baseY, s) {
  ctx.fillStyle = "#8a5a40";
  for (const side of [-1, 1]) {
    const gx = x + side * 20 * s;
    polygon(ctx, [
      [gx - 13 * s, baseY], [gx + 13 * s, baseY],
      [gx + 9 * s, baseY - 58 * s], [gx + side * 16 * s, baseY - 84 * s],
      [gx - 6 * s, baseY - 84 * s], [gx - 10 * s, baseY - 58 * s],
    ], "#8a5a40");
    for (let i = 0; i < 3; i++) {
      line(ctx, gx - 11 * s, baseY - 18 * s - i * 18 * s, gx + 11 * s, baseY - 18 * s - i * 18 * s, "rgba(60,32,18,.55)", 3 * s);
    }
  }
}

function wayangPuppet(ctx, x, y, s, body, trim, jewel, t, flip) {
  const sway = Math.sin(t * 1.7 + x * 0.05) * 0.045;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway * flip);
  ctx.scale(flip * s, s);
  // support rod
  line(ctx, 0, 118, 0, 30, "#5d4030", 4);
  // long skirt (kain) with batik dots
  polygon(ctx, [[-17, 22], [17, 22], [24, 112], [-24, 112]], body);
  const batik = seededRandom(40 + Math.round(x));
  for (let i = 0; i < 16; i++) {
    disc(ctx, (batik() - 0.5) * 36, 34 + batik() * 70, 2.6, trim);
  }
  polygon(ctx, [[-17, 22], [17, 22], [19, 38], [-19, 38]], trim);
  // torso
  polygon(ctx, [[-14, 24], [14, 24], [10, -26], [-10, -26]], body);
  line(ctx, -10, -8, 10, -8, trim, 3.4);
  disc(ctx, 0, -17, 4.6, jewel);
  // articulated arms on rods
  const armSwing = Math.sin(t * 2.3 + x) * 0.16;
  ctx.save();
  ctx.translate(9, -20); ctx.rotate(-0.9 + armSwing);
  line(ctx, 0, 0, 0, 52, body, 7.5);
  disc(ctx, 0, 54, 5, body);
  line(ctx, 0, 54, -6, 118, "#5d4030", 2.6);
  ctx.restore();
  ctx.save();
  ctx.translate(-9, -20); ctx.rotate(0.55 - armSwing);
  line(ctx, 0, 0, 0, 50, body, 7.5);
  disc(ctx, 0, 52, 5, body);
  line(ctx, 0, 52, 8, 118, "#5d4030", 2.6);
  ctx.restore();
  // head in profile with tall headdress
  ellipse(ctx, 3, -44, 13, 16, body);
  polygon(ctx, [[14, -48], [24, -42], [14, -38]], body); // nose
  disc(ctx, 8, -48, 2.4, "#ffe9b0");
  ctx.strokeStyle = trim; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(10, -36, 4.6, 0.2, 2.4); ctx.stroke();
  // headdress tiers
  polygon(ctx, [[-12, -56], [14, -56], [8, -74], [-8, -74]], trim);
  polygon(ctx, [[-8, -74], [8, -74], [4, -90], [-5, -90]], body);
  polygon(ctx, [[-5, -90], [4, -90], [0, -106]], trim);
  disc(ctx, 0, -80, 5.4, jewel);
  ring(ctx, 0, -80, 8, trim, 2.4);
  for (let i = 0; i < 4; i++) disc(ctx, -9 + i * 6.4, -62, 2.4, jewel);
  // ear ornament + hair sweep
  disc(ctx, -4, -40, 3.6, trim);
  polygon(ctx, [[-12, -56], [-20, -20], [-8, -24]], body);
  ctx.restore();
}

function gong(ctx, x, y, r, boss) {
  // wooden frame
  line(ctx, x - r - 6, y + r + 34, x - r - 6, y - r - 16, "#6e3a2a", 7);
  line(ctx, x + r + 6, y + r + 34, x + r + 6, y - r - 16, "#6e3a2a", 7);
  line(ctx, x - r - 12, y - r - 16, x + r + 12, y - r - 16, "#8a4f2a", 8);
  disc(ctx, x - r - 6, y - r - 24, 6, "#c9973f");
  disc(ctx, x + r + 6, y - r - 24, 6, "#c9973f");
  line(ctx, x - r * 0.5, y - r - 12, x - r * 0.5, y - r * 0.72, "#c94f6d", 3);
  line(ctx, x + r * 0.5, y - r - 12, x + r * 0.5, y - r * 0.72, "#c94f6d", 3);
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 4, x, y, r);
  grad.addColorStop(0, "#ffe1a0");
  grad.addColorStop(0.7, "#d9a94e");
  grad.addColorStop(1, "#a87c2e");
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ring(ctx, x, y, r * 0.78, "rgba(120,80,20,.6)", 3);
  ring(ctx, x, y, r * 0.52, "rgba(120,80,20,.5)", 2.6);
  disc(ctx, x, y, r * 0.3, boss);
  disc(ctx, x - r * 0.09, y - r * 0.1, r * 0.1, "rgba(255,255,255,.75)");
}

function metallophone(ctx, x, y, s) {
  polygon(ctx, [[x - 52 * s, y + 14 * s], [x - 40 * s, y - 12 * s], [x + 40 * s, y - 12 * s], [x + 52 * s, y + 14 * s]], "#8a4f2a");
  for (let i = 0; i < 7; i++) {
    const kx = x - 39 * s + i * 13 * s;
    roundRect(ctx, kx, y - 16 * s, 10.5 * s, 20 * s, 3 * s, i % 2 ? "#e0aa4e" : "#c9973f");
    disc(ctx, kx + 5.2 * s, y - 6 * s, 1.9 * s, "#6e4a12");
  }
  line(ctx, x + 30 * s, y - 34 * s, x + 8 * s, y - 12 * s, "#5d4030", 3.4 * s);
  disc(ctx, x + 32 * s, y - 36 * s, 5.4 * s, "#c94f6d");
}

function curtain(ctx, edgeX, dir, tieColor, t) {
  const sway = Math.sin(t * 1.3 + edgeX) * 3;
  ctx.fillStyle = "#8a2447";
  ctx.beginPath();
  ctx.moveTo(edgeX, 0);
  ctx.lineTo(edgeX + dir * 74, 0);
  ctx.quadraticCurveTo(edgeX + dir * (58 + sway), 190, edgeX + dir * 40, 300);
  ctx.quadraticCurveTo(edgeX + dir * 66, 392, edgeX + dir * 82, 492);
  ctx.lineTo(edgeX, 492);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(60,10,30,.55)"; ctx.lineWidth = 5;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(edgeX + dir * i * 18, 0);
    ctx.quadraticCurveTo(edgeX + dir * (i * 14 + sway), 200, edgeX + dir * (18 + i * 13), 492);
    ctx.stroke();
  }
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(edgeX + dir * 74, 0);
  ctx.quadraticCurveTo(edgeX + dir * (58 + sway), 190, edgeX + dir * 40, 300);
  ctx.quadraticCurveTo(edgeX + dir * 66, 392, edgeX + dir * 82, 492);
  ctx.stroke();
  // tie-back
  ellipse(ctx, edgeX + dir * 42, 302, 15, 9, tieColor, dir * 0.5);
  disc(ctx, edgeX + dir * 42, 302, 5, "#fff3cf");
  line(ctx, edgeX + dir * 42, 310, edgeX + dir * 36, 338, tieColor, 4);
  disc(ctx, edgeX + dir * 35, 342, 4.6, tieColor);
}

function mask(ctx, x, y, altered) {
  ellipse(ctx, x, y, 21, 26, altered ? "#ff5d8f" : "#f7e3bc");
  ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y, 21, 26, 0, 0, Math.PI * 2); ctx.stroke();
  if (altered) {
    line(ctx, x - 12, y - 8, x - 3, y - 4, "#1c1830", 3);
    line(ctx, x + 12, y - 8, x + 3, y - 4, "#1c1830", 3);
    disc(ctx, x - 7, y - 1, 2.6, "#1c1830");
    disc(ctx, x + 7, y - 1, 2.6, "#1c1830");
    ctx.strokeStyle = "#7a1030"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(x, y + 16, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  } else {
    ctx.strokeStyle = "#1c1830"; ctx.lineWidth = 2.8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(x - 7.5, y - 5, 4.6, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 7.5, y - 5, 4.6, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.strokeStyle = "#b06a3b";
    ctx.beginPath(); ctx.arc(x, y + 7, 8.5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    disc(ctx, x - 12, y + 5, 4, "rgba(255,141,171,.8)");
    disc(ctx, x + 12, y + 5, 4, "rgba(255,141,171,.8)");
  }
  for (let i = -2; i <= 2; i++) {
    polygon(ctx, [[x + i * 8 - 4, y - 24], [x + i * 8, y - 38 - (2 - Math.abs(i)) * 4], [x + i * 8 + 4, y - 24]], "#c9973f");
  }
}
