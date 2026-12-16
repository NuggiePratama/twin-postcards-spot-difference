// scene-garden.js — Postcard 4: The Botanical Glasshouse in late-morning sun.
// paintGarden(ctx, changed, t) draws the plain picture; ids in `changed`
// switch single details, and GARDEN_DIFFS says where each switch lives.
import {
  disc, ellipse, fillRound, glowDisc, leafyTree, poly, ring, seededRandom,
  softShadow, sparkle, star, strokePath, curve, verticalGradient, PANEL_W, PANEL_H,
} from "./paint-kit.js";

export const GARDEN_DIFFS = [
  { id: "butterfly-extra", x: 174, y: 172, r: 54, clue: "a second butterfly arrived" },
  { id: "basket-missing", x: 468, y: 168, r: 42, clue: "a hanging basket vanished" },
  { id: "birdhouse-bird", x: 86, y: 302, r: 42, clue: "the birdhouse gained a tenant" },
  { id: "sunflower-head", x: 524, y: 296, r: 44, clue: "a sunflower lost its head" },
  { id: "fountain-duck", x: 298, y: 424, r: 42, clue: "a duck claimed the fountain" },
  { id: "bench-cushion", x: 470, y: 466, r: 44, clue: "the bench cushion changed" },
  { id: "flower-patch", x: 118, y: 478, r: 46, clue: "the flower bed changed colour" },
  { id: "frog-missing", x: 402, y: 504, r: 40, clue: "the frog hopped off" },
  { id: "can-colour", x: 196, y: 520, r: 42, clue: "the watering can was repainted" },
  { id: "snail-shell", x: 324, y: 532, r: 38, clue: "the snail repainted its shell" },
];

function butterfly(ctx, x, y, wing, spot, t, phase) {
  const flap = 0.55 + 0.45 * Math.abs(Math.sin(t * 7 + phase));
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2.2 + phase) * 5);
  for (const side of [-1, 1]) {
    ellipse(ctx, side * 17 * flap, -9, 18 * flap, 12, wing, side * -0.55);
    ellipse(ctx, side * 14 * flap, 9, 14 * flap, 9.5, wing, side * 0.5);
    disc(ctx, side * 19 * flap, -10, 4.5, spot);
    disc(ctx, side * 13 * flap, 9, 3.4, spot);
  }
  ellipse(ctx, 0, 0, 5, 17, "#3a2b4d");
  disc(ctx, 0, -18, 6, "#3a2b4d");
  curve(ctx, -2, -22, -12, -34, -19, -33, "#3a2b4d", 2.5);
  curve(ctx, 2, -22, 12, -34, 19, -33, "#3a2b4d", 2.5);
  disc(ctx, -19, -33, 3, spot); disc(ctx, 19, -33, 3, spot);
  ctx.restore();
}

function sunflower(ctx, x, baseY, h, withHead = true) {
  curve(ctx, x, baseY, x + 8, baseY - h * 0.55, x, baseY - h, "#2e7d32", 7);
  ellipse(ctx, x - 20, baseY - h * 0.42, 22, 10, "#43a047", -0.55);
  ellipse(ctx, x + 22, baseY - h * 0.62, 22, 10, "#388e3c", 0.55);
  if (!withHead) return;
  const hy = baseY - h;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 27, hy + Math.sin(a) * 27, 15, 7.5, i % 2 ? "#ffb300" : "#ffc93c", a);
  }
  disc(ctx, x, hy, 24, "#6d4c2f");
  disc(ctx, x, hy, 18, "#8a5a33");
  const rnd = seededRandom(x * 10 + h);
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = rnd() * 15;
    disc(ctx, x + Math.cos(a) * rr, hy + Math.sin(a) * rr, 2.1, "#5d3a1e");
  }
}

