// render.js — every pixel of Twin Postcards: header, twin panels, markers,
// menu postcards and end-of-card overlays. Layout constants live here so
// input.js hit-tests exactly what is drawn.
import {
  disc, ellipse, fillRound, label, PANEL_H, PANEL_W, ring, roundedRect,
  softShadow, sparkle, star, strokePath,
} from "./paint-kit.js";
import { LEVELS, NO_CHANGES, changedSet } from "./levels.js";
import { currentLevel, formatClock, remaining, starRating } from "./game-state.js";
import { isMuted } from "./sound.js";

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANELS = [
  { x: 28, y: 112 },
  { x: 656, y: 112 },
];

const INK = "#fdf6e3";
const INK_DIM = "#c9bfe8";
const GOLD = "#ffd166";
const FOUND = "#37e08b";

export function footerButtons(game) {
  const defs = [
    { id: "hint", label: `HINT ×${game.hintsLeft}  (H)`, w: 150 },
    { id: "pause", label: game.paused ? "RESUME (P)" : "PAUSE (P)", w: 140 },
    { id: "restart", label: "RESTART (R)", w: 150 },
    { id: "menu", label: "POSTCARDS", w: 140 },
    { id: "mute", label: isMuted() ? "SOUND OFF (M)" : "SOUND ON (M)", w: 160 },
  ];
  let x = VIEW_W - 28;
  const buttons = [];
  for (let i = defs.length - 1; i >= 0; i--) {
    x -= defs[i].w;
    buttons.unshift({ ...defs[i], x, y: 726, h: 48 });
    x -= 12;
  }
  return buttons;
}

export function menuCards() {
  return LEVELS.map((level, i) => ({ level, index: i, x: 44 + i * 306, y: 216, w: 286, h: 408 }));
}

export function overlayButtons(game) {
  if (game.screen === "complete") {
    const last = game.levelIndex === LEVELS.length - 1;
    return [
      { id: last ? "menu" : "next", label: last ? "BACK TO POSTCARDS" : "NEXT POSTCARD  (N)", x: 470, y: 512, w: 340, h: 56 },
      { id: "restart", label: "REPLAY THIS CARD", x: 520, y: 580, w: 240, h: 44 },
    ];
  }
  if (game.screen === "timeup") {
    return [
      { id: "restart", label: "TRY AGAIN  (R)", x: 490, y: 512, w: 300, h: 56 },
      { id: "menu", label: "BACK TO POSTCARDS", x: 520, y: 580, w: 240, h: 44 },
    ];
  }
  return [];
}

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, "#2b2350");
  g.addColorStop(0.6, "#1d1742");
  g.addColorStop(1, "#130e30");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % VIEW_W;
    const y = (i * 97) % VIEW_H;
    ctx.globalAlpha = 0.14 + (i % 5) * 0.05;
    disc(ctx, x, y, 1.6, "#fff6d8");
  }
  ctx.globalAlpha = 1;
}

function button(ctx, b, primary = false) {
  softShadow(ctx, b.x + b.w / 2, b.y + b.h + 3, b.w / 2, 7, 0.35);
  fillRound(ctx, b.x, b.y, b.w, b.h, 14, primary ? "#e8a13c" : "#3a3170");
  roundedRect(ctx, b.x, b.y, b.w, b.h, 14);
  ctx.strokeStyle = primary ? "#ffd166" : "#6a5fb8";
  ctx.lineWidth = 2;
  ctx.stroke();
  label(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, primary ? 21 : 17, primary ? "#2b1a08" : INK);
}

