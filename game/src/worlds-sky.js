// worlds-sky.js — three painted worlds above the clouds.
// Each painter receives the set of altered difference ids for the TWIN
// panel (empty for the ORIGINAL) and the shared clock t, so animation is
// identical on both panels and only planted differences diverge.

import {
  seededRandom, verticalGradient, disc, ring, ellipse, polygon, roundRect,
  line, sparkle, starField, driftingMotes, pineTree, cloudPuff, flagOnPole,
  lanternGlow, roundBird,
} from "./paint-kit.js";

/* ================= 1 · Alpine Observatory ================= */
export function paintObservatory(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#120e3d"], [0.45, "#1d2a6b"], [0.78, "#2c5f7c"], [1, "#7fb2c9"]]);
  // Aurora ribbons
  for (let band = 0; band < 3; band++) {
    ctx.save();
    ctx.globalAlpha = 0.16 + band * 0.05;
    ctx.fillStyle = ["#39d5c0", "#7c6cff", "#3fd68f"][band];
    ctx.beginPath();
    ctx.moveTo(0, 60 + band * 34);
    for (let x = 0; x <= W; x += 24) {
      ctx.lineTo(x, 60 + band * 34 + Math.sin(x * 0.011 + t * 0.7 + band * 1.6) * 22);
    }
    for (let x = W; x >= 0; x -= 24) {
      ctx.lineTo(x, 118 + band * 34 + Math.sin(x * 0.011 + t * 0.7 + band * 1.6) * 22);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  starField(ctx, W, H, 1101, 130, t, 0.55);
  // Comet (difference: absent in the twin)
  if (!A.has("comet")) {
    const cx = 150 + Math.sin(t * 0.23) * 8, cy = 74;
    const grad = ctx.createLinearGradient(cx, cy, cx - 120, cy - 42);
    grad.addColorStop(0, "rgba(190,240,255,.95)");
    grad.addColorStop(1, "rgba(190,240,255,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 120, cy - 42); ctx.stroke();
    disc(ctx, cx, cy, 6, "#eaf9ff");
    sparkle(ctx, cx, cy, 13, "#cfeeff", 0.9);
  }
  // Moon (difference: crescent becomes a full golden moon)
  const mx = 512, my = 76;
  const halo = ctx.createRadialGradient(mx, my, 8, mx, my, 74);
  halo.addColorStop(0, "rgba(255,240,190,.5)");
  halo.addColorStop(1, "rgba(255,240,190,0)");
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(mx, my, 74, 0, Math.PI * 2); ctx.fill();
  if (A.has("moon")) {
    disc(ctx, mx, my, 31, "#ffd166");
    disc(ctx, mx - 11, my - 7, 6, "#e8a94e");
    disc(ctx, mx + 9, my + 11, 4.5, "#e8a94e");
    disc(ctx, mx + 14, my - 13, 3.6, "#f0bc66");
  } else {
    disc(ctx, mx, my, 31, "#fff3cf");
    disc(ctx, mx + 15, my - 8, 27, "#1a2560");
  }
  // Far peaks
  polygon(ctx, [[0, 300], [90, 196], [168, 282], [252, 176], [338, 292], [430, 208], [520, 296], [612, 224], [612, 492], [0, 492]], "#33477e");
  const snowCaps = [[90, 196], [252, 176], [430, 208], [612, 224]];
  for (const [px, py] of snowCaps) {
    polygon(ctx, [[px - 30, py + 36], [px, py], [px + 30, py + 36], [px + 12, py + 26], [px, py + 38], [px - 13, py + 25]], "#eef6ff");
  }
  polygon(ctx, [[0, 360], [130, 292], [300, 356], [470, 300], [612, 352], [612, 492], [0, 492]], "#47679b");
  // Snow field
  const snow = ctx.createLinearGradient(0, 372, 0, H);
  snow.addColorStop(0, "#eaf4ff");
  snow.addColorStop(1, "#b9d4ee");
  ctx.fillStyle = snow;
  ctx.beginPath();
  ctx.moveTo(0, 404);
  ctx.quadraticCurveTo(180, 372, 340, 398);
  ctx.quadraticCurveTo(500, 420, 612, 398);
  ctx.lineTo(612, 492); ctx.lineTo(0, 492);
  ctx.closePath(); ctx.fill();
  const rnd = seededRandom(77);
  for (let i = 0; i < 46; i++) {
    sparkle(ctx, rnd() * W, 402 + rnd() * 82, 3.4, "#ffffff", 0.35 + rnd() * 0.5);
  }
  // Observatory on its hill
  ellipse(ctx, 238, 408, 148, 30, "#d7e9fa");
  roundRect(ctx, 176, 318, 126, 84, 8, "#8d99c4");
  roundRect(ctx, 176, 318, 126, 84, 8, "rgba(255,255,255,.0)");
  for (let i = 0; i < 5; i++) line(ctx, 184 + i * 26, 322, 184 + i * 26, 398, "rgba(40,48,96,.35)", 3);
  // Dome with slit (difference: slit glow turns teal)
  ctx.fillStyle = "#c7d2ee";
  ctx.beginPath(); ctx.arc(239, 320, 66, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = A.has("dome-slit") ? "#19c2a6" : "#ffb35c";
  ctx.beginPath();
  ctx.moveTo(252, 320); ctx.lineTo(292, 268); ctx.lineTo(272, 256); ctx.lineTo(232, 320);
  ctx.closePath(); ctx.fill();
  // Telescope poking through the slit
  ctx.save();
  ctx.translate(268, 276); ctx.rotate(-0.62);
  roundRect(ctx, -8, -58, 17, 66, 7, "#3c4a7d");
  roundRect(ctx, -11, -66, 23, 14, 5, "#ffd166");
  ctx.restore();
  disc(ctx, 239, 252, 5, "#ffd166");
  flagOnPole(ctx, 239, 254, 0.82, A.has("flag") ? "#19c2a6" : "#ff5d8f", t);
  // Observatory door + round window
  roundRect(ctx, 224, 356, 30, 46, 13, "#4a3a63");
  disc(ctx, 239, 374, 4, "#ffd166");
  disc(ctx, 282, 346, 11, "#ffe9b0");
  ring(ctx, 282, 346, 11, "#4a3a63", 3.4);
  line(ctx, 271, 346, 293, 346, "#4a3a63", 2.6);
  line(ctx, 282, 335, 282, 357, "#4a3a63", 2.6);
  disc(ctx, 196, 346, 11, A.has("obs-window") ? "#26305e" : "#ffe9b0");
  ring(ctx, 196, 346, 11, "#4a3a63", 3.4);
  // Astronomer's cabin
  roundRect(ctx, 430, 348, 112, 62, 6, "#7a4a35");
  for (let i = 0; i < 4; i++) line(ctx, 434, 362 + i * 13, 538, 362 + i * 13, "rgba(46,26,16,.5)", 3);
  polygon(ctx, [[418, 352], [486, 308], [554, 352]], "#5d3826");
  polygon(ctx, [[418, 352], [486, 308], [554, 352], [538, 352], [486, 320], [434, 352]], "#eef6ff");
  roundRect(ctx, 512, 312, 15, 30, 3, "#8d99c4");
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.32 + i * 0.25) % 1;
    ellipse(ctx, 520 + Math.sin(ph * 7 + i) * 7 + ph * 16, 306 - ph * 44, 6 + ph * 9, 5 + ph * 7,
      `rgba(240,246,255,${(0.75 * (1 - ph)).toFixed(3)})`);
  }
  roundRect(ctx, 446, 368, 26, 26, 4, "#ffe9b0");
  line(ctx, 459, 368, 459, 394, "#5d3826", 3);
  line(ctx, 446, 381, 472, 381, "#5d3826", 3);
  roundRect(ctx, 492, 366, 24, 44, 10, "#4a3a63");
  disc(ctx, 510, 390, 3.4, "#ffd166");
  // String of bulbs cabin -> observatory (difference: one bulb colour flips)
  ctx.strokeStyle = "rgba(20,18,48,.65)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(302, 336); ctx.quadraticCurveTo(368, 372, 432, 344); ctx.stroke();
  const bulbCols = ["#ff5d8f", "#ffd166", "#39d5c0", "#7c6cff", "#ff8c42", "#39d5c0", "#ffd166"];
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5) / 7;
    const bx = (1 - u) * (1 - u) * 302 + 2 * (1 - u) * u * 368 + u * u * 432;
    const by = (1 - u) * (1 - u) * 336 + 2 * (1 - u) * u * 372 + u * u * 344;
    const col = A.has("bulb") && i === 3 ? "#ffffff" : bulbCols[i];
    lanternGlow(ctx, bx, by + 7, 5.5, "rgba(255,190,90,.85)", t, i * 1.3);
    disc(ctx, bx, by + 7, 4.6, col);
  }
  // Pines
  pineTree(ctx, 66, 436, 1.25, "#5b4632", ["#1e5c4a", "#26755c", "#2f8a68"]);
  pineTree(ctx, 118, 448, 0.95, "#5b4632", ["#1e5c4a", "#26755c", "#2f8a68"]);
  pineTree(ctx, 352, 440, 1.05, "#5b4632", ["#1e5c4a", "#26755c", "#2f8a68"]);
  pineTree(ctx, 578, 442, 1.15, "#5b4632", ["#1e5c4a", "#26755c", "#2f8a68"]);
  ellipse(ctx, 66, 386, 30, 9, "rgba(238,246,255,.85)");
  ellipse(ctx, 578, 392, 27, 8, "rgba(238,246,255,.85)");
  // Owl on the left pine (difference: gone in the twin)
  if (!A.has("owl")) {
    const ox = 92, oy = 366 + Math.sin(t * 2.1) * 1.6;
    ellipse(ctx, ox, oy, 13, 16, "#8a6a4a");
    ellipse(ctx, ox, oy + 5, 8.5, 10, "#e8d3ae");
    disc(ctx, ox - 5.5, oy - 8, 5.6, "#fff6e0");
    disc(ctx, ox + 5.5, oy - 8, 5.6, "#fff6e0");
    disc(ctx, ox - 5.5, oy - 8, 2.7, "#1c1830");
    disc(ctx, ox + 5.5, oy - 8, 2.7, "#1c1830");
    polygon(ctx, [[ox - 3, oy - 3], [ox + 3, oy - 3], [ox, oy + 1.5]], "#ff8c42");
    polygon(ctx, [[ox - 11, oy - 15], [ox - 5, oy - 21], [ox - 3, oy - 13]], "#8a6a4a");
    polygon(ctx, [[ox + 11, oy - 15], [ox + 5, oy - 21], [ox + 3, oy - 13]], "#8a6a4a");
  }
  // Snowman (difference: scarf colour)
  const sx = 158, sy = 452;
  disc(ctx, sx, sy, 21, "#ffffff");
  disc(ctx, sx, sy - 30, 15, "#ffffff");
  disc(ctx, sx, sy - 52, 11, "#ffffff");
  disc(ctx, sx - 4, sy - 55, 1.9, "#1c1830");
  disc(ctx, sx + 4, sy - 55, 1.9, "#1c1830");
  polygon(ctx, [[sx, sy - 51], [sx + 15, sy - 48], [sx, sy - 46]], "#ff8c42");
  roundRect(ctx, sx - 12, sy - 43, 24, 7, 3.5, A.has("scarf") ? "#39d5c0" : "#ff5d8f");
  roundRect(ctx, sx + 5, sy - 38, 7, 17, 3, A.has("scarf") ? "#2aa892" : "#e0447c");
  line(ctx, sx - 14, sy - 32, sx - 34, sy - 46, "#7a5230", 3.6);
  line(ctx, sx + 14, sy - 32, sx + 33, sy - 22, "#7a5230", 3.6);
  disc(ctx, sx, sy - 30, 2.4, "#33477e");
  disc(ctx, sx, sy - 20, 2.4, "#33477e");
  // Path lanterns (difference: middle lantern missing)
  const lanternXs = [196, 268, 340, 412];
  lanternXs.forEach((lx, i) => {
    if (A.has("path-lantern") && i === 1) return;
    line(ctx, lx, 472, lx, 446, "#4a3a63", 3.4);
    lanternGlow(ctx, lx, 440, 8, "rgba(255,190,90,.9)", t, i * 2.1);
  });
  // Sled + gifts by the cabin
  roundRect(ctx, 468, 452, 52, 8, 4, "#c94f6d");
  line(ctx, 466, 466, 524, 466, "#8d99c4", 3.6);
  line(ctx, 476, 460, 476, 466, "#8d99c4", 3);
  line(ctx, 510, 460, 510, 466, "#8d99c4", 3);
  roundRect(ctx, 478, 432, 20, 20, 3, "#39d5c0");
  line(ctx, 488, 432, 488, 452, "#ffd166", 3.4);
  roundRect(ctx, 500, 438, 15, 14, 3, "#ff5d8f");
  line(ctx, 507, 438, 507, 452, "#ffffff", 2.8);
  driftingMotes(ctx, W, H, 4242, 70, t, "rgba(255,255,255,.75)", 2.1, 13);
}

