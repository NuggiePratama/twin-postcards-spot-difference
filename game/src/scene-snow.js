// scene-snow.js — Postcard 3: The Snowy Cabin, under ribbons of aurora.
// paintSnow(ctx, changed, t) draws the plain picture; ids in `changed`
// switch single details, and SNOW_DIFFS says where each switch lives.
import {
  disc, ellipse, fillRound, glowDisc, label, pineTree, poly, ring,
  scatterStars, softShadow, sparkle, star, strokePath, curve, verticalGradient, PANEL_W, PANEL_H,
} from "./paint-kit.js";

export const SNOW_DIFFS = [
  { id: "smoke-rings", x: 414, y: 138, r: 44, clue: "the chimney smoke changed shape" },
  { id: "extra-bird", x: 502, y: 196, r: 40, clue: "another bird joined the branch" },
  { id: "lamp-off", x: 96, y: 330, r: 44, clue: "the lamp went to sleep" },
  { id: "window-dark", x: 272, y: 348, r: 42, clue: "a cabin window went dark" },
  { id: "wreath-bow", x: 356, y: 394, r: 40, clue: "the wreath lost its bow" },
  { id: "log-count", x: 188, y: 462, r: 42, clue: "the woodpile shrank" },
  { id: "scarf-colour", x: 476, y: 418, r: 44, clue: "the snowman swapped scarves" },
  { id: "fox-missing", x: 138, y: 512, r: 46, clue: "the fox slipped away" },
  { id: "gift-colour", x: 532, y: 514, r: 40, clue: "a present was re-wrapped" },
];

function snowPine(ctx, x, baseY, h) {
  pineTree(ctx, x, baseY, h, "#5d4037", "#1e5631", "rgba(240,248,255,0.85)");
  disc(ctx, x, baseY - h * 0.98, 4, "#ffd166");
}

function giftBox(ctx, x, y, s, box, ribbon) {
  softShadow(ctx, x, y + 22 * s, 26 * s, 6 * s, 0.25);
  fillRound(ctx, x - 22 * s, y - 16 * s, 44 * s, 38 * s, 4, box);
  fillRound(ctx, x - 25 * s, y - 24 * s, 50 * s, 11 * s, 4, box);
  fillRound(ctx, x - 4 * s, y - 24 * s, 8 * s, 46 * s, 3, ribbon);
  ellipse(ctx, x - 9 * s, y - 30 * s, 9 * s, 5.5 * s, ribbon, -0.5);
  ellipse(ctx, x + 9 * s, y - 30 * s, 9 * s, 5.5 * s, ribbon, 0.5);
}

