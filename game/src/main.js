// main.js — Prism Atlas game shell: hunt state, markers, input, HUD.
// The two panels repaint every frame from the same clock, so animated
// worlds stay in lock-step; found markers, hint rings and the keyboard
// crosshair are drawn over both pictures identically.

import { SCENES, PANEL_W, PANEL_H, totalDifferences } from "./scenes.js";
import {
  setMuted, isMuted, unlockAudio, playFind, playMiss, playHint,
  playClick, playSceneClear, playAtlasComplete,
} from "./audio.js";

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $("panel-original"), wrap: $("wrap-original"), altered: new Set() },
  { canvas: $("panel-twin"), wrap: $("wrap-twin"), altered: null },
];
for (const panel of panels) panel.ctx = panel.canvas.getContext("2d");

const state = {
  sceneIndex: 0,
  found: new Set(),
  hintsLeft: 3,
  hintsUsed: 0,
  wrong: 0,
  streak: 0,
  score: 0,
  sceneScore: 0,
  elapsed: 0,
  running: false,
  paused: false,
  overlayOpen: false,
  lensOn: false,
  highContrast: false, // C toggles magenta/yellow markers for colour-blind hunters
  hint: null,          // {id, until}
  missMark: null,      // {panel, x, y, until}
  lastFind: null,      // {id, at}
  crosshair: { panel: 0, x: 0.5, y: 0.5, visible: false },
  pointer: null,       // {panel, x, y} in panel pixels
  unlocked: 1,
  stars: SCENES.map(() => 0),
  completed: SCENES.map(() => false),
  bursts: [],          // confetti particles on a find
  toastUntil: 0,
};

const scene = () => SCENES[state.sceneIndex];
const alteredSet = () => new Set(scene().differences.map((d) => d.id));

/* ---------------- scene flow ---------------- */

function startScene(index, { keepScore = true } = {}) {
  state.sceneIndex = index;
  state.found = new Set();
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.wrong = 0;
  state.streak = 0;
  state.sceneScore = 0;
  state.elapsed = 0;
  state.running = true;
  state.paused = false;
  state.hint = null;
  state.missMark = null;
  state.lastFind = null;
  state.bursts = [];
  if (!keepScore) state.score = 0;
  panels[1].altered = alteredSet();
  hideOverlay();
  buildPips();
  refreshHud();
  buildGallery();
  showToast(`World ${index + 1} of ${SCENES.length} — find ${scene().differences.length} differences`);
}

function starsForScene() {
  let stars = 3;
  if (state.hintsUsed >= 2 || state.wrong >= 4) stars -= 1;
  if (state.elapsed > scene().parSeconds || state.wrong >= 7) stars -= 1;
  return Math.max(1, stars);
}

function completeScene() {
  state.running = false;
  const timeBonus = Math.max(0, Math.round((scene().parSeconds - state.elapsed) * 2));
  state.sceneScore += timeBonus;
  state.score += timeBonus;
  const stars = starsForScene();
  state.stars[state.sceneIndex] = Math.max(state.stars[state.sceneIndex], stars);
  state.completed[state.sceneIndex] = true;
  state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length, state.sceneIndex + 2));
  const isLast = state.sceneIndex === SCENES.length - 1;
  const allDone = state.completed.every(Boolean);
  if (allDone) playAtlasComplete(); else playSceneClear();
  burstConfetti(0.5, 0.42, 90);
  refreshHud();
  buildGallery();
  const starRow = "★★★".slice(0, stars) + `<span class="dim">${"★★★".slice(stars)}</span>`;
  if (allDone) {
    const totalStars = state.stars.reduce((a, b) => a + b, 0);
    showOverlay(
      "Atlas Complete!",
      `Every twin world has been unmasked.\n` +
      `<b>${totalDifferences()} differences</b> found across ${SCENES.length} worlds · ` +
      `<b>${totalStars}/${SCENES.length * 3} stars</b> · final score <b>${state.score}</b>.\n` +
      `Replay any world from the atlas bar to chase a perfect three stars.`,
      starRow,
      [
        { label: "↺ Play the atlas again", primary: true, action: () => { state.score = 0; startScene(0); } },
        { label: "Admire the peacock", action: hideOverlay },
      ]);
  } else {
    showOverlay(
      `${scene().title} — solved!`,
      `All <b>${scene().differences.length} differences</b> found in <b>${formatClock(state.elapsed)}</b>` +
      (timeBonus > 0 ? ` · time bonus <b>+${timeBonus}</b>` : "") +
      `\nScore <b>${state.score}</b> · wrong clicks ${state.wrong} · hints used ${state.hintsUsed}`,
      starRow,
      [
        ...(isLast ? [] : [{ label: `Next world: ${SCENES[state.sceneIndex + 1].title} →`, primary: true, action: () => startScene(state.sceneIndex + 1) }]),
        { label: "↺ Replay this world", action: () => startScene(state.sceneIndex) },
      ]);
  }
}

