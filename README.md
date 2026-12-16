# twin-postcards-spot-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NuggiePratama/twin-postcards-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/NuggiePratama/twin-postcards-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Twin Postcards is a spot-the-difference hunt across four hand-drawn postcards — a lantern market at dusk, a coral reef cove, a snowy cabin under the aurora, and a botanical glasshouse. Each card shows two near-identical illustrated scenes side by side; find 7 to 10 quiet changes (a filled-in moon, a missing lantern, a repainted watering can) before the clock runs out. Every scene is painted procedurally on canvas with no image assets and no network requests, so the twin picture is the same painter with each difference switched on. Found differences get a green ring and tick on both pictures, a big counter shows how many remain, streaks pay bonus points, wrong clicks cost points and seconds, and a limited hint throbs around one hiding spot. Play with the mouse, or steer the crosshair ring with the arrow keys (Tab switches picture) and mark with Enter; H hints, P pauses, M mutes, R restarts.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

The hand-in program copies `game/` and `screenshots/` to the output directory and writes the judge dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=e7kjxsk8&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