export function paintSnow(ctx, changed, t) {
  ctx.fillStyle = verticalGradient(ctx, 0, 420, [
    [0, "#101c42"], [0.5, "#274069"], [0.85, "#5d7fa8"], [1, "#a8c4dd"],
  ]);
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  scatterStars(ctx, 97, 90, PANEL_W, 260, t);
  // aurora ribbons
  for (const [off, colour, alpha] of [[0, "#4dffc3", 0.3], [34, "#7fe0ff", 0.22], [66, "#c77dff", 0.16]]) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(-20, 96 + off);
    for (let x = 0; x <= PANEL_W + 40; x += 40) {
      ctx.lineTo(x, 70 + off + Math.sin(x / 95 + t * 0.35 + off) * 26);
    }
    for (let x = PANEL_W + 40; x >= -20; x -= 40) {
      ctx.lineTo(x, 128 + off + Math.sin(x / 95 + t * 0.35 + off) * 26);
    }
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  glowDisc(ctx, 78, 70, 58, "rgba(240,248,255,0.9)", "rgba(190,215,255,0.25)");
  disc(ctx, 78, 70, 27, "#f4f8ff");
  disc(ctx, 68, 62, 5.5, "#d6e2f0"); disc(ctx, 88, 80, 4, "#d6e2f0");

  // mountains and the far pine line
  poly(ctx, [[-20, 330], [110, 168], [250, 330]], "#3d5a80");
  poly(ctx, [[72, 216], [110, 168], [150, 218], [128, 206], [110, 222], [92, 205]], "#eaf3fc");
  poly(ctx, [[330, 330], [480, 150], [620, 330]], "#46648c");
  poly(ctx, [[438, 198], [480, 150], [524, 200], [500, 186], [480, 204], [458, 185]], "#eaf3fc");
  poly(ctx, [[150, 340], [300, 210], [450, 340]], "#33506f");
  poly(ctx, [[262, 246], [300, 210], [340, 248], [318, 236], [300, 252], [282, 235]], "#dbe9f7");
  for (let i = 0; i < 14; i++) {
    snowPine(ctx, 18 + i * 44 + (i % 3) * 7, 372 + (i % 2) * 10, 78 + (i % 4) * 13);
  }

  // snowy ground with drifts and a frozen pond
  ctx.fillStyle = verticalGradient(ctx, 380, PANEL_H, [[0, "#eef5fc"], [1, "#c9ddef"]]);
  ctx.beginPath();
  ctx.moveTo(0, 404);
  ctx.quadraticCurveTo(160, 376, 320, 398);
  ctx.quadraticCurveTo(480, 420, 596, 392);
  ctx.lineTo(596, 560); ctx.lineTo(0, 560); ctx.closePath(); ctx.fill();
  ellipse(ctx, 96, 548, 150, 30, "rgba(255,255,255,0.75)");
  ellipse(ctx, 500, 552, 170, 28, "rgba(255,255,255,0.65)");
  ellipse(ctx, 150, 520, 92, 24, "#a9cdea");
  ellipse(ctx, 150, 517, 80, 19, "#c4e0f5");
  curve(ctx, 92, 516, 140, 508, 208, 514, "rgba(255,255,255,0.85)", 3.5);
  curve(ctx, 110, 528, 150, 522, 196, 527, "rgba(255,255,255,0.6)", 3);
  // footprints wandering to the cabin door
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 300 + Math.sin(i * 1.4) * 16 + (i % 2) * 12, 536 - i * 13, 7, 4, "rgba(140,170,205,0.65)", 0.4);
  }

  // the cabin
  softShadow(ctx, 330, 470, 150, 16, 0.2);
  fillRound(ctx, 222, 330, 216, 138, 8, "#8a5a3b");
  for (let i = 0; i < 6; i++) fillRound(ctx, 222, 348 + i * 21, 216, 5, 2, "#74482c");
  poly(ctx, [[204, 338], [330, 252], [456, 338]], "#6d3b2a");
  poly(ctx, [[204, 338], [330, 252], [456, 338], [438, 338], [330, 268], [222, 338]], "#f2f8ff");
  for (let i = 0; i < 7; i++) {
    const ix = 232 + i * 32;
    poly(ctx, [[ix, 340], [ix + 9, 340], [ix + 4.5, 362 + (i % 3) * 7]], "rgba(210,235,255,0.95)");
  }
  // chimney and its smoke: puffs, or neat rings in the changed picture
  fillRound(ctx, 398, 238, 34, 62, 5, "#7a4a4a");
  fillRound(ctx, 392, 230, 46, 14, 5, "#eef5fc");
  if (changed.has("smoke-rings")) {
    ring(ctx, 414, 204, 13, "rgba(240,248,255,0.95)", 6);
    ring(ctx, 424, 168, 18, "rgba(240,248,255,0.8)", 6);
    ring(ctx, 438, 126, 24, "rgba(240,248,255,0.6)", 6);
  } else {
    for (const [px, py, pr, pa] of [[414, 208, 15, 0.95], [428, 176, 21, 0.8], [448, 140, 28, 0.6], [474, 108, 34, 0.42]]) {
      ctx.globalAlpha = pa;
      disc(ctx, px + Math.sin(t + py) * 3, py, pr, "#eef5fc");
      disc(ctx, px + pr * 0.55, py + 5, pr * 0.7, "#eef5fc");
    }
    ctx.globalAlpha = 1;
  }
  // windows: warm lamplight, shutters and window boxes
  const windowPane = (x, dark) => {
    fillRound(ctx, x - 6, 326, 12, 48, 4, "#2e7d5b");
    fillRound(ctx, x + 42, 326, 12, 48, 4, "#2e7d5b");
    fillRound(ctx, x, 324, 48, 52, 6, "#5d3a1e");
    fillRound(ctx, x + 5, 329, 38, 42, 4, dark ? "#1d2b45" : "#ffd98a");
    if (!dark) glowDisc(ctx, x + 24, 350, 44, "rgba(255,217,138,0.65)", "rgba(255,180,90,0.15)");
    strokePath(ctx, [[x + 24, 329], [x + 24, 371]], "#5d3a1e", 4);
    strokePath(ctx, [[x + 5, 350], [x + 43, 350]], "#5d3a1e", 4);
    fillRound(ctx, x - 2, 376, 52, 12, 4, "#74482c");
    for (let i = 0; i < 4; i++) disc(ctx, x + 7 + i * 12, 374, 5, "#e23e57");
  };
  windowPane(248, changed.has("window-dark"));
  windowPane(384, false);
  // door with a wreath
  fillRound(ctx, 330, 366, 54, 102, 8, "#2e6b4f");
  fillRound(ctx, 338, 376, 38, 84, 6, "#35805e");
  disc(ctx, 374, 422, 5, "#ffd166");
  ring(ctx, 356, 394, 19, "#1e5631", 11);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    disc(ctx, 356 + Math.cos(a) * 19, 394 + Math.sin(a) * 19, 4, "#e23e57");
  }
  if (!changed.has("wreath-bow")) {
    poly(ctx, [[356, 414], [340, 404], [342, 424]], "#e23e57");
    poly(ctx, [[356, 414], [372, 404], [370, 424]], "#e23e57");
    disc(ctx, 356, 414, 5.5, "#c92a42");
  }
  // string of coloured bulbs along the eaves
  curve(ctx, 214, 342, 330, 376, 446, 342, "#3a2b4d", 2.5);
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const bx = 214 + u * 232;
    const by = (1 - u) * (1 - u) * 342 + 2 * (1 - u) * u * 376 + u * u * 342;
    const colours = ["#ff6b81", "#ffd166", "#4dd0c4", "#c77dff"];
    glowDisc(ctx, bx, by + 8, 14, "rgba(255,230,170,0.8)", "rgba(255,190,110,0.2)");
    disc(ctx, bx, by + 8, 5, colours[i % 4]);
  }

  // woodpile beside the cabin
  const logRows = changed.has("log-count") ? [4, 3] : [4, 3, 2];
  logRows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      const lx = 158 + i * 27 + row * 13;
      const ly = 470 - row * 23;
      disc(ctx, lx, ly, 13, "#a06a3a");
      ring(ctx, lx, ly, 8, "#c98f4e", 3);
      disc(ctx, lx, ly, 3, "#74482c");
    }
  });
  // axe in a stump
  fillRound(ctx, 128, 478, 34, 26, 5, "#8a5a3b");
  ellipse(ctx, 145, 479, 17, 6, "#c98f4e");
  strokePath(ctx, [[150, 476], [172, 442]], "#a06a3a", 6);
  poly(ctx, [[162, 438], [186, 446], [174, 462], [158, 452]], "#90a4b8");

  // lamp post: lit, unless the changed picture put it out
  fillRound(ctx, 92, 344, 8, 138, 4, "#2c3e57");
  fillRound(ctx, 74, 476, 44, 12, 5, "#2c3e57");
  poly(ctx, [[76, 318], [116, 318], [96, 296]], "#2c3e57");
  fillRound(ctx, 80, 318, 32, 38, 6, "#2c3e57");
  if (changed.has("lamp-off")) {
    fillRound(ctx, 85, 323, 22, 28, 4, "#5d7fa8");
  } else {
    glowDisc(ctx, 96, 337, 62, "rgba(255,224,160,0.95)", "rgba(255,190,110,0.3)");
    fillRound(ctx, 85, 323, 22, 28, 4, "#ffe3a3");
    disc(ctx, 96, 337, 8, "#fff3c9");
  }
  ellipse(ctx, 96, 494, 52, 10, "rgba(255,230,180,0.35)");

  // branch with birds at top right
  curve(ctx, 596, 168, 540, 186, 472, 202, "#4a3428", 9);
  curve(ctx, 540, 186, 522, 162, 496, 152, "#4a3428", 6);
  for (const [px, py] of [[520, 158], [552, 172], [486, 188]]) {
    disc(ctx, px, py - 12, 9, "#2e7d5b");
    disc(ctx, px - 4, py - 16, 5, "#e23e57");
    poly(ctx, [[px - 8, py - 6], [px + 8, py - 6], [px, py + 8]], "#1e5631");
  }
  const birdAt = (x, y, body) => {
    ellipse(ctx, x, y, 14, 10, body, -0.25);
    disc(ctx, x + 12, y - 7, 7.5, body);
    poly(ctx, [[x + 19, y - 7], [x + 28, y - 4], [x + 19, y - 1]], "#f2a541");
    disc(ctx, x + 14, y - 9, 2.2, "#ffffff");
    poly(ctx, [[x - 12, y + 2], [x - 26, y + 12], [x - 10, y + 11]], body);
    ellipse(ctx, x - 1, y - 1, 8, 5, "rgba(255,255,255,0.45)", -0.4);
  };
  birdAt(498, 188, "#e23e57");
  if (changed.has("extra-bird")) birdAt(536, 176, "#3d7dc9");

  // snowman with carrot nose and a striped scarf
  softShadow(ctx, 476, 500, 56, 11, 0.22);
  disc(ctx, 476, 466, 40, "#ffffff");
  disc(ctx, 476, 408, 29, "#ffffff");
  disc(ctx, 476, 362, 21, "#ffffff");
  ellipse(ctx, 462, 452, 16, 10, "rgba(190,215,240,0.7)", -0.5);
  disc(ctx, 468, 356, 3.2, "#22304a"); disc(ctx, 484, 356, 3.2, "#22304a");
  poly(ctx, [[476, 362], [508, 368], [476, 370]], "#f2851d");
  for (let i = 0; i < 4; i++) disc(ctx, 464 + i * 8, 376 + Math.abs(i - 1.5) * 2.5, 2.2, "#22304a");
  disc(ctx, 476, 404, 4, "#22304a"); disc(ctx, 476, 422, 4, "#22304a"); disc(ctx, 476, 458, 4.5, "#22304a");
  const scarf = changed.has("scarf-colour") ? "#2e9db8" : "#e23e57";
  const scarfStripe = changed.has("scarf-colour") ? "#fdf3d8" : "#ffd166";
  fillRound(ctx, 448, 380, 56, 15, 7, scarf);
  for (let i = 0; i < 4; i++) fillRound(ctx, 456 + i * 13, 380, 6, 15, 3, scarfStripe);
  fillRound(ctx, 492, 392, 17, 44, 6, scarf);
  fillRound(ctx, 492, 404, 17, 7, 3, scarfStripe);
  fillRound(ctx, 492, 420, 17, 7, 3, scarfStripe);
  strokePath(ctx, [[448, 408], [408, 384]], "#6d4c2f", 6);
  strokePath(ctx, [[420, 392], [406, 372]], "#6d4c2f", 4);
  strokePath(ctx, [[504, 408], [542, 388]], "#6d4c2f", 6);
  strokePath(ctx, [[530, 396], [544, 376]], "#6d4c2f", 4);
  fillRound(ctx, 452, 338, 48, 9, 4, "#22304a");
  fillRound(ctx, 460, 308, 32, 32, 5, "#22304a");
  fillRound(ctx, 460, 330, 32, 9, 3, "#e23e57");

  // sled, gifts and a signpost
  curve(ctx, 392, 528, 440, 540, 486, 528, "#8c2f39", 6);
  fillRound(ctx, 404, 512, 72, 10, 4, "#c94f4f");
  for (let i = 0; i < 4; i++) fillRound(ctx, 412 + i * 17, 512, 9, 10, 3, "#e8a13c");
  strokePath(ctx, [[412, 522], [408, 534]], "#8c2f39", 5);
  strokePath(ctx, [[466, 522], [472, 534]], "#8c2f39", 5);
  giftBox(ctx, 532, 514, 1, changed.has("gift-colour") ? "#2e9db8" : "#e23e57", "#ffd166");
  giftBox(ctx, 492, 532, 0.72, "#2e7d5b", "#ff8fa3");
  fillRound(ctx, 226, 470, 8, 62, 4, "#6d4c2f");
  poly(ctx, [[204, 472], [262, 472], [274, 482], [262, 492], [204, 492]], "#8a5a3b");
  label(ctx, "CABIN", 236, 482, 13, "#ffe9c9");

  // the fox, trotting across the pond edge
  if (!changed.has("fox-missing")) {
    softShadow(ctx, 138, 534, 48, 8, 0.25);
    ellipse(ctx, 138, 510, 34, 17, "#e07b39");
    ellipse(ctx, 142, 518, 26, 11, "#fdf3e3");
    disc(ctx, 172, 498, 15, "#e07b39");
    poly(ctx, [[162, 488], [160, 470], [172, 484]], "#e07b39");
    poly(ctx, [[176, 484], [186, 468], [188, 488]], "#e07b39");
    poly(ctx, [[162, 486], [161, 475], [168, 484]], "#5d3a1e");
    ellipse(ctx, 184, 506, 11, 7, "#fdf3e3", 0.3);
    disc(ctx, 193, 503, 3.4, "#22304a");
    disc(ctx, 174, 495, 3, "#22304a");
    curve(ctx, 106, 506, 72, 496, 66, 522, "#e07b39", 15);
    curve(ctx, 78, 504, 66, 510, 66, 522, "#fdf3e3", 13);
    for (const lx of [118, 134, 152, 164]) {
      strokePath(ctx, [[lx, 522], [lx - 3, 536]], "#c9662a", 7);
      disc(ctx, lx - 3, 537, 4.5, "#5d3a1e");
    }
  }
  // falling snow, frozen mid-twinkle for the portrait
  const rnd = (seed) => { let s = seed; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const snowRnd = rnd(1234);
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 70; i++) {
    const sx = snowRnd() * PANEL_W;
    const sy = (snowRnd() * PANEL_H + t * 14) % PANEL_H;
    disc(ctx, sx, sy, 1.6 + snowRnd() * 2.2, "#ffffff");
  }
  ctx.globalAlpha = 1;
  sparkle(ctx, 210, 120, 8, "rgba(255,255,255,0.9)");
}
