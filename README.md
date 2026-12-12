# The Cartographer's Descent

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/zymphotography/maze-game-01/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/zymphotography/maze-game-01/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

You are a cartographer with one lantern, descending into a maze that redraws
itself at every depth. The stone is dark beyond your light, but your map is
not: every corridor you walk is inked onto the chart at your side, so the way
back is always yours to read. Gather the fallen stars, find the glowing
stair down, and go deeper — each depth is larger, stranger, and lit in a
different colour.

An entry for make.fun's **Make the best maze game** bounty ($100, 50 places
paid). It runs offline in a desktop browser from static files: one
self-contained page, no network request, no build step.

## How to run

Open `game/index.html` in a desktop browser, or serve it:

```sh
node serve.ts
```

then open http://localhost:8080.

## How to play

- **WASD / arrow keys** walk (hold to keep going)
- **Click** a corridor to walk there along the route you have charted;
  on touch screens, swipe or use the on-screen pad
- **P / Esc** pause · **R** restart the depth · **M** mute

The chart fills in as you explore. The run is timed and every step counted;
stars are worth score, and clearing a depth grades the run on time, steps and
stars gathered before the next, deeper maze is drawn.

## The descent

- Mazes are generated per depth from a seed, so `?seed=7` always deals the
  same descent; the screenshots use `?shot=cover|play|deep|win&seed=7`.
- Deeper depths grow the maze and shift its palette; your best times are kept
  on the machine you play on.

---

<sub>Entered on [make.fun](https://make.fun/?ref=fptfxdyj&utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
