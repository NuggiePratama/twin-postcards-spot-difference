// main.js — boot Twin Postcards: fit the 1280×800 stage to the window,
// run the clock, and paint a frame whenever the browser is ready.
import { createGame, tickGame } from "./game-state.js";
import { VIEW_H, VIEW_W, render } from "./render.js";
import { bindInput } from "./input.js";
import { shotFromUrl, stageShot } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const game = createGame();

const bootTime = performance.now() / 1000;
const clock = () => performance.now() / 1000 - bootTime;

const shot = shotFromUrl();
const staged = shot ? stageShot(game, shot, 0) : false;
bindInput(canvas, game, clock);

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener("resize", fitCanvas);
fitCanvas();

// A hunt should never drain while the tab is hidden: pause on the way out
// and let the player resume deliberately with P when they return.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && game.screen === "playing" && !staged) game.paused = true;
});

let last = clock();
function frame() {
  const now = clock();
  const dt = Math.min(0.05, Math.max(0, now - last));
  last = now;
  if (!staged) tickGame(game, dt, now);
  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  const ox = (canvas.width - VIEW_W * scale) / 2;
  const oy = (canvas.height - VIEW_H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0d0a24";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  // staged screenshots hold a fixed, flattering moment of the animation
  render(ctx, game, staged ? 2.4 : now, staged ? 2.4 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
