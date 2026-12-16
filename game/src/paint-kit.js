// paint-kit.js — small canvas drawing primitives shared by every postcard scene.
// Scenes are painted procedurally (no image assets), so each picture can be drawn
// twice: once plain, once with a set of named changes switched on.

export const PANEL_W = 596;
export const PANEL_H = 560;

export function roundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function fillRound(ctx, x, y, w, h, r, colour) {
  roundedRect(ctx, x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function disc(ctx, x, y, r, colour) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function poly(ctx, points, colour) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function strokePath(ctx, points, colour, width, cap = "round") {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = "round";
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, colour, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

export function glowDisc(ctx, x, y, r, core, halo) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, core);
  g.addColorStop(0.35, halo);
  g.addColorStop(1, "rgba(255,220,150,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function star(ctx, x, y, r, colour, points = 5, inner = 0.45, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function sparkle(ctx, x, y, r, colour) {
  star(ctx, x, y, r, colour, 4, 0.22);
}

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function scatterStars(ctx, seed, count, w, h, t, colour = "#fff6d8") {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 0.9 + rnd() * 1.8;
    const tw = 0.55 + 0.45 * Math.sin(t * 1.7 + i * 1.93);
    ctx.globalAlpha = 0.35 + 0.6 * tw;
    disc(ctx, x, y, r, colour);
  }
  ctx.globalAlpha = 1;
}

export function pineTree(ctx, x, baseY, h, trunk, foliage, snowCap = null) {
  fillRound(ctx, x - 4, baseY - h * 0.16, 8, h * 0.16, 3, trunk);
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const ty = baseY - h * 0.1 - i * h * 0.26;
    const tw = h * (0.52 - i * 0.11);
    poly(ctx, [[x - tw / 2, ty], [x + tw / 2, ty], [x, ty - h * 0.42]], foliage);
    if (snowCap) {
      poly(ctx, [[x - tw * 0.3, ty - h * 0.16], [x + tw * 0.3, ty - h * 0.16], [x, ty - h * 0.42]], snowCap);
    }
  }
}

export function leafyTree(ctx, x, baseY, h, trunk, greens) {
  strokePath(ctx, [[x, baseY], [x - 4, baseY - h * 0.45], [x - h * 0.2, baseY - h * 0.62]], trunk, 9);
  strokePath(ctx, [[x - 3, baseY - h * 0.42], [x + h * 0.22, baseY - h * 0.66]], trunk, 7);
  const blobs = [[0, -0.78, 0.34], [-0.26, -0.62, 0.26], [0.27, -0.64, 0.27], [-0.1, -0.92, 0.24], [0.14, -0.9, 0.22]];
  blobs.forEach(([dx, dy, r], i) => {
    disc(ctx, x + dx * h, baseY + dy * h, r * h, greens[i % greens.length]);
  });
}

export function label(ctx, text, x, y, size, colour, align = "center", weight = "bold", family = "Georgia, serif") {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
}

export function softShadow(ctx, x, y, rx, ry, alpha = 0.22) {
  ellipse(ctx, x, y, rx, ry, `rgba(20,12,40,${alpha})`);
}
