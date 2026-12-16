// scene-market.js — Postcard 1: The Lantern Market at dusk.
// paintMarket(ctx, changed, t) draws the plain picture; ids in `changed`
// switch single details, and MARKET_DIFFS says where each switch lives.
import {
  disc, ellipse, fillRound, glowDisc, label, poly, ring, scatterStars,
  softShadow, sparkle, star, strokePath, curve, verticalGradient, PANEL_W, PANEL_H,
} from "./paint-kit.js";

export const MARKET_DIFFS = [
  { id: "moon-full", x: 512, y: 72, r: 44, clue: "the moon changed its mind" },
  { id: "lantern-missing", x: 392, y: 184, r: 40, clue: "a lantern slipped away" },
  { id: "awning-colour", x: 140, y: 322, r: 48, clue: "the fruit stall re-dressed" },
  { id: "lantern-mark", x: 298, y: 296, r: 46, clue: "the big lantern wears a new mark" },
  { id: "sign-symbol", x: 464, y: 320, r: 42, clue: "the tea sign swapped its symbol" },
  { id: "melon-missing", x: 200, y: 414, r: 42, clue: "the melon rolled off" },
  { id: "cat-bell", x: 96, y: 500, r: 42, clue: "the cat lost its bell" },
];

function hangingLantern(ctx, x, y, body, cap) {
  strokePath(ctx, [[x, y - 34], [x, y - 16]], "#3a2b4d", 2.5);
  glowDisc(ctx, x, y, 34, "rgba(255,214,140,0.85)", "rgba(255,170,80,0.28)");
  ellipse(ctx, x, y, 17, 21, body);
  ellipse(ctx, x - 5, y - 4, 6, 12, "rgba(255,255,255,0.35)");
  fillRound(ctx, x - 9, y - 24, 18, 7, 3, cap);
  fillRound(ctx, x - 9, y + 17, 18, 7, 3, cap);
  strokePath(ctx, [[x, y + 24], [x, y + 36]], cap, 3);
  disc(ctx, x, y + 39, 3.5, cap);
}

function stall(ctx, x, awningA, awningB, wood, darkWood) {
  // posts and counter
  fillRound(ctx, x + 6, 338, 10, 168, 4, darkWood);
  fillRound(ctx, x + 196, 338, 10, 168, 4, darkWood);
  fillRound(ctx, x - 4, 448, 220, 16, 5, wood);
  fillRound(ctx, x + 2, 464, 208, 52, 6, darkWood);
  for (let i = 0; i < 5; i++) fillRound(ctx, x + 16 + i * 42, 472, 30, 36, 4, wood);
  // striped awning with a scalloped edge
  for (let i = 0; i < 8; i++) {
    const sx = x - 10 + i * 29;
    poly(ctx, [[sx, 348], [sx + 29, 348], [sx + 20, 300], [sx + 9, 300]], i % 2 ? awningB : awningA);
    disc(ctx, sx + 14.5, 348, 14.5, i % 2 ? awningB : awningA);
  }
  fillRound(ctx, x - 12, 292, 236, 12, 6, darkWood);
}

function fruitPile(ctx, x, y, colours, rows = 3) {
  for (let row = 0; row < rows; row++) {
    const n = rows + 2 - row;
    for (let i = 0; i < n; i++) {
      const fx = x + (i - (n - 1) / 2) * 21;
      const fy = y - row * 17;
      disc(ctx, fx, fy, 11, colours[(i + row) % colours.length]);
      disc(ctx, fx - 3.5, fy - 3.5, 3.2, "rgba(255,255,255,0.45)");
    }
  }
}

function crate(ctx, x, y, w) {
  fillRound(ctx, x, y, w, 34, 4, "#8a5a33");
  fillRound(ctx, x, y + 10, w, 5, 2, "#6f4525");
  fillRound(ctx, x, y + 22, w, 5, 2, "#6f4525");
  fillRound(ctx, x + 4, y, 6, 34, 2, "#6f4525");
  fillRound(ctx, x + w - 10, y, 6, 34, 2, "#6f4525");
}