function header(ctx, game) {
  const level = currentLevel(game);
  label(ctx, "TWIN POSTCARDS", 30, 34, 31, INK, "left");
  label(ctx, "spot the difference", 31, 62, 17, GOLD, "left", "italic");
  label(ctx, level.place, 30, 88, 16, INK_DIM, "left", "normal");

  // the big remaining counter, readable even shrunk to a thumbnail
  const left = remaining(game);
  const total = level.diffs.length;
  fillRound(ctx, 452, 14, 376, 84, 20, "#171233");
  roundedRect(ctx, 452, 14, 376, 84, 20);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  label(ctx, left === 0 ? "ALL FOUND!" : `${left} LEFT`, 640, 44, 46, left === 0 ? FOUND : GOLD);
  label(ctx, `${game.found.size} of ${total} differences found`, 640, 80, 18, INK);

  // timer with a draining bar, then score
  const urgent = game.timeLeft <= 30 && game.screen === "playing";
  label(ctx, `TIME  ${formatClock(game.timeLeft)}`, 1250, 34, 30, urgent ? "#ff7b6b" : INK, "right");
  fillRound(ctx, 1010, 52, 240, 12, 6, "#171233");
  const frac = Math.max(0, Math.min(1, game.timeLeft / level.seconds));
  if (frac > 0) fillRound(ctx, 1010, 52, 240 * frac, 12, 6, urgent ? "#ff7b6b" : "#4dd0c4");
  label(ctx, `SCORE  ${game.score}`, 1250, 86, 22, GOLD, "right");
  if (game.streak >= 2) label(ctx, `streak ×${game.streak}`, 1010, 86, 17, "#ff8fa3", "left", "italic");
}

function drawPanel(ctx, game, panelIndex, t, now) {
  const level = currentLevel(game);
  const { x, y } = PANELS[panelIndex];
  softShadow(ctx, x + PANEL_W / 2, y + PANEL_H + 14, PANEL_W / 2, 16, 0.45);
  fillRound(ctx, x - 7, y - 7, PANEL_W + 14, PANEL_H + 14, 20, "#fdf6e3");
  ctx.save();
  roundedRect(ctx, x, y, PANEL_W, PANEL_H, 14);
  ctx.clip();
  ctx.translate(x, y);
  level.paint(ctx, panelIndex === 0 ? NO_CHANGES : changedSet(level), t);

  // markers on every difference found so far, mirrored on both pictures
  for (const d of level.diffs) {
    if (!game.found.has(d.id)) continue;
    const pulse = Math.max(0, 1 - (now - game.lastFoundAt) * 1.6);
    ring(ctx, d.x, d.y, d.r * 0.78 + pulse * 10, "rgba(255,255,255,0.95)", 7);
    ring(ctx, d.x, d.y, d.r * 0.78 + pulse * 10, FOUND, 4);
    disc(ctx, d.x + d.r * 0.55, d.y - d.r * 0.55, 13, FOUND);
    ring(ctx, d.x + d.r * 0.55, d.y - d.r * 0.55, 13, "#ffffff", 2.5);
    strokePath(ctx, [[d.x + d.r * 0.55 - 6, d.y - d.r * 0.55],
      [d.x + d.r * 0.55 - 1.5, d.y - d.r * 0.55 + 5],
      [d.x + d.r * 0.55 + 7, d.y - d.r * 0.55 - 6]], "#0d3b26", 3.5);
  }
  // a hint throbs around one unfound difference
  if (game.hintId && game.screen === "playing") {
    const d = level.diffs.find((v) => v.id === game.hintId);
    if (d) {
      const wave = 0.5 + 0.5 * Math.sin(now * 7);
      ring(ctx, d.x, d.y, d.r * (0.85 + wave * 0.35), "rgba(255,209,102,0.95)", 5);
      ring(ctx, d.x, d.y, d.r * (0.6 + wave * 0.2), "rgba(255,255,255,0.8)", 3);
      sparkle(ctx, d.x, d.y - d.r - 8, 11, GOLD);
    }
  }
  // wrong guesses flash a red cross where the click landed
  for (const m of game.wrongMarks) {
    const a = Math.max(0, Math.min(1, (m.until - now) / 0.9));
    ctx.globalAlpha = a;
    ring(ctx, m.x, m.y, 24, "#ff4757", 5);
    strokePath(ctx, [[m.x - 13, m.y - 13], [m.x + 13, m.y + 13]], "#ff4757", 6);
    strokePath(ctx, [[m.x + 13, m.y - 13], [m.x - 13, m.y + 13]], "#ff4757", 6);
    ctx.globalAlpha = 1;
  }
  // magnifier ring under the mouse, crosshair ring for the keyboard
  const focus = game.reticle.keyboard
    ? (game.reticle.panel === panelIndex ? game.reticle : null)
    : (game.hover && game.hover.panel === panelIndex ? game.hover : null);
  if (focus && game.screen === "playing" && !game.paused) {
    ring(ctx, focus.x, focus.y, 30, "rgba(255,255,255,0.9)", 3);
    ring(ctx, focus.x, focus.y, 30, "rgba(43,35,80,0.55)", 1.5);
    disc(ctx, focus.x, focus.y, 3, "rgba(255,255,255,0.95)");
    if (game.reticle.keyboard) {
      for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        strokePath(ctx, [[focus.x + dx * 34, focus.y + dy * 34],
          [focus.x + dx * 46, focus.y + dy * 46]], GOLD, 4);
      }
    }
  }
  ctx.restore();

  // postcard caption chip
  const chip = panelIndex === 0 ? "ORIGINAL" : "THE TWIN";
  fillRound(ctx, x + 14, y + 14, 128, 32, 16, "rgba(23,18,51,0.82)");
  label(ctx, chip, x + 78, y + 31, 16, INK);
}