/* ---------------- guessing ---------------- */

function guess(panelIndex, nx, ny) {
  if (!state.running || state.paused || state.overlayOpen) return "inactive";
  unlockAudio();
  const px = nx * PANEL_W;
  const py = ny * PANEL_H;
  let best = null;
  let bestDist = Infinity;
  for (const diff of scene().differences) {
    const dist = Math.hypot(diff.x * PANEL_W - px, diff.y * PANEL_H - py);
    if (dist < bestDist) { bestDist = dist; best = diff; }
  }
  if (best && bestDist <= best.r) {
    if (state.found.has(best.id)) return "already";
    state.found.add(best.id);
    state.streak += 1;
    const gained = 100 + (state.streak - 1) * 15;
    state.sceneScore += gained;
    state.score += gained;
    state.lastFind = { id: best.id, at: performance.now() };
    if (state.hint && state.hint.id === best.id) state.hint = null;
    playFind(state.streak - 1);
    burstConfetti(best.x, best.y, 26);
    showToast(`✓ ${best.label}  +${gained}`);
    buildPips();
    refreshHud();
    if (state.found.size === scene().differences.length) {
      setTimeout(completeScene, 650);
    }
    return "found";
  }
  state.wrong += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 25);
  state.sceneScore = Math.max(0, state.sceneScore - 25);
  state.missMark = { panel: panelIndex, x: nx, y: ny, until: performance.now() + 650 };
  panels[panelIndex].wrap.classList.remove("shake");
  void panels[panelIndex].wrap.offsetWidth;
  panels[panelIndex].wrap.classList.add("shake");
  playMiss();
  showToast("✗ No difference there  −25");
  refreshHud();
  return "miss";
}

function useHint() {
  if (!state.running || state.paused || state.overlayOpen) return;
  const remaining = scene().differences.filter((d) => !state.found.has(d.id));
  if (state.hintsLeft <= 0 || remaining.length === 0) {
    showToast(state.hintsLeft <= 0 ? "No hints left in this world" : "Nothing left to find");
    return;
  }
  unlockAudio();
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.hint = { id: pick.id, until: performance.now() + 2600 };
  playHint();
  showToast("✦ A hint ring pulses on both pictures  −40");
  refreshHud();
}

/* ---------------- rendering ---------------- */

function drawPanel(panel, t) {
  const ctx = panel.ctx;
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  scene().paint(ctx, PANEL_W, PANEL_H, t, panel.altered);
  drawMarkers(ctx, t);
  drawBursts(ctx);
}

function drawMarkers(ctx, t) {
  const now = performance.now();
  for (const diff of scene().differences) {
    if (!state.found.has(diff.id)) continue;
    const x = diff.x * PANEL_W;
    const y = diff.y * PANEL_H;
    const age = state.lastFind && state.lastFind.id === diff.id ? (now - state.lastFind.at) / 1000 : 9;
    const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.45 : 1;
    const r = 30 * pop;
    ctx.save();
    ctx.lineWidth = 7;
    ctx.strokeStyle = "rgba(255,255,255,.92)";
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.strokeStyle = state.highContrast ? "#ff2fb3" : "#12b886";
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    // tick badge at the ring's shoulder
    const bx = x + r * 0.72;
    const by = y - r * 0.72;
    ctx.fillStyle = state.highContrast ? "#ff2fb3" : "#12b886";
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 5, by + 0.5);
    ctx.lineTo(bx - 1.6, by + 4);
    ctx.lineTo(bx + 5.4, by - 4.2);
    ctx.stroke();
    ctx.restore();
  }
  if (state.hint && now < state.hint.until) {
    const diff = scene().differences.find((d) => d.id === state.hint.id);
    if (diff && !state.found.has(diff.id)) {
      const x = diff.x * PANEL_W;
      const y = diff.y * PANEL_H;
      const pulse = 34 + Math.sin(t * 6.5) * 8;
      ctx.save();
      ctx.lineWidth = 4.5;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -t * 34;
      ctx.strokeStyle = "#ffd166";
      ctx.shadowColor = "rgba(255,209,102,.9)";
      ctx.shadowBlur = 13;
      ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffd166";
      ctx.font = "800 19px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✦", x, y - pulse - 9);
      ctx.restore();
    }
  }
}

