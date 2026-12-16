// input.js — mouse and keyboard for the hunt. Clicks land on either twin;
// the arrow keys steer a crosshair ring and Enter marks where it sits.
import { PANEL_H, PANEL_W } from "./paint-kit.js";
import { PANELS, VIEW_H, VIEW_W, footerButtons, menuCards, overlayButtons } from "./render.js";
import { markAt, startLevel, useHint } from "./game-state.js";
import { LEVELS } from "./levels.js";
import { isMuted, playClick, setMuted } from "./sound.js";

function toView(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const ox = (rect.width - VIEW_W * scale) / 2;
  const oy = (rect.height - VIEW_H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

function panelAt(point) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (point.x >= p.x && point.x <= p.x + PANEL_W && point.y >= p.y && point.y <= p.y + PANEL_H) {
      return { panel: i, x: point.x - p.x, y: point.y - p.y };
    }
  }
  return null;
}

function hitButton(buttons, point) {
  return buttons.find((b) => point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
}

export function applyAction(game, action, now) {
  if (!action) return;
  playClick();
  if (action === "hint") useHint(game, now);
  else if (action === "pause" && game.screen === "playing") game.paused = !game.paused;
  else if (action === "restart") startLevel(game, game.levelIndex, now);
  else if (action === "next") startLevel(game, Math.min(game.levelIndex + 1, LEVELS.length - 1), now);
  else if (action === "menu") {
    game.screen = "menu";
    game.paused = false;
  } else if (action === "mute") setMuted(!isMuted());
}

export function bindInput(canvas, game, clock) {
  canvas.addEventListener("pointermove", (event) => {
    const point = toView(canvas, event);
    game.hover = panelAt(point);
    if (game.hover) game.reticle.keyboard = false;
  });
  canvas.addEventListener("pointerleave", () => {
    game.hover = null;
  });
  canvas.addEventListener("pointerdown", (event) => {
    const now = clock();
    const point = toView(canvas, event);
    if (game.screen === "menu") {
      const card = menuCards().find((c) =>
        point.x >= c.x && point.x <= c.x + c.w && point.y >= c.y && point.y <= c.y + c.h);
      if (card) {
        playClick();
        startLevel(game, card.index, now);
      }
      return;
    }
    if (game.screen === "complete" || game.screen === "timeup") {
      const b = hitButton(overlayButtons(game), point);
      if (b) applyAction(game, b.id, now);
      return;
    }
    const b = hitButton(footerButtons(game), point);
    if (b) {
      applyAction(game, b.id, now);
      return;
    }
    const spot = panelAt(point);
    if (spot) {
      game.reticle = { panel: spot.panel, x: spot.x, y: spot.y, keyboard: false };
      markAt(game, spot.x, spot.y, now);
    }
  });

  window.addEventListener("keydown", (event) => {
    const now = clock();
    const key = event.key;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Tab"].includes(key)) event.preventDefault();
    if (game.screen === "menu") {
      const n = Number.parseInt(key, 10);
      if (n >= 1 && n <= LEVELS.length) startLevel(game, n - 1, now);
      return;
    }
    if (key === "m" || key === "M") return applyAction(game, "mute", now);
    if (key === "Escape") return applyAction(game, "menu", now);
    if (game.screen === "complete" && (key === "n" || key === "N" || key === "Enter")) {
      return applyAction(game, game.levelIndex === LEVELS.length - 1 ? "menu" : "next", now);
    }
    if (key === "r" || key === "R") return applyAction(game, "restart", now);
    if (game.screen !== "playing") return;
    if (key === "p" || key === "P") return applyAction(game, "pause", now);
    if (key === "h" || key === "H") return applyAction(game, "hint", now);
    if (game.paused) return;
    const step = event.shiftKey ? 4 : 16;
    const r = game.reticle;
    if (key === "Tab" || key === "q" || key === "Q" || key === "e" || key === "E") {
      r.panel = r.panel === 0 ? 1 : 0;
      r.keyboard = true;
    } else if (key === "ArrowLeft" || key === "a" || key === "A") {
      r.x = Math.max(8, r.x - step); r.keyboard = true;
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      r.x = Math.min(PANEL_W - 8, r.x + step); r.keyboard = true;
    } else if (key === "ArrowUp" || key === "w" || key === "W") {
      r.y = Math.max(8, r.y - step); r.keyboard = true;
    } else if (key === "ArrowDown" || key === "s" || key === "S") {
      r.y = Math.min(PANEL_H - 8, r.y + step); r.keyboard = true;
    } else if ((key === "Enter" || key === " ") && !event.repeat) {
      // one mark per deliberate press: a held key must not spend penalties
      r.keyboard = true;
      markAt(game, r.x, r.y, now);
    }
  });
}
