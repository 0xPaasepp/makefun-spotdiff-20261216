# makefun-spotdiff-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/0xPaasepp/makefun-spotdiff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/0xPaasepp/makefun-spotdiff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Moonlit Greenhouse: Twin Conservatories

Two glasshouses glow side by side under the same moon — but the twin is
quietly lying. Seven details differ in each scene: a lantern gone dark, a
bloom repainted, a cat that fell asleep, a clock that jumped ahead. Find
them all before the moonlight runs out.

![Moonlit Greenhouse gameplay](screenshots/01-cover.jpg)

## The three scenes

- **First Moonrise** — teal glass, pink blooms, fireflies over the fountain.
- **Amber Hour** — autumn leaves and honey light; every trick has moved.
- **Deep Winter Glass** — frost-blue panes, white blooms, the cat by the rug.

Every scene is painted entirely in code on a 2D canvas — glass dome ribs,
animated fountain, breathing cat, fluttering butterfly, twinkling stars —
with no image assets and no network requests. Both panels animate in sync,
so the only differences are the seven planted ones.

## How to play

- **Click either conservatory** to mark a difference. Found spots get a
  glowing ring and a check on both twins, sparkles, and a chime that climbs
  with your combo streak.
- **Wrong clicks** shake the frame, break your combo and cost **5 seconds**
  of moonlight.
- **Hints** (3 per run, −60 points, press `H`) send a firefly to circle one
  remaining difference.
- **Keyboard**: arrows move the crosshair, `Enter` marks, `H` hints,
  `P` pauses, `R` restarts.
- Clear a scene for a time bonus and the next conservatory; clear all three
  to become Master of the Glasshouse.

## Run it

Serve `game/` with any static server, or package the entry the way the
grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library in `vendor/`. The
game is plain static files (`game/index.html` + ES modules in `game/src/`)
and runs offline in any modern browser.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ddn7bre1&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