function burstConfetti(nx, ny, count) {
  const colors = ["#ffd166", "#39d5c0", "#ff5d8f", "#7c6cff", "#ff8c42", "#ffffff"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 150;
    state.bursts.push({
      x: nx * PANEL_W, y: ny * PANEL_H,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 70,
      born: performance.now(), life: 750 + Math.random() * 550,
      color: colors[i % colors.length], size: 3 + Math.random() * 4.4,
      rot: Math.random() * Math.PI,
    });
  }
}

function drawBursts(ctx) {
  const now = performance.now();
  state.bursts = state.bursts.filter((p) => now - p.born < p.life);
  for (const p of state.bursts) {
    const age = (now - p.born) / 1000;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 240 * age * age;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - (now - p.born) / p.life);
    ctx.translate(x, y);
    ctx.rotate(p.rot + age * 7);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
    ctx.restore();
  }
}

function drawOverlaysOnPanel(panel, panelIndex, t) {
  const ctx = panel.ctx;
  const now = performance.now();
  if (state.missMark && state.missMark.panel === panelIndex && now < state.missMark.until) {
    const x = state.missMark.x * PANEL_W;
    const y = state.missMark.y * PANEL_H;
    ctx.save();
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,.9)";
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
    ctx.lineWidth = 3.6;
    ctx.strokeStyle = "#ff3b57";
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
    ctx.restore();
  }
  if (state.crosshair.visible && state.crosshair.panel === panelIndex) {
    const x = state.crosshair.x * PANEL_W;
    const y = state.crosshair.y * PANEL_H;
    ctx.save();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffd166";
    ctx.shadowColor = "rgba(0,0,0,.65)";
    ctx.shadowBlur = 5;
    ctx.beginPath(); ctx.arc(x, y, 21 + Math.sin(t * 5) * 2, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 31, y); ctx.lineTo(x - 12, y);
    ctx.moveTo(x + 12, y); ctx.lineTo(x + 31, y);
    ctx.moveTo(x, y - 31); ctx.lineTo(x, y - 12);
    ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 31);
    ctx.stroke();
    ctx.fillStyle = "#ffd166";
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (state.paused) {
    ctx.save();
    ctx.fillStyle = "rgba(10,8,32,.62)";
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 42px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("❚❚ PAUSED", PANEL_W / 2, PANEL_H / 2);
    ctx.restore();
  }
}

/* ---------------- HUD / gallery / overlay ---------------- */

function formatClock(seconds) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function refreshHud() {
  const total = scene().differences.length;
  $("scene-name").innerHTML = `<b>World ${state.sceneIndex + 1}/${SCENES.length}</b> · ${scene().title} — ${scene().subtitle}`;
  $("found-count").textContent = `${state.found.size}/${total}`;
  $("left-count").textContent = String(total - state.found.size);
  $("clock").textContent = formatClock(state.elapsed);
  $("score").textContent = String(state.score);
  $("streak").textContent = `×${state.streak}`;
  $("hint-left").textContent = String(state.hintsLeft);
  $("btn-hint").disabled = state.hintsLeft <= 0;
}

function buildPips() {
  const box = $("pips");
  box.innerHTML = "";
  scene().differences.forEach((diff) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.found.has(diff.id) ? " on" : "");
    box.appendChild(pip);
  });
}

function buildGallery() {
  const gallery = $("gallery");
  gallery.innerHTML = "";
  SCENES.forEach((entry, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "world-chip" +
      (i === state.sceneIndex ? " current" : "") +
      (i >= state.unlocked ? " locked" : "");
    chip.setAttribute("role", "option");
    chip.setAttribute("aria-selected", i === state.sceneIndex ? "true" : "false");
    const thumb = document.createElement("canvas");
    thumb.width = 92;
    thumb.height = 74;
    const tctx = thumb.getContext("2d");
    tctx.scale(92 / PANEL_W, 74 / PANEL_H);
    entry.paint(tctx, PANEL_W, PANEL_H, 1.35, new Set());
    const label = document.createElement("span");
    const stars = state.stars[i] ? "★".repeat(state.stars[i]) : (i >= state.unlocked ? "🔒" : "☆");
    label.innerHTML = `${i + 1}. ${entry.title.split(" ")[0]}<br><span class="stars">${stars}</span>`;
    chip.append(thumb, label);
    chip.title = i >= state.unlocked ? "Solve the previous world to unlock" : entry.title;
    chip.addEventListener("click", () => {
      if (i >= state.unlocked) { showToast("Solve the previous world to unlock this one"); return; }
      playClick();
      startScene(i);
    });
    gallery.appendChild(chip);
  });
}

