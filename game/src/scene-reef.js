// scene-reef.js — Postcard 2: Coral Reef Cove, a sunlit lagoon floor.
// paintReef(ctx, changed, t) draws the plain picture; ids in `changed`
// switch single details, and REEF_DIFFS says where each switch lives.
import {
  disc, ellipse, fillRound, glowDisc, poly, ring, seededRandom, softShadow,
  sparkle, star, strokePath, curve, verticalGradient, PANEL_W, PANEL_H,
} from "./paint-kit.js";

export const REEF_DIFFS = [
  { id: "fish-leader", x: 148, y: 138, r: 44, clue: "the lead fish changed coats" },
  { id: "turtle-spot", x: 318, y: 196, r: 50, clue: "the turtle grew a new spot" },
  { id: "jelly-colour", x: 484, y: 146, r: 46, clue: "the jellyfish blushed" },
  { id: "big-bubble", x: 72, y: 272, r: 40, clue: "the biggest bubble popped" },
  { id: "seahorse-turn", x: 522, y: 338, r: 42, clue: "the seahorse turned around" },
  { id: "pearl-missing", x: 118, y: 478, r: 44, clue: "the clam lost its pearl" },
  { id: "starfish-missing", x: 252, y: 504, r: 40, clue: "a starfish wandered off" },
  { id: "chest-gems", x: 438, y: 462, r: 48, clue: "the chest spilled its gems" },
];

function fish(ctx, x, y, s, body, fin, flip = 1) {
  ellipse(ctx, x, y, 26 * s, 13 * s, body);
  poly(ctx, [[x - 24 * s * flip, y], [x - 40 * s * flip, y - 13 * s], [x - 40 * s * flip, y + 13 * s]], fin);
  poly(ctx, [[x - 2 * s, y - 11 * s], [x + 8 * s, y - 22 * s], [x + 14 * s, y - 9 * s]], fin);
  disc(ctx, x + 15 * s * flip, y - 3 * s, 3.4 * s, "#12303e");
  curve(ctx, x + 6 * s * flip, y - 10 * s, x + 11 * s * flip, y, x + 6 * s * flip, y + 10 * s, fin, 3.5 * s);
}

function coralBranch(ctx, x, y, h, colour, seed) {
  const rnd = seededRandom(seed);
  const branch = (bx, by, len, angle, width, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    strokePath(ctx, [[bx, by], [ex, ey]], colour, width);
    disc(ctx, ex, ey, width * 0.62, colour);
    if (depth === 0) return;
    branch(ex, ey, len * 0.72, angle - 0.42 - rnd() * 0.25, width * 0.72, depth - 1);
    branch(ex, ey, len * 0.68, angle + 0.38 + rnd() * 0.25, width * 0.7, depth - 1);
  };
  branch(x, y, h * 0.42, -Math.PI / 2, 13, 3);
}

function seaweed(ctx, x, baseY, h, colour, t, phase) {
  for (let blade = -1; blade <= 1; blade++) {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      pts.push([x + blade * 11 + Math.sin(t * 1.3 + phase + u * 3.2) * 9 * u, baseY - u * h]);
    }
    strokePath(ctx, pts, colour, 8 - Math.abs(blade) * 2);
  }
}

function bubble(ctx, x, y, r) {
  ctx.globalAlpha = 0.32;
  disc(ctx, x, y, r, "#dff6ff");
  ctx.globalAlpha = 1;
  ring(ctx, x, y, r, "rgba(230,250,255,0.85)", 2);
  disc(ctx, x - r * 0.35, y - r * 0.35, Math.max(2, r * 0.22), "rgba(255,255,255,0.9)");
}