function flowerBed(ctx, x, y, w, colours, seed) {
  ellipse(ctx, x + w / 2, y + 26, w / 2, 30, "#5d4037");
  ellipse(ctx, x + w / 2, y + 20, w / 2 - 8, 25, "#795548");
  const rnd = seededRandom(seed);
  for (let i = 0; i < 46; i++) {
    const fx = x + 12 + rnd() * (w - 24);
    const fy = y + rnd() * 42;
    ellipse(ctx, fx, fy + 8, 11, 6, i % 2 ? "#43a047" : "#2e7d32", rnd() - 0.5);
    const c = colours[i % colours.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      disc(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5.2, c);
    }
    disc(ctx, fx, fy, 3.6, "#fff3c9");
  }
}

function hangingBasket(ctx, x, y, flowers) {
  strokePath(ctx, [[x, 0], [x, y - 26]], "#5d7a52", 3);
  strokePath(ctx, [[x, y - 26], [x - 30, y + 4]], "#5d7a52", 2.5);
  strokePath(ctx, [[x, y - 26], [x + 30, y + 4]], "#5d7a52", 2.5);
  poly(ctx, [[x - 36, y], [x + 36, y], [x + 24, y + 30], [x - 24, y + 30]], "#a85b2a");
  fillRound(ctx, x - 38, y - 6, 76, 12, 5, "#c46a33");
  for (let i = 0; i < 9; i++) {
    const fx = x - 30 + i * 7.5;
    disc(ctx, fx, y - 12 - (i % 3) * 5, 9, i % 2 ? "#43a047" : "#2e7d32");
    disc(ctx, fx + 3, y - 16 - (i % 3) * 5, 5.5, flowers[i % flowers.length]);
  }
  for (const dx of [-26, 0, 26]) {
    curve(ctx, x + dx, y + 26, x + dx * 1.2, y + 52, x + dx * 0.8, y + 74, "#43a047", 4);
    disc(ctx, x + dx * 0.8, y + 76, 5, flowers[0]);
  }
}