let toastTimer = null;
function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
}

function showOverlay(title, bodyHtml, starsHtml, actions) {
  state.overlayOpen = true;
  $("card-title").textContent = title;
  $("card-body").innerHTML = bodyHtml;
  $("card-stars").innerHTML = starsHtml || "";
  const box = $("card-actions");
  box.innerHTML = "";
  for (const action of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    if (action.primary) button.className = "primary";
    button.addEventListener("click", () => { playClick(); action.action(); });
    box.appendChild(button);
  }
  $("overlay").hidden = false;
  const first = box.querySelector("button");
  if (first) first.focus();
}

function hideOverlay() {
  state.overlayOpen = false;
  $("overlay").hidden = true;
}

function showHelp() {
  showOverlay(
    "How to hunt",
    `Two pictures, one true world and its altered twin. ` +
    `<b>Click a difference</b> on either picture to ring it on both. ` +
    `The big <b>LEFT</b> counter always shows how many remain.\n` +
    `Wrong clicks cost <b>25</b>, hints <b>40</b> (3 per world), streaks pay bonus points, ` +
    `and beating par time earns a bonus. Solve a world to unlock the next — ` +
    `${SCENES.length} worlds, ${totalDifferences()} differences, 18 stars.\n` +
    `<b>Keyboard:</b> arrows move the golden crosshair, Enter marks, Tab switches panel. ` +
    `<b>H</b> hint · <b>L</b> magnifier lens · <b>P</b> pause · <b>M</b> mute · ` +
    `<b>C</b> high-contrast markers for colour-blind hunters.`,
    "",
    [{ label: "Start hunting", primary: true, action: hideOverlay }]);
}

/* ---------------- input ---------------- */

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    nx: (event.clientX - rect.left) / rect.width,
    ny: (event.clientY - rect.top) / rect.height,
    clientX: event.clientX,
    clientY: event.clientY,
    rect,
  };
}

panels.forEach((panel, panelIndex) => {
  panel.canvas.addEventListener("pointerdown", (event) => {
    const point = panelPoint(event, panel.canvas);
    state.crosshair = { panel: panelIndex, x: point.nx, y: point.ny, visible: false };
    guess(panelIndex, point.nx, point.ny);
  });
  panel.canvas.addEventListener("pointermove", (event) => {
    const point = panelPoint(event, panel.canvas);
    state.pointer = { panel: panelIndex, nx: point.nx, ny: point.ny, clientX: point.clientX, clientY: point.clientY };
    if (state.lensOn) updateLens();
  });
  panel.canvas.addEventListener("pointerleave", () => {
    if (state.pointer && state.pointer.panel === panelIndex) state.pointer = null;
    $("lens").hidden = true;
  });
  panel.canvas.addEventListener("focus", () => {
    state.crosshair.panel = panelIndex;
  });
});

function updateLens() {
  const lens = $("lens");
  if (!state.lensOn || !state.pointer) { lens.hidden = true; return; }
  const { panel: panelIndex, nx, ny, clientX, clientY } = state.pointer;
  const stageRect = $("stage").getBoundingClientRect();
  lens.hidden = false;
  lens.style.left = `${clientX - stageRect.left - 95}px`;
  lens.style.top = `${clientY - stageRect.top - 95}px`;
  const lctx = lens.getContext("2d");
  const zoom = 2.3;
  const srcW = 190 / zoom;
  const srcH = 190 / zoom;
  const sx = Math.max(0, Math.min(PANEL_W - srcW, nx * PANEL_W - srcW / 2));
  const sy = Math.max(0, Math.min(PANEL_H - srcH, ny * PANEL_H - srcH / 2));
  lctx.clearRect(0, 0, 190, 190);
  lctx.drawImage(panels[panelIndex].canvas, sx, sy, srcW, srcH, 0, 0, 190, 190);
  lctx.strokeStyle = "rgba(255,209,102,.85)";
  lctx.lineWidth = 2;
  lctx.beginPath();
  lctx.moveTo(95, 78); lctx.lineTo(95, 112);
  lctx.moveTo(78, 95); lctx.lineTo(112, 95);
  lctx.stroke();
}