function shopper(ctx, x, y, coat, hat) {
  softShadow(ctx, x, y + 58, 26, 7, 0.3);
  poly(ctx, [[x - 17, y + 58], [x - 11, y + 8], [x + 11, y + 8], [x + 17, y + 58]], coat);
  disc(ctx, x, y - 4, 12, "#f2c49b");
  ellipse(ctx, x, y - 13, 17, 6, hat);
  fillRound(ctx, x - 10, y - 24, 20, 12, 5, hat);
  fillRound(ctx, x + 12, y + 22, 20, 24, 4, "#c98f4e");
  strokePath(ctx, [[x + 16, y + 22], [x + 22, y + 10], [x + 28, y + 22]], "#8a5a33", 3);
}

export function paintMarket(ctx, changed, t) {
  const sky = verticalGradient(ctx, 0, 380, [
    [0, "#241b52"], [0.45, "#5b2a6e"], [0.78, "#c6536b"], [1, "#f59a5c"],
  ]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  scatterStars(ctx, 41, 70, PANEL_W, 210, t);

  // moon: a crescent, unless the changed picture fills it in
  glowDisc(ctx, 512, 72, 62, "rgba(255,240,190,0.9)", "rgba(255,210,130,0.25)");
  disc(ctx, 512, 72, 30, "#ffeebd");
  if (!changed.has("moon-full")) disc(ctx, 528, 62, 26, "#3a2763");
  else {
    disc(ctx, 500, 64, 6, "#f3d894"); disc(ctx, 522, 84, 4.5, "#f3d894"); disc(ctx, 516, 56, 3.5, "#f3d894");
  }
  // clouds drifting over the rooftops
  for (const [cx, cy, s] of [[110, 78, 1], [300, 52, 0.8], [430, 118, 0.7]]) {
    ctx.globalAlpha = 0.5;
    ellipse(ctx, cx, cy, 52 * s, 15 * s, "#4a2c66");
    ellipse(ctx, cx + 30 * s, cy + 6 * s, 38 * s, 12 * s, "#4a2c66");
    ctx.globalAlpha = 1;
  }
  // a bird on the wire, watching the market
  strokePath(ctx, [[0, 138], [180, 122], [380, 130], [596, 112]], "#2c1e44", 2.5);
  ellipse(ctx, 150, 118, 13, 9, "#2c1e44", -0.3);
  disc(ctx, 161, 110, 6.5, "#2c1e44");
  poly(ctx, [[167, 110], [176, 113], [167, 116]], "#f2a541");
  poly(ctx, [[138, 122], [124, 132], [140, 130]], "#2c1e44");

  // distant rooftops with lit windows
  const roofs = [[-10, 258, 130], [105, 232, 120], [215, 252, 140], [345, 228, 125], [460, 250, 150]];
  roofs.forEach(([x, y, w], i) => {
    ctx.fillStyle = i % 2 ? "#372457" : "#2e1d4e";
    ctx.fillRect(x, y, w, 252);
    poly(ctx, [[x - 8, y], [x + w + 8, y], [x + w / 2, y - 42]], "#241640");
    for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 4; wx++) {
      const lit = (wx * 7 + wy * 3 + i * 5) % 3 !== 0;
      fillRound(ctx, x + 14 + wx * (w / 4.2), y + 18 + wy * 34, 13, 17, 3, lit ? "#ffd98a" : "#1d1238");
    }
  });

  // strings of bulbs sagging across the lane
  for (const [y0, sag] of [[150, 44], [196, 38]]) {
    curve(ctx, -6, y0, PANEL_W / 2, y0 + sag * 2, PANEL_W + 6, y0 - 8, "#2c1e44", 2.5);
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const bx = -6 + u * (PANEL_W + 12);
      const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (y0 + sag * 2) + u * u * (y0 - 8);
      const colours = ["#ffd166", "#ff8fa3", "#7fe0d4", "#ffb35c"];
      glowDisc(ctx, bx, by + 9, 15, "rgba(255,220,150,0.75)", "rgba(255,180,90,0.2)");
      disc(ctx, bx, by + 9, 5, colours[i % 4]);
    }
  }
  hangingLantern(ctx, 88, 196, "#ff7b6b", "#8c2f39");
  hangingLantern(ctx, 214, 210, "#ffb35c", "#9c5418");
  if (!changed.has("lantern-missing")) hangingLantern(ctx, 392, 184, "#7fe0d4", "#1f6f6a");
  hangingLantern(ctx, 512, 206, "#ff8fa3", "#93355c");

  // cobbled ground and a woven rug down the middle
  ctx.fillStyle = verticalGradient(ctx, 470, PANEL_H, [[0, "#6b4258"], [1, "#3d2749"]]);
  ctx.fillRect(0, 470, PANEL_W, PANEL_H - 470);
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 12; i++) {
      ellipse(ctx, 26 + i * 50 + (row % 2) * 24, 492 + row * 20, 21, 7, row % 2 ? "#7a4c63" : "#5d3a55");
    }
  }
  poly(ctx, [[252, 560], [272, 478], [330, 478], [356, 560]], "#a63d5c");
  poly(ctx, [[266, 560], [282, 486], [322, 486], [340, 560]], "#e8a13c");
  poly(ctx, [[282, 560], [292, 494], [314, 494], [326, 560]], "#7a2d4d");

  // left stall: fruit under a striped awning
  const awning = changed.has("awning-colour") ? ["#1f8a80", "#fdf3d8"] : ["#d64550", "#fdf3d8"];
  stall(ctx, 30, awning[0], awning[1], "#a06a3a", "#7c4f28");
  crate(ctx, 44, 416, 92); crate(ctx, 146, 416, 92);
  fruitPile(ctx, 90, 414, ["#ff9f2e", "#ffb35c", "#f2851d"]);
  fruitPile(ctx, 150, 414, ["#e23e57", "#ff6b81", "#c92a42"], 2);
  if (!changed.has("melon-missing")) {
    ellipse(ctx, 200, 408, 30, 21, "#2e8b57");
    for (const dx of [-16, -5, 6, 17]) curve(ctx, 200 + dx, 390, 200 + dx * 1.25, 408, 200 + dx, 426, "#1f6b41", 4);
    strokePath(ctx, [[200, 388], [206, 378]], "#5b8c3e", 4);
  } else {
    fruitPile(ctx, 202, 414, ["#ffd166", "#f4c542"], 2);
  }
  for (const [jx, jc] of [[58, "#e23e57"], [84, "#ffb35c"], [110, "#7fe0d4"]]) {
    fillRound(ctx, jx, 376, 20, 30, 6, jc);
    fillRound(ctx, jx + 2, 370, 16, 8, 3, "#5d3a1e");
    disc(ctx, jx + 10, 391, 5, "rgba(255,255,255,0.55)");
  }
  label(ctx, "F R U I T", 188, 490, 16, "#ffe9c9");

  // centre pole with the great lantern
  fillRound(ctx, 293, 330, 10, 196, 4, "#4a2c3a");
  fillRound(ctx, 262, 518, 72, 14, 6, "#4a2c3a");
  glowDisc(ctx, 298, 296, 86, "rgba(255,224,160,0.95)", "rgba(255,170,80,0.3)");
  ellipse(ctx, 298, 296, 42, 50, "#ffcf6e");
  ellipse(ctx, 282, 282, 15, 30, "rgba(255,255,255,0.4)");
  for (const dx of [-28, -14, 0, 14, 28]) curve(ctx, 298 + dx, 252, 298 + dx * 1.3, 296, 298 + dx, 340, "#e09a3c", 2.5);
  fillRound(ctx, 276, 240, 44, 12, 5, "#8c2f39");
  fillRound(ctx, 276, 340, 44, 12, 5, "#8c2f39");
  if (changed.has("lantern-mark")) {
    disc(ctx, 298, 296, 17, "#c92a42");
    disc(ctx, 307, 289, 14, "#ffcf6e");
  } else {
    star(ctx, 298, 296, 19, "#c92a42");
  }
  strokePath(ctx, [[298, 352], [298, 376]], "#8c2f39", 4);
  disc(ctx, 298, 382, 6, "#e23e57");

  // right stall: tea, jars and a painted sign
  stall(ctx, 358, "#6c4ab0", "#fdf3d8", "#8a5a8e", "#63406e");
  fillRound(ctx, 424, 296, 80, 48, 8, "#fdf3d8");
  ctx.strokeStyle = "#8c2f39"; ctx.lineWidth = 4;
  ctx.strokeRect(428, 300, 72, 40);
  if (changed.has("sign-symbol")) {
    star(ctx, 464, 320, 15, "#6c4ab0");
  } else {
    ellipse(ctx, 458, 320, 17, 10, "#1f8a80");
    poly(ctx, [[473, 320], [486, 310], [486, 330]], "#1f8a80");
    disc(ctx, 450, 317, 2.6, "#fdf3d8");
  }
  // kettle with curling steam, cups and jars
  ellipse(ctx, 408, 424, 26, 20, "#3f6d8e");
  poly(ctx, [[384, 418], [366, 406], [386, 432]], "#3f6d8e");
  curve(ctx, 424, 410, 446, 398, 440, 424, "#3f6d8e", 6);
  disc(ctx, 408, 402, 7, "#2c4f68");
  for (let i = 0; i < 3; i++) {
    const sx = 400 + i * 9;
    const wob = Math.sin(t * 2 + i * 2.1) * 3;
    curve(ctx, sx, 394, sx + wob, 378, sx - wob, 362, "rgba(255,244,220,0.75)", 3.5);
  }
  for (const [cx, cc] of [[458, "#ff8fa3"], [486, "#7fe0d4"], [514, "#ffd166"]]) {
    fillRound(ctx, cx, 428, 22, 16, 4, cc);
    ring(ctx, cx + 25, 436, 6, cc, 3.5);
  }
  for (const [jx, jc] of [[392, "#ffb35c"], [522, "#e23e57"], [548, "#7fe0d4"]]) {
    fillRound(ctx, jx, 384, 22, 34, 7, jc);
    fillRound(ctx, jx + 3, 377, 16, 9, 3, "#5d3a1e");
  }
  label(ctx, "T E A", 464, 490, 16, "#ffe9c9");

  // shoppers, flower pots and the market cat
  shopper(ctx, 262, 452, "#2e7d8c", "#e8a13c");
  shopper(ctx, 548, 458, "#93355c", "#7fe0d4");
  for (const [px, pc] of [[24, "#ff6b81"], [566, "#ffd166"]]) {
    poly(ctx, [[px, 512], [px + 34, 512], [px + 28, 544], [px + 6, 544]], "#b4552d");
    for (let i = 0; i < 5; i++) {
      const fx = px + 5 + i * 6.5;
      strokePath(ctx, [[px + 17, 512], [fx, 492 - (i % 2) * 6]], "#2e8b57", 3);
      disc(ctx, fx, 490 - (i % 2) * 6, 6, pc);
      disc(ctx, fx, 490 - (i % 2) * 6, 2.4, "#fff3c9");
    }
  }
  crate(ctx, 62, 516, 78);
  ellipse(ctx, 96, 508, 27, 15, "#3a3350");
  disc(ctx, 118, 496, 13, "#3a3350");
  poly(ctx, [[108, 488], [110, 474], [119, 485]], "#3a3350");
  poly(ctx, [[121, 485], [129, 473], [130, 489]], "#3a3350");
  disc(ctx, 114, 495, 2.4, "#ffd166"); disc(ctx, 124, 495, 2.4, "#ffd166");
  curve(ctx, 72, 504, 48, 496, 52, 474, "#3a3350", 7);
  if (!changed.has("cat-bell")) {
    curve(ctx, 106, 504, 118, 512, 130, 503, "#e23e57", 5);
    disc(ctx, 118, 512, 6, "#ffd166");
    disc(ctx, 118, 514, 2, "#b8860b");
  }
  sparkle(ctx, 250, 210, 9, "rgba(255,240,190,0.9)");
  sparkle(ctx, 470, 150, 7, "rgba(255,240,190,0.8)");
}