/* ================= 4 · Orbital Greenhouse ================= */
export function paintGreenhouse(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#070722"], [0.55, "#141a4d"], [1, "#233a6e"]]);
  starField(ctx, W, H, 2202, 150, t, 0.8);
  // Ringed planet (difference: ring gone)
  const px = 96, py = 92;
  const pgrad = ctx.createRadialGradient(px - 14, py - 14, 6, px, py, 46);
  pgrad.addColorStop(0, "#ffc4d6");
  pgrad.addColorStop(0.6, "#ff8fab");
  pgrad.addColorStop(1, "#c94f7c");
  ctx.fillStyle = pgrad;
  ctx.beginPath(); ctx.arc(px, py, 38, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(px, py, 38, 0, Math.PI * 2); ctx.clip();
  ellipse(ctx, px, py - 12, 40, 8, "rgba(255,255,255,.35)");
  ellipse(ctx, px, py + 13, 40, 7, "rgba(160,40,90,.35)");
  ctx.restore();
  if (!A.has("planet-ring")) {
    ctx.save();
    ctx.translate(px, py); ctx.rotate(-0.32);
    ctx.strokeStyle = "rgba(255,209,102,.9)"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(0, 0, 66, 17, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,240,200,.75)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, 78, 21, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    disc(ctx, px, py, 38, "rgba(0,0,0,0)");
  }
  disc(ctx, 520, 66, 15, "#dfe9ff");
  disc(ctx, 515, 61, 4, "#b9c8e8");
  disc(ctx, 527, 72, 3, "#b9c8e8");
  // Earth glow at the bottom
  const earth = ctx.createRadialGradient(306, 780, 120, 306, 780, 470);
  earth.addColorStop(0, "#57b7ff");
  earth.addColorStop(0.75, "#2b6fd6");
  earth.addColorStop(1, "rgba(43,111,214,0)");
  ctx.fillStyle = earth;
  ctx.beginPath(); ctx.arc(306, 780, 470, 0, Math.PI * 2); ctx.fill();
  ellipse(ctx, 150, 470, 90, 20, "rgba(255,255,255,.5)");
  ellipse(ctx, 430, 478, 110, 22, "rgba(255,255,255,.45)");
  ellipse(ctx, 300, 486, 130, 18, "rgba(120,220,170,.55)");
  // Station truss + solar wings (difference: one panel turns amber)
  line(ctx, 40, 252, 572, 252, "#8d99c4", 7);
  line(ctx, 40, 266, 572, 266, "#5d6b9e", 5);
  for (let i = 0; i < 12; i++) line(ctx, 52 + i * 46, 252, 76 + i * 46, 266, "#7787b8", 3);
  const wing = (x0, flip) => {
    for (let i = 0; i < 3; i++) {
      const x = x0 + flip * i * 52;
      const amber = A.has("solar") && flip < 0 && i === 1;
      roundRect(ctx, Math.min(x, x + flip * 46), 206, 46, 88, 5, amber ? "#ffb35c" : "#3a6fd8");
      for (let g = 1; g < 4; g++) {
        line(ctx, Math.min(x, x + flip * 46) + g * 11.5, 208, Math.min(x, x + flip * 46) + g * 11.5, 292, "rgba(160,200,255,.55)", 2);
      }
      line(ctx, Math.min(x, x + flip * 46) + 2, 250, Math.min(x, x + flip * 46) + 44, 250, "rgba(160,200,255,.55)", 2);
    }
  };
  wing(196, -1);
  wing(416, 1);
  // Habitat module under the dome
  roundRect(ctx, 196, 318, 220, 96, 26, "#dfe6f7");
  roundRect(ctx, 196, 318, 220, 30, 15, "#b9c8e8");
  for (let i = 0; i < 4; i++) {
    disc(ctx, 232 + i * 50, 380, 14, "#ffe9b0");
    ring(ctx, 232 + i * 50, 380, 14, "#5d6b9e", 4);
  }
  roundRect(ctx, 282, 428, 48, 40, 8, "#8d99c4");
  disc(ctx, 306, 448, 9, "#39d5c0");
  ring(ctx, 306, 448, 9, "#33477e", 3);
  // Glass dome
  const domeGrad = ctx.createLinearGradient(0, 120, 0, 330);
  domeGrad.addColorStop(0, "rgba(170,230,255,.34)");
  domeGrad.addColorStop(1, "rgba(120,200,255,.10)");
  ctx.fillStyle = domeGrad;
  ctx.beginPath(); ctx.arc(306, 330, 148, Math.PI, 0); ctx.closePath(); ctx.fill();
  // Inside: soil beds, tree, crops
  ellipse(ctx, 306, 332, 146, 20, "#5d4030");
  ellipse(ctx, 306, 326, 146, 19, "#7a5238");
  // Central tree with fruit (difference: fruit colour)
  ctx.strokeStyle = "#6b4630"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(306, 328); ctx.quadraticCurveTo(298, 268, 306, 226); ctx.stroke();
  line(ctx, 304, 262, 258, 224, "#6b4630", 8);
  line(ctx, 306, 252, 356, 214, "#6b4630", 8);
  const canopy = [[306, 196, 52], [258, 222, 38], [356, 218, 40], [282, 238, 34], [334, 240, 34]];
  for (const [cx, cy, r] of canopy) disc(ctx, cx, cy, r, "#2f9e63");
  for (const [cx, cy, r] of canopy) disc(ctx, cx - r * 0.3, cy - r * 0.35, r * 0.55, "#43c47c");
  const fruitRnd = seededRandom(31);
  for (let i = 0; i < 14; i++) {
    const [cx, cy, r] = canopy[i % canopy.length];
    const fx = cx + (fruitRnd() - 0.5) * r * 1.5;
    const fy = cy + (fruitRnd() - 0.5) * r * 1.5;
    disc(ctx, fx, fy, 5.4, A.has("fruit") ? "#b388ff" : "#ff8c42");
    disc(ctx, fx - 1.8, fy - 1.8, 1.7, "rgba(255,255,255,.8)");
  }
  // Tomato vines left (difference: one tomato missing -> whole cluster count)
  line(ctx, 206, 330, 206, 252, "#8a6a4a", 4);
  line(ctx, 206, 262, 186, 282, "#2f9e63", 3.4);
  line(ctx, 206, 282, 228, 300, "#2f9e63", 3.4);
  const tomatoes = [[192, 292], [220, 308], [200, 318], [214, 272]];
  tomatoes.forEach(([tx, ty], i) => {
    if (A.has("tomato") && i === 3) return;
    disc(ctx, tx, ty, 9, "#ff5252");
    disc(ctx, tx - 3, ty - 3, 2.6, "rgba(255,255,255,.85)");
    polygon(ctx, [[tx - 6, ty - 8], [tx + 6, ty - 8], [tx, ty - 13]], "#2f9e63");
  });
  ellipse(ctx, 188, 268, 13, 7, "#43c47c", -0.6);
  ellipse(ctx, 226, 258, 13, 7, "#43c47c", 0.6);
  // Giant bloom right (difference: petal colour)
  line(ctx, 414, 330, 414, 272, "#2f9e63", 5);
  ellipse(ctx, 398, 306, 15, 7.5, "#43c47c", -0.55);
  ellipse(ctx, 430, 296, 15, 7.5, "#43c47c", 0.55);
  const petal = A.has("bloom") ? "#4f8cff" : "#ff5d8f";
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.sin(t * 1.4) * 0.05;
    ellipse(ctx, 414 + Math.cos(a) * 19, 252 + Math.sin(a) * 19, 14, 8.5, petal, a);
  }
  disc(ctx, 414, 252, 11, "#ffd166");
  disc(ctx, 410, 248, 3.4, "#fff3cf");
  // Sprout row (difference: middle sprout becomes a mushroom)
  [238, 268, 344, 374].forEach((sx2, i) => {
    if (A.has("sprout") && i === 2) {
      roundRect(ctx, sx2 - 4, 312, 8, 14, "#fff3e0");
      ctx.fillStyle = "#ff5252";
      ctx.beginPath(); ctx.arc(sx2, 313, 13, Math.PI, 0); ctx.closePath(); ctx.fill();
      disc(ctx, sx2 - 5, 306, 2.6, "#ffffff");
      disc(ctx, sx2 + 5, 304, 2.2, "#ffffff");
      return;
    }
    line(ctx, sx2, 328, sx2, 312, "#2f9e63", 3.4);
    ellipse(ctx, sx2 - 7, 308, 8, 4.4, "#43c47c", -0.6);
    ellipse(ctx, sx2 + 7, 308, 8, 4.4, "#43c47c", 0.6);
  });
  // Butterfly inside the dome (difference: absent)
  if (!A.has("butterfly")) {
    const bx = 352 + Math.sin(t * 0.9) * 14;
    const by = 168 + Math.cos(t * 1.3) * 9;
    const flap = Math.abs(Math.sin(t * 11)) * 0.75 + 0.25;
    ellipse(ctx, bx - 10 * flap, by - 4, 11 * flap, 7, "#b388ff", -0.5);
    ellipse(ctx, bx + 10 * flap, by - 4, 11 * flap, 7, "#b388ff", 0.5);
    ellipse(ctx, bx - 8 * flap, by + 5, 8 * flap, 5.4, "#ff8fab", 0.5);
    ellipse(ctx, bx + 8 * flap, by + 5, 8 * flap, 5.4, "#ff8fab", -0.5);
    ellipse(ctx, bx, by, 3, 9, "#33477e");
  }
  // Dome frame over the garden
  ctx.strokeStyle = "rgba(200,235,255,.85)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(306, 330, 148, Math.PI, 0); ctx.stroke();
  for (const a of [0.22, 0.5, 0.78]) {
    ctx.beginPath();
    ctx.ellipse(306, 330, 148 * Math.cos(a * Math.PI * 0.5) + 8, 148, 0, Math.PI, 0);
    ctx.stroke();
  }
  line(ctx, 158, 330, 454, 330, "rgba(200,235,255,.9)", 5);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(306, 330, 128, Math.PI * 1.18, Math.PI * 1.42); ctx.stroke();
  ctx.restore();
  disc(ctx, 306, 180, 7, "#ffd166");
  flagOnPole(ctx, 306, 182, 0.72, A.has("station-flag") ? "#39d5c0" : "#ff5d8f", t);
  // Astronaut gardener tethered outside (difference: watering can colour)
  const ax = 508 + Math.sin(t * 0.8) * 5, ay = 356 + Math.cos(t * 0.65) * 7;
  ctx.strokeStyle = "rgba(220,232,255,.7)"; ctx.lineWidth = 2.4;
  ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(430, 396); ctx.quadraticCurveTo(478, 420, ax - 12, ay + 16); ctx.stroke();
  ctx.setLineDash([]);
  roundRect(ctx, ax - 17, ay - 6, 34, 44, 13, "#f2f5ff");
  roundRect(ctx, ax - 17, ay + 12, 34, 9, 4, "#ff8c42");
  disc(ctx, ax, ay - 20, 17, "#f2f5ff");
  ellipse(ctx, ax + 2, ay - 20, 12, 10.5, "#20305e");
  ellipse(ctx, ax - 2, ay - 25, 5, 3.4, "rgba(170,230,255,.85)", -0.5);
  line(ctx, ax - 14, ay + 6, ax - 32, ay + 22, "#f2f5ff", 10);
  line(ctx, ax + 14, ay + 4, ax + 30, ay - 12, "#f2f5ff", 10);
  line(ctx, ax - 8, ay + 38, ax - 14, ay + 58, "#f2f5ff", 11);
  line(ctx, ax + 9, ay + 38, ax + 18, ay + 54, "#f2f5ff", 11);
  const canCol = A.has("watering-can") ? "#ff5d8f" : "#39d5c0";
  roundRect(ctx, ax - 48, ay + 16, 20, 16, 4, canCol);
  polygon(ctx, [[ax - 48, ay + 20], [ax - 60, ay + 12], [ax - 46, ay + 28]], canCol);
  for (let i = 0; i < 5; i++) {
    disc(ctx, ax - 62 - i * 3, ay + 16 + ((t * 26 + i * 7) % 18), 1.9, "rgba(140,220,255,.9)");
  }
  // Little satellite (difference: dish flips side)
  const satX = 84, satY = 330 + Math.sin(t * 0.7) * 6;
  roundRect(ctx, satX - 13, satY - 10, 26, 20, 4, "#c7d2ee");
  roundRect(ctx, satX - 44, satY - 7, 28, 14, 3, "#2b4fa8");
  roundRect(ctx, satX + 16, satY - 7, 28, 14, 3, "#2b4fa8");
  const dishDir = A.has("satellite") ? -1 : 1;
  ctx.fillStyle = "#eef3ff";
  ctx.beginPath();
  ctx.ellipse(satX + dishDir * 8, satY - 20, 13, 7, dishDir * 0.7, 0, Math.PI * 2);
  ctx.fill();
  line(ctx, satX, satY - 10, satX + dishDir * 8, satY - 19, "#8d99c4", 3);
  disc(ctx, satX, satY, 3.4, Math.sin(t * 4) > 0 ? "#ff5252" : "#7a1f1f");
  driftingMotes(ctx, W, H, 909, 34, t, "rgba(190,225,255,.5)", 1.7, 5);
}