export function paintReef(ctx, changed, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, PANEL_H, [
    [0, "#7fd8e8"], [0.35, "#2e9db8"], [0.75, "#166b8c"], [1, "#0d4d6e"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // sun rays slanting through the water
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[40 + i * 105, 0], [95 + i * 105, 0], [30 + i * 105, 430], [-25 + i * 105, 430]], "#fff8d6");
  }
  ctx.globalAlpha = 1;
  glowDisc(ctx, 120, 40, 130, "rgba(255,248,200,0.75)", "rgba(255,240,180,0.18)");
  // distant reef silhouettes
  ctx.fillStyle = "#1a6d8c";
  ctx.beginPath();
  ctx.moveTo(0, 430);
  for (const [x, y] of [[70, 380], [150, 420], [250, 368], [360, 416], [470, 376], [596, 424]]) ctx.lineTo(x, y);
  ctx.lineTo(596, 560); ctx.lineTo(0, 560); ctx.closePath(); ctx.fill();

  // a school of fish, led by one show-off
  const leader = changed.has("fish-leader") ? "#9b5de5" : "#ffcf4d";
  fish(ctx, 148, 138, 1.15, leader, "#f2851d");
  fish(ctx, 96, 178, 0.85, "#ff8fa3", "#e23e57");
  fish(ctx, 205, 182, 0.8, "#4dd0c4", "#1f8a80");
  fish(ctx, 70, 104, 0.65, "#ffb35c", "#e07b39");
  fish(ctx, 238, 104, 0.6, "#ff8fa3", "#e23e57");
  fish(ctx, 420, 268, 0.75, "#ffd166", "#f2851d", -1);
  fish(ctx, 468, 300, 0.6, "#4dd0c4", "#1f8a80", -1);
  fish(ctx, 180, 300, 0.7, "#ff9f6e", "#e23e57");

  // the turtle, paddling across the middle
  const bob = Math.sin(t * 1.4) * 5;
  softShadow(ctx, 318, 470, 90, 12, 0.18);
  ellipse(ctx, 252, 222 + bob, 30, 13, "#3d9970", 0.7);
  ellipse(ctx, 382, 222 + bob, 30, 13, "#3d9970", -0.7);
  ellipse(ctx, 262, 160 + bob, 26, 11, "#57b47e", -0.6);
  ellipse(ctx, 376, 160 + bob, 26, 11, "#57b47e", 0.6);
  ellipse(ctx, 318, 196 + bob, 74, 52, "#2e7d5b");
  ellipse(ctx, 318, 190 + bob, 62, 42, "#57b47e");
  for (const [sx, sy, sr] of [[292, 176, 15], [330, 168, 12], [300, 208, 13], [344, 202, 11], [318, 190, 14]]) {
    poly(ctx, [[sx - sr, sy], [sx - sr / 2, sy - sr * 0.8], [sx + sr / 2, sy - sr * 0.8],
      [sx + sr, sy], [sx + sr / 2, sy + sr * 0.8], [sx - sr / 2, sy + sr * 0.8]], "#2e7d5b");
  }
  if (changed.has("turtle-spot")) star(ctx, 318, 196 + bob, 17, "#ffd166");
  disc(ctx, 402, 182 + bob, 19, "#57b47e");
  disc(ctx, 408, 177 + bob, 3.6, "#12303e");
  curve(ctx, 410, 190 + bob, 416, 194 + bob, 422, 189 + bob, "#2e7d5b", 3);
  disc(ctx, 398, 190 + bob, 5, "rgba(255,150,150,0.55)");

  // jellyfish drifting at top right
  const jy = 146 + Math.sin(t * 1.1 + 2) * 7;
  const jelly = changed.has("jelly-colour") ? "#ff7b9c" : "#b8a6ff";
  const jellyDark = changed.has("jelly-colour") ? "#e23e6e" : "#7c5cd6";
  glowDisc(ctx, 484, jy, 66, "rgba(220,200,255,0.5)", "rgba(180,150,255,0.15)");
  ctx.beginPath();
  ctx.arc(484, jy, 42, Math.PI, 0);
  ctx.quadraticCurveTo(484, jy + 26, 442, jy);
  ctx.closePath();
  ctx.fillStyle = jelly; ctx.globalAlpha = 0.88; ctx.fill(); ctx.globalAlpha = 1;
  ellipse(ctx, 468, jy - 18, 13, 8, "rgba(255,255,255,0.5)", -0.5);
  for (let i = 0; i < 6; i++) {
    const tx = 452 + i * 13;
    const pts = [];
    for (let j = 0; j <= 5; j++) pts.push([tx + Math.sin(t * 2 + i + j * 1.4) * 5, jy + 8 + j * 17]);
    strokePath(ctx, pts, jellyDark, 5);
  }
  disc(ctx, 472, jy - 6, 3.4, "#2c1e4d"); disc(ctx, 496, jy - 6, 3.4, "#2c1e4d");
  curve(ctx, 476, jy + 3, 484, jy + 8, 492, jy + 3, "#2c1e4d", 3);

  // bubbles rising on the left
  bubble(ctx, 52, 330, 9); bubble(ctx, 84, 318, 6); bubble(ctx, 60, 222, 7);
  bubble(ctx, 96, 238, 5); bubble(ctx, 44, 176, 5.5);
  if (!changed.has("big-bubble")) bubble(ctx, 72, 272, 19);
  bubble(ctx, 540, 220, 7); bubble(ctx, 562, 258, 5); bubble(ctx, 528, 180, 5);

  // sandy floor
  ctx.fillStyle = verticalGradient(ctx, 452, PANEL_H, [[0, "#f2d492"], [1, "#dfae62"]]);
  ctx.beginPath();
  ctx.moveTo(0, 486);
  ctx.quadraticCurveTo(150, 452, 300, 478);
  ctx.quadraticCurveTo(460, 504, 596, 472);
  ctx.lineTo(596, 560); ctx.lineTo(0, 560); ctx.closePath(); ctx.fill();
  const rnd = seededRandom(7);
  for (let i = 0; i < 60; i++) disc(ctx, rnd() * PANEL_W, 486 + rnd() * 66, 1.8, "rgba(160,110,50,0.5)");

  // rocks, coral gardens and seaweed
  ellipse(ctx, 60, 478, 74, 34, "#5d7d8c"); ellipse(ctx, 52, 462, 48, 26, "#7496a8");
  ellipse(ctx, 545, 486, 70, 32, "#5d7d8c"); ellipse(ctx, 552, 470, 44, 24, "#7496a8");
  coralBranch(ctx, 44, 486, 150, "#ff7b6b", 11);
  coralBranch(ctx, 96, 496, 104, "#ffb35c", 23);
  coralBranch(ctx, 556, 492, 142, "#ff8fa3", 31);
  coralBranch(ctx, 500, 502, 92, "#c77dff", 47);
  seaweed(ctx, 160, 512, 118, "#2e9e6b", t, 0.5);
  seaweed(ctx, 352, 518, 96, "#35b57a", t, 2.2);
  seaweed(ctx, 452, 512, 74, "#2e9e6b", t, 4.1);
  // anemone with waving tips
  for (let i = 0; i < 9; i++) {
    const ax = 196 + (i - 4) * 8;
    curve(ctx, ax, 500, ax + Math.sin(t * 2.4 + i) * 6, 476, ax + Math.sin(t * 2.4 + i + 1) * 9, 458, "#ff6b9d", 6);
    disc(ctx, ax + Math.sin(t * 2.4 + i + 1) * 9, 458, 4.5, "#ffd6e7");
  }
  ellipse(ctx, 196, 504, 42, 13, "#c94f7c");

  // clam with (or without) its pearl
  softShadow(ctx, 118, 516, 52, 10, 0.25);
  ctx.beginPath(); ctx.arc(118, 492, 44, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath();
  ctx.fillStyle = "#9b5de5"; ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.15 + i * 0.18);
    strokePath(ctx, [[118, 492], [118 + Math.cos(a) * 42, 492 + Math.sin(a) * 42]], "#7c3fc9", 4);
  }
  ellipse(ctx, 118, 496, 46, 17, "#c77dff");
  ellipse(ctx, 118, 492, 38, 12, "#e9d5ff");
  if (!changed.has("pearl-missing")) {
    glowDisc(ctx, 118, 478, 30, "rgba(255,250,235,0.95)", "rgba(255,230,200,0.3)");
    disc(ctx, 118, 478, 14, "#fff8ec");
    disc(ctx, 112, 472, 4.5, "#ffffff");
  }

  // starfish and shells scattered on the sand
  if (!changed.has("starfish-missing")) {
    star(ctx, 252, 504, 27, "#ff8c42", 5, 0.52, -Math.PI / 2 + 0.3);
    star(ctx, 252, 504, 15, "#ffb35c", 5, 0.52, -Math.PI / 2 + 0.3);
    disc(ctx, 252, 504, 4, "#e07b39");
  }
  star(ctx, 330, 528, 18, "#ff6b9d", 5, 0.52, 0.4);
  for (const [sx, sy, sc] of [[300, 492, "#ffd6e7"], [486, 528, "#fff3c9"], [170, 534, "#ffc9a3"]]) {
    ctx.beginPath(); ctx.arc(sx, sy, 13, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = sc; ctx.fill();
    for (let i = -2; i <= 2; i++) strokePath(ctx, [[sx, sy], [sx + i * 6, sy - 11]], "rgba(180,120,90,0.6)", 2);
  }

  // treasure chest, lid ajar
  softShadow(ctx, 438, 516, 66, 11, 0.3);
  fillRound(ctx, 386, 462, 104, 52, 8, "#8a5a33");
  for (let i = 0; i < 3; i++) fillRound(ctx, 386, 476 + i * 15, 104, 5, 2, "#6f4525");
  fillRound(ctx, 428, 462, 20, 52, 4, "#5d3a1e");
  ctx.save();
  ctx.translate(386, 464); ctx.rotate(-0.5);
  fillRound(ctx, 0, -30, 104, 32, 12, "#a06a3a");
  fillRound(ctx, 42, -30, 20, 32, 4, "#5d3a1e");
  ctx.restore();
  if (changed.has("chest-gems")) {
    for (const [gx, gy, gc] of [[404, 456, "#ff476f"], [428, 448, "#4dd0c4"], [452, 454, "#ffd166"], [472, 460, "#c77dff"], [416, 464, "#7fe0d4"]]) {
      poly(ctx, [[gx, gy - 11], [gx + 9, gy], [gx, gy + 11], [gx - 9, gy]], gc);
      sparkle(ctx, gx + 10, gy - 12, 7, "#ffffff");
    }
  } else {
    for (let i = 0; i < 7; i++) disc(ctx, 402 + i * 12, 458 - (i % 2) * 5, 8, "#ffd166");
  }
  fillRound(ctx, 430, 478, 16, 20, 4, "#ffd166");
  disc(ctx, 438, 486, 4, "#8a5a33");

  // seahorse hovering by the right coral, facing one way or the other
  const flip = changed.has("seahorse-turn") ? -1 : 1;
  ctx.save();
  ctx.translate(522, 338 + Math.sin(t * 1.8) * 4);
  ctx.scale(flip, 1);
  curve(ctx, -6, 44, -34, 30, -22, 4, "#f2a541", 11);
  curve(ctx, 0, 48, 14, 18, 2, -16, "#ffb35c", 17);
  ellipse(ctx, 6, 8, 15, 24, "#ffcf6e", 0.25);
  for (let i = 0; i < 4; i++) curve(ctx, -8, 26 - i * 15, 4, 30 - i * 15, 16, 24 - i * 15, "#e07b39", 3.5);
  disc(ctx, 8, -34, 15, "#ffb35c");
  fillRound(ctx, 18, -40, 24, 10, 5, "#f2a541");
  disc(ctx, 44, -35, 5.5, "#e07b39");
  disc(ctx, 10, -38, 3.6, "#12303e");
  star(ctx, -2, -52, 11, "#f2851d", 5, 0.5);
  ellipse(ctx, -14, -8, 13, 7, "rgba(255,220,150,0.85)", -0.7);
  ctx.restore();

  // old anchor half-buried on the left
  strokePath(ctx, [[318, 452], [318, 512]], "#546e7a", 9);
  ring(ctx, 318, 442, 11, "#546e7a", 6);
  strokePath(ctx, [[292, 466], [344, 466]], "#546e7a", 8);
  curve(ctx, 282, 492, 292, 524, 318, 520, "#546e7a", 9);
  curve(ctx, 354, 492, 344, 524, 318, 520, "#546e7a", 9);
  poly(ctx, [[282, 492], [268, 506], [292, 510]], "#546e7a");
  poly(ctx, [[354, 492], [368, 506], [344, 510]], "#546e7a");
  sparkle(ctx, 250, 250, 8, "rgba(255,255,255,0.85)");
  sparkle(ctx, 96, 392, 7, "rgba(255,255,255,0.7)");
}
