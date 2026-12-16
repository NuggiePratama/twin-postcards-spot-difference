// game-state.js — the rules of the hunt: finding, scoring, hints and time.
// Rendering and input read this state; nothing here touches the canvas.
import { LEVELS } from "./levels.js";
import { playComplete, playFind, playHint, playTimeUp, playWrong } from "./sound.js";

export const POINTS_PER_FIND = 100;
export const STREAK_BONUS = 20;
export const WRONG_PENALTY = 25;
export const WRONG_SECONDS = 5;
export const HINT_COST = 40;

export function createGame() {
  return {
    screen: "menu", // menu | playing | complete | timeup
    paused: false,
    levelIndex: 0,
    found: new Set(),
    score: 0,
    levelScore: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: 0,
    hintsUsed: 0,
    timeLeft: 0,
    elapsed: 0,
    message: "",
    messageUntil: 0,
    hintId: null,
    hintUntil: 0,
    wrongMarks: [], // {x, y, until}
    lastFoundAt: 0,
    reticle: { panel: 0, x: 298, y: 280, keyboard: false },
    hover: null, // {panel, x, y}
    finishedAll: false,
  };
}

export function currentLevel(game) {
  return LEVELS[game.levelIndex];
}

export function remaining(game) {
  return currentLevel(game).diffs.length - game.found.size;
}

export function startLevel(game, index, now) {
  game.levelIndex = index;
  game.screen = "playing";
  game.paused = false;
  game.found = new Set();
  game.levelScore = 0;
  game.streak = 0;
  game.mistakes = 0;
  game.hintsLeft = LEVELS[index].hints;
  game.hintsUsed = 0;
  game.timeLeft = LEVELS[index].seconds;
  game.elapsed = 0;
  game.hintId = null;
  game.wrongMarks = [];
  game.reticle = { panel: 0, x: 298, y: 280, keyboard: false };
  say(game, `${LEVELS[index].name} — find ${LEVELS[index].diffs.length} differences!`, now, 3.2);
}

export function say(game, text, now, seconds = 2.4) {
  game.message = text;
  game.messageUntil = now + seconds;
  const status = document.getElementById("status");
  if (status) status.textContent = text;
}

// Try to mark a point (panel coordinates). Returns "found" | "wrong" | "already" | null.
export function markAt(game, x, y, now) {
  if (game.screen !== "playing" || game.paused) return null;
  const level = currentLevel(game);
  let nearest = null;
  let nearestDist = Infinity;
  for (const d of level.diffs) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = d;
    }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (game.found.has(nearest.id)) {
      say(game, "Already circled — keep hunting.", now, 1.6);
      return "already";
    }
    game.found.add(nearest.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const points = POINTS_PER_FIND + (game.streak - 1) * STREAK_BONUS;
    game.score += points;
    game.levelScore += points;
    game.lastFoundAt = now;
    if (game.hintId === nearest.id) game.hintId = null;
    playFind(game.streak);
    if (remaining(game) === 0) {
      const timeBonus = Math.round(game.timeLeft) * 2;
      game.score += timeBonus;
      game.levelScore += timeBonus;
      game.screen = "complete";
      game.finishedAll = game.levelIndex === LEVELS.length - 1;
      playComplete();
      say(game, `Postcard complete! Time bonus +${timeBonus}.`, now, 5);
    } else {
      say(game, `Found it — ${nearest.clue}. +${points} · ${remaining(game)} to go`, now, 2.6);
    }
    return "found";
  }
  game.mistakes += 1;
  game.streak = 0;
  game.score = Math.max(0, game.score - WRONG_PENALTY);
  game.levelScore = Math.max(0, game.levelScore - WRONG_PENALTY);
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_SECONDS);
  game.wrongMarks.push({ x, y, until: now + 0.9 });
  playWrong();
  say(game, `Not there — −${WRONG_PENALTY} points, −${WRONG_SECONDS}s.`, now, 2);
  return "wrong";
}

export function useHint(game, now) {
  if (game.screen !== "playing" || game.paused) return false;
  if (game.hintsLeft <= 0) {
    say(game, "No hints left on this postcard.", now, 2);
    return false;
  }
  const unfound = currentLevel(game).diffs.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return false;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.levelScore = Math.max(0, game.levelScore - HINT_COST);
  game.hintId = pick.id;
  game.hintUntil = now + 2.6;
  playHint();
  say(game, `Hint: ${pick.clue}… (−${HINT_COST})`, now, 3);
  return true;
}

export function tickGame(game, dt, now) {
  game.wrongMarks = game.wrongMarks.filter((m) => m.until > now);
  if (game.hintId && now > game.hintUntil) game.hintId = null;
  if (game.screen !== "playing" || game.paused) return;
  game.elapsed += dt;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = "timeup";
    playTimeUp();
    say(game, `Time! ${remaining(game)} difference${remaining(game) === 1 ? "" : "s"} stayed hidden.`, now, 5);
  }
}

export function starRating(game) {
  if (game.mistakes === 0 && game.hintsUsed === 0) return 3;
  if (game.mistakes <= 3 && game.hintsUsed <= 1) return 2;
  return 1;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