/* ================= 6 · Clockwork Aviary ================= */
export function paintAviary(ctx, W, H, t, A) {
  verticalGradient(ctx, W, H, [[0, "#2b1745"], [0.55, "#4a2158"], [1, "#6e2f4f"]]);
  starField(ctx, W, H, 3303, 60, t, 0.4);
  // Arched window backdrop
  ctx.fillStyle = "#3a1c52";
  ctx.beginPath();
  ctx.moveTo(66, 492); ctx.lineTo(66, 190);
  ctx.quadraticCurveTo(306, 6, 546, 190);
  ctx.lineTo(546, 492); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#c9973f"; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(66, 492); ctx.lineTo(66, 190);
  ctx.quadraticCurveTo(306, 6, 546, 190);
  ctx.lineTo(546, 492); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const x = 138 + i * 84;
    line(ctx, x, 492, x, 150 - Math.abs(i - 2) * -34 + (i === 2 ? -58 : 0), "rgba(201,151,63,.4)", 4);
  }
  // Big brass gears behind (difference: centre gear turns copper)
  const gear = (gx, gy, r, teeth, color, rot) => {
    ctx.save();
    ctx.translate(gx, gy); ctx.rotate(rot);
    ctx.fillStyle = color;
    for (let i = 0; i < teeth; i++) {
      ctx.save();
      ctx.rotate((i / teeth) * Math.PI * 2);
      ctx.fillRect(-r * 0.11, -r * 1.14, r * 0.22, r * 0.3);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3d1e54";
    ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i / 4) * Math.PI * 2 + 0.4);
      ctx.fillStyle = color;
      ctx.fillRect(-r * 0.09, -r * 0.62, r * 0.18, r * 0.62);
      ctx.restore();
    }
    ctx.restore();
    disc(ctx, gx, gy, r * 0.2, "#8a6420");
    disc(ctx, gx, gy, r * 0.1, "#ffd166");
  };
  gear(118, 150, 62, 12, "#a87c2e", t * 0.12);
  gear(500, 138, 54, 11, "#a87c2e", -t * 0.15);
  gear(306, 118, 44, 10, A.has("gear") ? "#c96f4a" : "#c9973f", t * 0.2);
  gear(88, 356, 40, 10, "#8a6420", -t * 0.18);
  gear(532, 368, 44, 10, "#8a6420", t * 0.14);
  // Floor boards
  polygon(ctx, [[0, 492], [0, 438], [612, 438], [612, 492]], "#4a2a3a");
  for (let i = 0; i < 9; i++) line(ctx, i * 76, 438, i * 76 - 26, 492, "rgba(0,0,0,.35)", 4);
  line(ctx, 0, 438, 612, 438, "#c9973f", 4);
  // Peacock centre-stage (difference: tail eyes lose their gold hearts)
  const pkx = 306, pky = 398;
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (1.08 + i * 0.105) + Math.sin(t * 1.1 + i) * 0.012;
    const fx = pkx + Math.cos(a) * 118;
    const fy = pky - 34 + Math.sin(a) * 118;
    line(ctx, pkx, pky - 30, fx, fy, "#1e7a5c", 4.4);
    ellipse(ctx, fx, fy, 17, 24, "#1e9e74", a + Math.PI / 2);
    ellipse(ctx, fx, fy, 11, 16, "#2b6fd6", a + Math.PI / 2);
    ellipse(ctx, fx, fy, 6, 9.5, A.has("peacock-eyes") ? "#ff5d8f" : "#ffd166", a + Math.PI / 2);
  }
  ellipse(ctx, pkx, pky - 26, 30, 38, "#1c5fd6");
  ellipse(ctx, pkx, pky - 14, 19, 24, "#2b8fe8");
  ctx.strokeStyle = "#1c5fd6"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(pkx, pky - 52); ctx.quadraticCurveTo(pkx + 4, pky - 84, pkx + 10, pky - 96); ctx.stroke();
  disc(ctx, pkx + 12, pky - 100, 13, "#1c5fd6");
  polygon(ctx, [[pkx + 23, pky - 102], [pkx + 37, pky - 97], [pkx + 23, pky - 93]], "#ffb35c");
  disc(ctx, pkx + 16, pky - 103, 2.6, "#10102a");
  ellipse(ctx, pkx + 8, pky - 94, 5, 3, "#ffffff", 0.4);
  for (let i = -1; i <= 1; i++) {
    line(ctx, pkx + 12, pky - 112, pkx + 12 + i * 11, pky - 130, "#1c5fd6", 2.6);
    disc(ctx, pkx + 12 + i * 11, pky - 132, 4.6, "#39d5c0");
  }
  line(ctx, pkx - 10, pky + 10, pkx - 12, pky + 34, "#c9973f", 4);
  line(ctx, pkx + 10, pky + 10, pkx + 13, pky + 34, "#c9973f", 4);
  // Perch branch left with parrot (difference: crest colour)
  ctx.strokeStyle = "#6b4630"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(30, 300); ctx.quadraticCurveTo(120, 276, 212, 292); ctx.stroke();
  ellipse(ctx, 66, 272, 17, 8, "#2f9e63", -0.5);
  ellipse(ctx, 188, 276, 17, 8, "#2f9e63", 0.5);
  const prx = 128, pry = 246 + Math.sin(t * 2.4) * 2;
  ellipse(ctx, prx, pry, 21, 30, "#ff5252", 0.18);
  ellipse(ctx, prx + 6, pry + 10, 13, 19, "#ffd166", 0.18);
  disc(ctx, prx + 12, pry - 30, 16, "#ff6b5e");
  polygon(ctx, [[prx + 24, pry - 36], [prx + 40, pry - 28], [prx + 25, pry - 20]], "#f2f5ff");
  polygon(ctx, [[prx + 25, pry - 21], [prx + 34, pry - 18], [prx + 24, pry - 13]], "#c7d2ee");
  disc(ctx, prx + 17, pry - 34, 3.2, "#10102a");
  disc(ctx, prx + 18, pry - 35, 1.2, "#ffffff");
  const crest = A.has("parrot-crest") ? "#39d5c0" : "#ffd166";
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = crest; ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.moveTo(prx + 8 - i * 5, pry - 44);
    ctx.quadraticCurveTo(prx - 2 - i * 7, pry - 62, prx - 14 - i * 8, pry - 58 + i * 5);
    ctx.stroke();
  }
  ellipse(ctx, prx - 8, pry + 2, 11, 21, "#2b6fd6", 0.35);
  polygon(ctx, [[prx - 14, pry + 26], [prx - 30, pry + 74], [prx - 8, pry + 76], [prx - 2, pry + 30]], "#2b6fd6");
  // Hanging cage right (difference: door stands open)
  const cgx = 486, cgy = 196;
  line(ctx, cgx, 96, cgx, cgy - 58, "#c9973f", 3.4);
  ring(ctx, cgx, cgy - 62, 8, "#c9973f", 3.4);
  ctx.strokeStyle = "#e0aa4e"; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(cgx, cgy - 8, 52, Math.PI, 0); ctx.stroke();
  for (let i = -4; i <= 4; i++) {
    const x = cgx + i * 12.5;
    const topY = cgy - 8 - Math.sqrt(Math.max(0, 52 * 52 - (i * 12.5) ** 2));
    line(ctx, x, topY, x, cgy + 56, "rgba(224,170,78,.9)", 2.8);
  }
  line(ctx, cgx - 52, cgy + 18, cgx + 52, cgy + 18, "#e0aa4e", 3.2);
  roundRect(ctx, cgx - 56, cgy + 56, 112, 10, 5, "#c9973f");
  line(ctx, cgx - 34, cgy + 34, cgx + 34, cgy + 34, "#8a6a4a", 5);
  roundBird(ctx, cgx - 6, cgy + 20, 0.92, "#ffd166", "#ff8c42", "#c94f6d", t, 1.2, 1);
  if (A.has("cage-door")) {
    ctx.save();
    ctx.translate(cgx + 26, cgy + 8); ctx.rotate(-0.85);
    ctx.strokeStyle = "#ffe1a0"; ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 26, 46);
    line(ctx, 9, 0, 9, 46, "#ffe1a0", 2.2);
    line(ctx, 18, 0, 18, 46, "#ffe1a0", 2.2);
    ctx.restore();
  } else {
    ctx.strokeStyle = "#ffe1a0"; ctx.lineWidth = 3;
    ctx.strokeRect(cgx + 8, cgy + 8, 26, 46);
    disc(ctx, cgx + 29, cgy + 32, 3, "#ffd166");
  }
  // Wind-up key on the floor bird automaton (difference: key missing)
  const abx = 118, aby = 420;
  ellipse(ctx, abx, aby, 30, 22, "#b08a3e");
  ellipse(ctx, abx, aby - 4, 22, 15, "#c9973f");
  disc(ctx, abx + 28, aby - 18, 13, "#c9973f");
  polygon(ctx, [[abx + 39, aby - 20], [abx + 54, aby - 15], [abx + 39, aby - 11]], "#8a6420");
  disc(ctx, abx + 31, aby - 21, 3, "#10102a");
  ring(ctx, abx - 4, aby - 2, 11, "#8a6420", 3.4);
  ring(ctx, abx - 4, aby - 2, 5, "#8a6420", 2.6);
  line(ctx, abx - 10, aby + 20, abx - 12, aby + 36, "#8a6420", 4);
  line(ctx, abx + 12, aby + 20, abx + 15, aby + 36, "#8a6420", 4);
  if (!A.has("windup-key")) {
    ctx.save();
    ctx.translate(abx - 34, aby - 14);
    ctx.rotate(Math.sin(t * 2.2) * 0.5);
    line(ctx, 0, 0, -16, 0, "#e0aa4e", 5);
    ring(ctx, -24, -9, 8.5, "#e0aa4e", 4.4);
    ring(ctx, -24, 9, 8.5, "#e0aa4e", 4.4);
    ctx.restore();
  }
  // Birdhouse right (difference: roof colour)
  roundRect(ctx, 500, 392, 62, 56, 6, "#7a5238");
  polygon(ctx, [[492, 396], [531, 362], [570, 396]], A.has("birdhouse-roof") ? "#39d5c0" : "#c94f6d");
  disc(ctx, 531, 414, 12, "#2b1745");
  ring(ctx, 531, 414, 12, "#c9973f", 3.4);
  line(ctx, 531, 432, 531, 442, "#c9973f", 4);
  roundBird(ctx, 531, 420, 0.62, "#7c6cff", "#5a48c9", "#ffd166", t, 3.1, -1);
  // Nest with eggs left floor (difference: one egg hatches / count)
  ellipse(ctx, 232, 452, 40, 15, "#8a6a4a");
  ellipse(ctx, 232, 446, 36, 13, "#a87c50");
  const eggs = A.has("eggs") ? [[216, 440], [246, 440]] : [[212, 440], [232, 436], [250, 440]];
  for (const [ex, ey] of eggs) {
    ellipse(ctx, ex, ey, 9.5, 12, "#bfe8ff");
    disc(ctx, ex - 3, ey - 4, 2, "rgba(255,255,255,.9)");
    disc(ctx, ex + 3, ey + 2, 1.7, "#7fb2d9");
  }
  if (A.has("eggs")) roundBird(ctx, 232, 434, 0.55, "#ffd166", "#ff8c42", "#c94f6d", t, 5.2, 1);
  // Hanging bells + ribbons (difference: middle bell becomes a star)
  const bellXs = [196, 306, 416];
  bellXs.forEach((bx, i) => {
    line(ctx, bx, 0, bx, 34, "#c9973f", 2.6);
    if (A.has("bell") && i === 1) {
      sparkle(ctx, bx, 52, 17, "#ffd166", 1);
      disc(ctx, bx, 52, 4.5, "#fff3cf");
      return;
    }
    const sway = Math.sin(t * 2 + i * 1.7) * 4;
    polygon(ctx, [[bx - 13 + sway, 62], [bx + 13 + sway, 62], [bx + 7 + sway, 38], [bx - 7 + sway, 38]], "#e0aa4e");
    disc(ctx, bx + sway, 67, 4.6, "#c94f6d");
    disc(ctx, bx + sway, 34, 4, "#c9973f");
  });
  // Scattered feathers + seed bowl
  const featherCols = ["#39d5c0", "#ff8fab", "#7c6cff", "#ffd166"];
  const frnd = seededRandom(606);
  for (let i = 0; i < 9; i++) {
    ellipse(ctx, 60 + frnd() * 492, 452 + frnd() * 30, 11, 4, featherCols[i % 4], frnd() * 3);
  }
  ellipse(ctx, 404, 456, 30, 10, A.has("seed-bowl") ? "#39d5c0" : "#c9973f");
  ellipse(ctx, 404, 450, 30, 9, A.has("seed-bowl") ? "#7fe8d8" : "#ffd98a");
  for (let i = 0; i < 8; i++) disc(ctx, 384 + frnd() * 40, 446 + frnd() * 6, 2.6, "#b07a2e");
  driftingMotes(ctx, W, H, 5150, 36, t, "rgba(255,209,102,.4)", 1.8, 6);
}
