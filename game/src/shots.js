// shots.js — deterministic staging for the entry screenshots (?shot=...).
// Each pose is a real game state the player could reach: some differences
// circled, several still hiding, the counter showing what remains.
import { LEVELS } from "./levels.js";
import { say, startLevel } from "./game-state.js";

const POSES = {
  // cover: the market mid-hunt, four circled and three still hiding
  market: { level: 0, found: 4, score: 460, timeLeft: 118, hintsLeft: 2, streak: 2 },
  // the reef with three circled and five to go
  reef: { level: 1, found: 3, score: 820, timeLeft: 132, hintsLeft: 3, streak: 3 },
  // the glasshouse, the hardest card, half solved
  garden: { level: 3, found: 5, score: 1540, timeLeft: 141, hintsLeft: 3, streak: 2 },
  // the snowy cabin completed, every marker in place under the stars card
  snow: { level: 2, found: 9, score: 1960, timeLeft: 64, hintsLeft: 2, streak: 4, complete: true },
  menu: { menu: true },
};

export function stageShot(game, name, now) {
  const pose = POSES[name];
  if (!pose) return false;
  if (pose.menu) {
    game.screen = "menu";
    game.score = 0;
    return true;
  }
  startLevel(game, pose.level, now);
  const level = LEVELS[pose.level];
  game.found = new Set(level.diffs.slice(0, pose.found).map((d) => d.id));
  game.score = pose.score;
  game.levelScore = pose.score;
  game.timeLeft = pose.timeLeft;
  game.hintsLeft = pose.hintsLeft;
  game.hintsUsed = level.hints - pose.hintsLeft;
  game.streak = pose.streak;
  game.mistakes = pose.complete ? 1 : 0;
  game.lastFoundAt = now - 2; // markers settled, no pulse mid-frame
  if (pose.complete) {
    game.screen = "complete";
    say(game, "Postcard complete!", now, 60);
  } else {
    const left = level.diffs.length - pose.found;
    say(game, `Found it — ${level.diffs[pose.found - 1].clue}. ${left} to go`, now, 60);
  }
  return true;
}

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("shot");
}