function toggleLens() {
  state.lensOn = !state.lensOn;
  $("btn-lens").setAttribute("aria-pressed", String(state.lensOn));
  if (!state.lensOn) $("lens").hidden = true;
  else updateLens();
  showToast(state.lensOn ? "◎ Magnifier on — hover a picture to zoom" : "◎ Magnifier off");
}

function togglePause() {
  if (state.overlayOpen) return;
  state.paused = !state.paused;
  $("btn-pause").textContent = state.paused ? "▶" : "❚❚";
  showToast(state.paused ? "Paused — the worlds hold their breath" : "Hunt resumed");
}

$("btn-hint").addEventListener("click", useHint);
$("btn-lens").addEventListener("click", () => { unlockAudio(); playClick(); toggleLens(); });
$("btn-pause").addEventListener("click", () => { unlockAudio(); playClick(); togglePause(); });
$("btn-help").addEventListener("click", () => { unlockAudio(); playClick(); showHelp(); });
$("btn-mute").addEventListener("click", () => {
  setMuted(!isMuted());
  $("btn-mute").textContent = isMuted() ? "✕" : "♪";
  $("btn-mute").setAttribute("aria-pressed", String(isMuted()));
  showToast(isMuted() ? "Sound off" : "Sound on");
  if (!isMuted()) playClick();
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  const onCanvas = panels.some((p) => p.canvas === document.activeElement);
  if (key === "Tab" && onCanvas) {
    event.preventDefault();
    const next = state.crosshair.panel === 0 ? 1 : 0;
    state.crosshair.panel = next;
    state.crosshair.visible = true;
    panels[next].canvas.focus();
    return;
  }
  if (key.startsWith("Arrow")) {
    event.preventDefault();
    const step = event.shiftKey ? 0.012 : 0.045;
    state.crosshair.visible = true;
    if (key === "ArrowLeft") state.crosshair.x = Math.max(0.01, state.crosshair.x - step);
    if (key === "ArrowRight") state.crosshair.x = Math.min(0.99, state.crosshair.x + step);
    if (key === "ArrowUp") state.crosshair.y = Math.max(0.01, state.crosshair.y - step);
    if (key === "ArrowDown") state.crosshair.y = Math.min(0.99, state.crosshair.y + step);
    if (!onCanvas) panels[state.crosshair.panel].canvas.focus();
    return;
  }
  if ((key === "Enter" || key === " ") && onCanvas) {
    event.preventDefault();
    state.crosshair.visible = true;
    guess(state.crosshair.panel, state.crosshair.x, state.crosshair.y);
    return;
  }
  const lower = key.toLowerCase();
  if (lower === "h") useHint();
  else if (lower === "l") toggleLens();
  else if (lower === "p") togglePause();
  else if (lower === "m") $("btn-mute").click();
  else if (lower === "c") {
    state.highContrast = !state.highContrast;
    showToast(state.highContrast ? "High-contrast markers on (magenta rings)" : "Classic green markers");
  }
  else if (key === "?") showHelp();
  else if (key === "Escape") {
    if (state.overlayOpen) hideOverlay();
    else if (state.paused) togglePause();
  }
});

