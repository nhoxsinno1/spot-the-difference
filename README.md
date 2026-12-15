[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nhoxsinno1/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/nhoxsinno1/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Twinlight: Spot the Difference

Two pictures that look the same — except they are not. **Twinlight** is a spot-the-difference
game with four hand-painted scenes, every pixel drawn in code on a canvas: no images, no fonts,
no network requests, just static files a browser loads offline.

## The scenes

1. **Harbor at Dusk** — 5 differences among boats, gulls and a striped lighthouse.
2. **Cozy Cabin** — 7 differences in a firelit room with a cat, a clock and a bookshelf.
3. **Market Street** — 9 differences across striped awnings, crates and bunting.
4. **Botanical Garden** — 12 differences hiding in the flower beds and glasshouse.

## How to play

- Click either panel where the two pictures disagree. A bright ring marks each find on both
  panels; a wrong click flashes a red ✗, shakes the frame and adds a mistake.
- The big counter always shows how many differences remain. Finish a scene for a star rating
  based on time, mistakes and hints used.
- **Hint** (button or `H`): a soft pulse circles near an unfound difference — 3 per scene,
  each costing score.
- Keyboard: arrows / `WASD` move the magnifier crosshair, `Enter` / `Space` marks a spot,
  `1`–`4` jump between scenes, `R` restarts the scene, `M` mutes the synthesised chimes.
- The timer pauses when the tab is hidden, so a coffee break never costs a star.

## Layout

- `game/index.html` — page shell and styles.
- `game/src/main.js` — boot, wiring and the animation loop.
- `game/src/gameState.js` — level state, scoring, timer, hints.
- `game/src/differences.js` — the difference data for every scene.
- `game/src/sceneHarbor.js`, `sceneCabin.js`, `sceneMarket.js`, `sceneGarden.js` — one painter
  per scene; each takes a set of difference toggles for the altered panel.
- `game/src/renderPanels.js` — panels, rings, particles and overlays.
- `game/src/inputControls.js` — mouse and keyboard.
- `game/src/soundEffects.js` — WebAudio chimes, synthesised, no audio files.
- `game/src/shots.js` — deterministic screenshot states (`?shot=cover|market|garden|complete`).
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored make.fun library.
- `serve.ts` — local play: `node serve.ts`, then open http://localhost:8080.

## Licence

MIT — see `LICENSE`.