export function paintGarden(ctx, changed, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 400, [
    [0, "#bfe8f5"], [0.55, "#dff3e4"], [1, "#f7ecd2"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  glowDisc(ctx, 520, 64, 96, "rgba(255,236,170,0.95)", "rgba(255,214,120,0.25)");
  disc(ctx, 520, 64, 34, "#ffd93c");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.05;
    strokePath(ctx, [[520 + Math.cos(a) * 44, 64 + Math.sin(a) * 44],
      [520 + Math.cos(a) * 58, 64 + Math.sin(a) * 58]], "#ffb300", 5);
  }
  // glasshouse arches and panes behind everything
  for (let i = 0; i < 5; i++) {
    const ax = 30 + i * 134;
    ctx.beginPath();
    ctx.moveTo(ax, 430);
    ctx.lineTo(ax, 190);
    ctx.quadraticCurveTo(ax, 60, ax + 62, 44);
    ctx.quadraticCurveTo(ax + 124, 60, ax + 124, 190);
    ctx.lineTo(ax + 124, 430);
    ctx.strokeStyle = "rgba(70,130,120,0.55)";
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  for (const gy of [150, 240, 330]) {
    strokePath(ctx, [[0, gy], [PANEL_W, gy - 14]], "rgba(70,130,120,0.4)", 5);
  }
  // leafy canopy trees inside the glass
  leafyTree(ctx, 64, 430, 240, "#6d4c2f", ["#2e7d32", "#43a047", "#66bb6a"]);
  leafyTree(ctx, 548, 436, 210, "#6d4c2f", ["#388e3c", "#66bb6a", "#43a047"]);
  for (const [ax, ay] of [[40, 262], [88, 226], [64, 300], [528, 268], [566, 300]]) {
    disc(ctx, ax, ay, 7, "#e23e57");
    disc(ctx, ax - 2, ay - 2, 2.2, "#ffb3c1");
  }

  // lawn, path of stepping stones
  ctx.fillStyle = verticalGradient(ctx, 420, PANEL_H, [[0, "#7ec850"], [1, "#4e9b3a"]]);
  ctx.fillRect(0, 420, PANEL_W, PANEL_H - 420);
  const rnd = seededRandom(55);
  for (let i = 0; i < 90; i++) {
    const gx = rnd() * PANEL_W;
    const gy = 428 + rnd() * 124;
    strokePath(ctx, [[gx, gy], [gx - 3, gy - 9], [gx + 1, gy - 13]], "rgba(46,125,50,0.65)", 2.5);
  }
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 298 + Math.sin(i * 1.7) * 14, 548 - i * 24, 34 - i * 3, 11 - i, "#d8cfc0");
    ellipse(ctx, 298 + Math.sin(i * 1.7) * 14, 545 - i * 24, 28 - i * 3, 8 - i * 0.7, "#efe7d8");
  }

  hangingBasket(ctx, 210, 128, ["#ff6b9d", "#ffd166"]);
  if (!changed.has("basket-missing")) hangingBasket(ctx, 468, 146, ["#c77dff", "#ff8fa3"]);
  hangingBasket(ctx, 338, 104, ["#ff8c42", "#fff3c9"]);

  butterfly(ctx, 150, 148, "#ff8c42", "#7a2d4d", t, 0.4);
  if (changed.has("butterfly-extra")) butterfly(ctx, 196, 196, "#4dd0c4", "#12403e", t, 2.6);
  butterfly(ctx, 420, 250, "#c77dff", "#4a2c66", t, 4.2);
  // a bee looping between the beds
  const beeX = 250 + Math.sin(t * 1.6) * 46;
  const beeY = 330 + Math.sin(t * 3.2) * 16;
  ellipse(ctx, beeX, beeY, 14, 10, "#ffd93c", 0.3);
  strokePath(ctx, [[beeX - 3, beeY - 9], [beeX - 1, beeY + 9]], "#3a2b4d", 5);
  strokePath(ctx, [[beeX + 6, beeY - 8], [beeX + 8, beeY + 8]], "#3a2b4d", 5);
  ellipse(ctx, beeX - 2, beeY - 14, 11, 6, "rgba(255,255,255,0.75)", -0.5);
  disc(ctx, beeX + 13, beeY - 2, 2.6, "#3a2b4d");

  // birdhouse on a post, tenant optional
  fillRound(ctx, 82, 330, 9, 104, 4, "#8a5a33");
  fillRound(ctx, 52, 272, 68, 62, 7, "#e8a13c");
  poly(ctx, [[44, 278], [86, 240], [128, 278]], "#c94f4f");
  fillRound(ctx, 44, 272, 84, 10, 4, "#a63d3d");
  disc(ctx, 86, 302, 16, "#5d3a1e");
  ring(ctx, 86, 302, 16, "#a86a1e", 4);
  if (changed.has("birdhouse-bird")) {
    disc(ctx, 86, 300, 12.5, "#3d7dc9");
    ellipse(ctx, 86, 308, 9, 7, "#fdf3e3");
    disc(ctx, 82, 296, 2.4, "#12303e"); disc(ctx, 90, 296, 2.4, "#12303e");
    poly(ctx, [[83, 300], [89, 300], [86, 306]], "#f2a541");
    star(ctx, 86, 284, 7, "#3d7dc9", 5, 0.5);
  }
  strokePath(ctx, [[72, 326], [100, 326]], "#8a5a33", 5);
  disc(ctx, 64, 290, 5, "#ff6b9d"); disc(ctx, 108, 290, 5, "#ff6b9d");

  // rose trellis behind the left bed
  for (let i = 0; i < 4; i++) strokePath(ctx, [[150 + i * 26, 448], [150 + i * 26, 330]], "rgba(120,85,50,0.8)", 5);
  for (let i = 0; i < 4; i++) strokePath(ctx, [[140, 352 + i * 30], [238, 352 + i * 30]], "rgba(120,85,50,0.8)", 5);
  const roseRnd = seededRandom(19);
  for (let i = 0; i < 26; i++) {
    const rx = 146 + roseRnd() * 90;
    const ry = 336 + roseRnd() * 106;
    disc(ctx, rx, ry, 9, i % 2 ? "#43a047" : "#2e7d32");
    if (i % 2 === 0) {
      disc(ctx, rx + 4, ry - 3, 7, i % 4 ? "#e23e57" : "#ff8fa3");
      ring(ctx, rx + 4, ry - 3, 3.6, "#c92a42", 2.4);
    }
  }

  // sunflowers along the right wall
  sunflower(ctx, 470, 452, 118);
  sunflower(ctx, 524, 458, 162, !changed.has("sunflower-head"));
  sunflower(ctx, 566, 450, 96);

  // the fountain: tiered stone, arcs of water, optional duck
  softShadow(ctx, 298, 492, 118, 15, 0.22);
  ellipse(ctx, 298, 478, 112, 26, "#9db4c0");
  ellipse(ctx, 298, 470, 104, 22, "#b8ccd6");
  ellipse(ctx, 298, 468, 92, 18, "#7fd8e8");
  for (let i = 0; i < 6; i++) {
    curve(ctx, 262 + i * 14, 466, 276 + i * 14, 458, 292 + i * 14, 466, "rgba(255,255,255,0.8)", 3);
  }
  fillRound(ctx, 288, 396, 20, 66, 7, "#9db4c0");
  ellipse(ctx, 298, 398, 52, 13, "#b8ccd6");
  ellipse(ctx, 298, 395, 44, 10, "#7fd8e8");
  fillRound(ctx, 293, 356, 10, 36, 4, "#9db4c0");
  disc(ctx, 298, 350, 13, "#b8ccd6");
  star(ctx, 298, 348, 9, "#ffd93c");
  for (const side of [-1, 1]) {
    curve(ctx, 298, 344, 298 + side * 44, 366, 298 + side * 40, 396, "rgba(160,225,245,0.95)", 5);
    curve(ctx, 298, 392, 298 + side * 74, 424, 298 + side * 84, 466, "rgba(160,225,245,0.9)", 5.5);
    for (let i = 0; i < 4; i++) disc(ctx, 298 + side * (62 + i * 8), 440 + i * 8, 3.4, "#c9f0fb");
  }
  if (changed.has("fountain-duck")) {
    ellipse(ctx, 298, 430, 24, 15, "#ffd93c");
    disc(ctx, 318, 416, 12, "#ffd93c");
    poly(ctx, [[328, 416], [344, 420], [328, 426]], "#f2851d");
    disc(ctx, 320, 413, 2.8, "#3a2b4d");
    ellipse(ctx, 292, 428, 13, 8, "#ffb300", -0.3);
    poly(ctx, [[276, 424], [262, 412], [278, 414]], "#ffb300");
  } else {
    for (const [lx, ly] of [[252, 462], [348, 464]]) {
      ellipse(ctx, lx, ly, 20, 8, "#43a047");
      poly(ctx, [[lx, ly], [lx + 18, ly - 6], [lx + 20, ly + 4]], "#7fd8e8");
      disc(ctx, lx - 4, ly - 6, 7, "#ff8fa3");
      disc(ctx, lx - 4, ly - 6, 3, "#fff3c9");
    }
  }

  // bench with a cushion, topiary balls and terracotta pots
  softShadow(ctx, 470, 502, 78, 10, 0.22);
  for (let i = 0; i < 3; i++) fillRound(ctx, 404, 420 + i * 17, 132, 11, 5, "#a06a3a");
  fillRound(ctx, 404, 466, 132, 13, 5, "#8a5a33");
  fillRound(ctx, 412, 456, 116, 14, 7, changed.has("bench-cushion") ? "#2e9db8" : "#e23e57");
  for (let i = 0; i < 4; i++) disc(ctx, 430 + i * 27, 463, 3.4, "rgba(255,255,255,0.65)");
  fillRound(ctx, 410, 479, 10, 24, 4, "#5d3a1e");
  fillRound(ctx, 520, 479, 10, 24, 4, "#5d3a1e");
  fillRound(ctx, 400, 414, 10, 62, 4, "#5d3a1e");
  fillRound(ctx, 530, 414, 10, 62, 4, "#5d3a1e");
  for (const [tx, tr] of [[372, 30], [566, 24]]) {
    poly(ctx, [[tx - 20, 500], [tx + 20, 500], [tx + 14, 532], [tx - 14, 532]], "#b4552d");
    disc(ctx, tx, 500 - tr, tr, "#2e7d32");
    disc(ctx, tx - tr * 0.4, 500 - tr * 1.25, tr * 0.55, "#43a047");
    disc(ctx, tx + tr * 0.45, 500 - tr * 0.8, tr * 0.5, "#388e3c");
  }

  // flower beds front left and right
  const patch = changed.has("flower-patch")
    ? ["#c77dff", "#9b5de5", "#e0aaff"]
    : ["#ff6b9d", "#e23e57", "#ff8fa3"];
  flowerBed(ctx, 22, 452, 192, patch, 31);
  flowerBed(ctx, 404, 500, 172, ["#ffd166", "#ff8c42", "#fff3c9"], 47);

  // frog on a lily pad by the fountain
  ellipse(ctx, 402, 518, 34, 11, "#43a047");
  poly(ctx, [[402, 518], [434, 510], [434, 524]], "#7ec850");
  if (!changed.has("frog-missing")) {
    ellipse(ctx, 402, 504, 19, 13, "#57b47e");
    ellipse(ctx, 402, 510, 13, 8, "#d9f2c9");
    disc(ctx, 392, 492, 7, "#57b47e"); disc(ctx, 412, 492, 7, "#57b47e");
    disc(ctx, 392, 491, 3.2, "#12303e"); disc(ctx, 412, 491, 3.2, "#12303e");
    curve(ctx, 392, 504, 402, 510, 412, 504, "#2e7d32", 3);
    disc(ctx, 386, 502, 4, "rgba(255,150,150,0.6)");
    disc(ctx, 418, 502, 4, "rgba(255,150,150,0.6)");
  }

  // watering can, snail and a tiny beehive
  const can = changed.has("can-colour") ? "#e23e57" : "#2e9db8";
  softShadow(ctx, 196, 544, 44, 8, 0.25);
  fillRound(ctx, 172, 500, 52, 42, 10, can);
  poly(ctx, [[174, 514], [142, 492], [136, 504], [170, 530]], can);
  ellipse(ctx, 138, 498, 11, 7, can, -0.6);
  curve(ctx, 224, 506, 252, 492, 246, 526, can, 8);
  curve(ctx, 180, 500, 198, 482, 216, 500, can, 7);
  disc(ctx, 198, 521, 10, "rgba(255,255,255,0.35)");
  star(ctx, 198, 521, 7, "#fff3c9");
  ellipse(ctx, 324, 540, 26, 10, "#a8d08d");
  disc(ctx, 318, 528, 17, changed.has("snail-shell") ? "#4dd0c4" : "#ff8c42");
  ring(ctx, 318, 528, 11, changed.has("snail-shell") ? "#1f8a80" : "#e07b39", 4);
  ring(ctx, 318, 528, 5.5, changed.has("snail-shell") ? "#1f8a80" : "#e07b39", 3.5);
  disc(ctx, 346, 532, 9, "#c5e1a5");
  strokePath(ctx, [[350, 526], [356, 512]], "#a8d08d", 4);
  strokePath(ctx, [[342, 525], [342, 510]], "#a8d08d", 4);
  disc(ctx, 357, 510, 4, "#3a2b4d"); disc(ctx, 342, 508, 4, "#3a2b4d");
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 96, 524 - i * 15, 30 - i * 5, 11, i % 2 ? "#f2c14e" : "#ffd93c");
  }
  ellipse(ctx, 96, 532, 13, 8, "#8a5a33");
  sparkle(ctx, 262, 210, 8, "rgba(255,246,200,0.95)");
  sparkle(ctx, 506, 392, 7, "rgba(255,246,200,0.9)");
}