function footer(ctx, game, now) {
  const level = currentLevel(game);
  // progress dots, one per difference
  const dotsW = level.diffs.length * 34;
  let dx = 640 - dotsW / 2 + 12;
  for (const d of level.diffs) {
    const got = game.found.has(d.id);
    disc(ctx, dx, 706, 11, got ? FOUND : "#3a3170");
    ring(ctx, dx, 706, 11, got ? "#ffffff" : "#6a5fb8", 2);
    if (got) {
      strokePath(ctx, [[dx - 5, 706], [dx - 1, 711], [dx + 6, 700]], "#0d3b26", 3);
    } else {
      label(ctx, "?", dx, 707, 14, INK_DIM);
    }
    dx += 34;
  }
  const message = now < game.messageUntil ? game.message : level.tagline;
  label(ctx, message, 30, 706, 19, INK, "left", "italic");
  label(ctx, "Click either picture · Arrows + Enter · H hint", 30, 750, 16, INK_DIM, "left", "normal");
  for (const b of footerButtons(game)) {
    const dim = b.id === "hint" && game.hintsLeft <= 0;
    ctx.globalAlpha = dim ? 0.45 : 1;
    button(ctx, b, b.id === "hint" && !dim);
    ctx.globalAlpha = 1;
  }
}

function overlayCard(ctx, game) {
  ctx.fillStyle = "rgba(13,10,36,0.34)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  fillRound(ctx, 390, 268, 500, 372, 26, "#fdf6e3");
  roundedRect(ctx, 390, 268, 500, 372, 26);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  const level = currentLevel(game);
  if (game.screen === "complete") {
    label(ctx, game.finishedAll ? "EVERY POSTCARD SOLVED!" : "POSTCARD COMPLETE!", 640, 318, 36, "#2b2350");
    const stars = starRating(game);
    for (let i = 0; i < 3; i++) {
      star(ctx, 576 + i * 64, 378, 30, i < stars ? "#ffb300" : "#d8cfc0");
      if (i < stars) star(ctx, 576 + i * 64, 378, 30, "rgba(255,255,255,0.25)", 5, 0.45, -Math.PI / 2 + 0.2);
    }
    label(ctx, `${level.name} · ${level.diffs.length} of ${level.diffs.length} found`, 640, 428, 21, "#5d548a");
    label(ctx, `Card score ${game.levelScore}   ·   Mistakes ${game.mistakes}   ·   Hints ${game.hintsUsed}`, 640, 460, 19, "#5d548a", "center", "normal");
    label(ctx, `Time to spare ${formatClock(game.timeLeft)}`, 640, 488, 19, "#5d548a", "center", "normal");
  } else {
    label(ctx, "TIME'S UP!", 640, 330, 42, "#2b2350");
    label(ctx, `${remaining(game)} difference${remaining(game) === 1 ? "" : "s"} stayed hidden`, 640, 392, 24, "#c92a42");
    label(ctx, `${level.name} · ${game.found.size} of ${level.diffs.length} found`, 640, 434, 21, "#5d548a");
    label(ctx, `Card score ${game.levelScore}   ·   Mistakes ${game.mistakes}`, 640, 466, 19, "#5d548a", "center", "normal");
  }
  overlayButtons(game).forEach((b, i) => button(ctx, b, i === 0));
}