/* ---------------- demo states for screenshots ---------------- */
// ?demo=mid|reef|greenhouse|wayang|aviary|help seeds a real mid-hunt state
// (found markers, score, streak) so the maker's screenshots show the game
// exactly as a player meets it. No demo state changes any rule.
function applyDemo(name) {
  const presets = {
    mid: { scene: 0, found: 4, elapsed: 74, score: 460, streak: 3, hintsLeft: 2 },
    reef: { scene: 1, found: 3, elapsed: 58, score: 920, streak: 2, hintsLeft: 3 },
    greenhouse: { scene: 3, found: 5, elapsed: 96, score: 1740, streak: 4, hintsLeft: 2, lens: true },
    wayang: { scene: 4, found: 4, elapsed: 88, score: 2310, streak: 3, hintsLeft: 1, hint: true },
    aviary: { scene: 5, found: 5, elapsed: 132, score: 2870, streak: 4, hintsLeft: 1 },
    help: { scene: 2, found: 2, elapsed: 41, score: 640, streak: 1, hintsLeft: 3, help: true },
  };
  const preset = presets[name];
  if (!preset) return false;
  state.unlocked = SCENES.length;
  state.completed = SCENES.map((_, i) => i < preset.scene);
  state.stars = SCENES.map((_, i) => (i < preset.scene ? 3 : 0));
  startScene(preset.scene);
  scene().differences.slice(0, preset.found).forEach((d) => state.found.add(d.id));
  state.elapsed = preset.elapsed;
  state.score = preset.score;
  state.streak = preset.streak;
  state.hintsLeft = preset.hintsLeft;
  state.hintsUsed = 3 - preset.hintsLeft;
  buildPips();
  refreshHud();
  buildGallery();
  $("toast").hidden = true;
  if (preset.hint) {
    const remaining = scene().differences.find((d) => !state.found.has(d.id));
    state.hint = { id: remaining.id, until: performance.now() + 60000 };
  }
  if (preset.lens) {
    state.lensOn = true;
    $("btn-lens").setAttribute("aria-pressed", "true");
    const rect = panels[1].canvas.getBoundingClientRect();
    state.pointer = {
      panel: 1, nx: 0.676, ny: 0.512,
      clientX: rect.left + rect.width * 0.676,
      clientY: rect.top + rect.height * 0.512,
    };
    requestAnimationFrame(updateLens);
  }
  if (preset.help) showHelp();
  if (preset.solved) {
    state.completed = SCENES.map(() => true);
    state.stars = SCENES.map(() => 3);
    state.running = false;
    showOverlay(
      "Atlas Complete!",
      `Every twin world has been unmasked.\n` +
      `<b>${totalDifferences()} differences</b> found across ${SCENES.length} worlds · ` +
      `<b>18/18 stars</b> · final score <b>${state.score}</b>.\n` +
      `Replay any world from the atlas bar to chase a perfect three stars.`,
      "★★★",
      [
        { label: "↺ Play the atlas again", primary: true, action: () => { state.score = 0; startScene(0); } },
        { label: "Admire the peacock", action: hideOverlay },
      ]);
    buildGallery();
  }
  return true;
}

/* ---------------- main loop ---------------- */

let lastFrame = performance.now();
let clockAccumulator = 0;
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.running && !state.paused && !state.overlayOpen) {
    state.elapsed += dt;
    clockAccumulator += dt;
    if (clockAccumulator >= 0.25) {
      clockAccumulator = 0;
      $("clock").textContent = formatClock(state.elapsed);
    }
  }
  const t = now / 1000;
  panels.forEach((panel, i) => {
    drawPanel(panel, t);
    drawOverlaysOnPanel(panel, i, t);
  });
  if (state.lensOn && state.pointer) updateLens();
  requestAnimationFrame(frame);
}

const demoName = new URLSearchParams(location.search).get("demo");
if (!applyDemo(demoName)) {
  startScene(0);
  showOverlay(
    "Prism Atlas — Twin Worlds Hunt",
    `Six painted worlds, each with an altered twin. ` +
    `<b>Click the differences</b> on either picture — markers ring them on both, ` +
    `and the big <b>LEFT</b> counter tracks what remains.\n` +
    `Hints, a magnifier lens, streak bonuses and par-time bonuses reward a sharp eye. ` +
    `Solve the <b>Alpine Observatory</b> to unlock the reef, the oasis, orbit, the shadow theatre and the clockwork aviary.`,
    "",
    [
      { label: "▶ Start hunting", primary: true, action: hideOverlay },
      { label: "How to play", action: showHelp },
    ]);
}
requestAnimationFrame(frame);

// Small public handle for the maker's own headless tests.
window.PrismAtlas = {
  state: () => ({
    scene: scene().id,
    sceneIndex: state.sceneIndex,
    found: [...state.found],
    left: scene().differences.length - state.found.size,
    score: state.score,
    streak: state.streak,
    hintsLeft: state.hintsLeft,
    wrong: state.wrong,
    paused: state.paused,
    lensOn: state.lensOn,
    overlayOpen: state.overlayOpen,
    unlocked: state.unlocked,
    completed: [...state.completed],
    differences: scene().differences.map((d) => ({ id: d.id, x: d.x, y: d.y })),
  }),
  guess,
  startScene,
};