function pausedVeil(ctx) {
  ctx.fillStyle = "rgba(13,10,36,0.62)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  label(ctx, "PAUSED", 640, 368, 64, INK);
  label(ctx, "Press P or RESUME to keep hunting", 640, 424, 22, INK_DIM, "center", "normal");
}

function menu(ctx, game, t) {
  label(ctx, "TWIN POSTCARDS", 640, 84, 68, INK);
  label(ctx, "Two pictures. A handful of quiet changes. Can you spot them all?", 640, 134, 24, GOLD, "center", "italic");
  label(ctx, "Pick a postcard — click a difference on either picture, or hunt with the arrow keys and Enter.", 640, 172, 19, INK_DIM, "center", "normal");
  for (const card of menuCards()) {
    const { level, x, y, w, h } = card;
    softShadow(ctx, x + w / 2, y + h + 12, w / 2, 14, 0.45);
    fillRound(ctx, x, y, w, h, 20, "#fdf6e3");
    ctx.save();
    roundedRect(ctx, x + 12, y + 12, w - 24, 246, 12);
    ctx.clip();
    ctx.translate(x + 12, y + 12);
    ctx.scale((w - 24) / PANEL_W, 246 / PANEL_H);
    level.paint(ctx, NO_CHANGES, t);
    ctx.restore();
    fillRound(ctx, x + 12, y + 12, 104, 30, 15, "rgba(23,18,51,0.82)");
    label(ctx, `CARD ${card.index + 1}`, x + 64, y + 28, 15, INK);
    label(ctx, level.name, x + w / 2, y + 292, 23, "#2b2350");
    label(ctx, `${level.diffs.length} differences · ${formatClock(level.seconds)} · ${level.hints} hints`, x + w / 2, y + 322, 17, "#8a5a1e");
    // tagline wrapped by hand into two short lines
    const words = level.tagline.split(" ");
    let line1 = "";
    let line2 = "";
    for (const word of words) {
      if ((line1 + " " + word).trim().length <= 30 && !line2) line1 = (line1 + " " + word).trim();
      else line2 = (line2 + " " + word).trim();
    }
    label(ctx, line1, x + w / 2, y + 350, 15.5, "#5d548a", "center", "italic");
    if (line2) label(ctx, line2, x + w / 2, y + 372, 15.5, "#5d548a", "center", "italic");
    label(ctx, `press ${card.index + 1}`, x + w / 2, y + h - 16, 14, "#a89cc9", "center", "normal");
  }
  label(ctx, `Total score ${game.score}   ·   Wrong click −25 and −5s   ·   Hint −40   ·   Streaks pay extra`, 640, 676, 19, INK_DIM, "center", "normal");
  label(ctx, "Mouse or keyboard · sound with M · pause with P", 640, 710, 17, "#8f83c4", "center", "normal");
}

export function render(ctx, game, t, now) {
  backdrop(ctx);
  if (game.screen === "menu") {
    menu(ctx, game, t);
    return;
  }
  header(ctx, game);
  drawPanel(ctx, game, 0, t, now);
  drawPanel(ctx, game, 1, t, now);
  // a small "vs" seal between the twins
  disc(ctx, 640, 392, 25, "#e8a13c");
  ring(ctx, 640, 392, 25, "#fdf6e3", 3.5);
  label(ctx, "vs", 640, 393, 21, "#2b1a08", "center", "bold", "Georgia, serif");
  footer(ctx, game, now);
  if (game.screen === "complete" || game.screen === "timeup") overlayCard(ctx, game);
  if (game.paused && game.screen === "playing") pausedVeil(ctx);
  ellipse(ctx, 640, 800, 700, 26, "rgba(0,0,0,0.25)");
}
