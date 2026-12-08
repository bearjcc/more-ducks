# Architecture

More Ducks is a browser incremental game: simulation and rules stay testable and data-driven; UI renders state and forwards input; content lives in tables under `src/data/`.

## Layers (import direction)

```
src/ui/*  →  src/game/*, src/engine/*  →  src/data/*
src/game/*  →  src/engine/*, src/data/*
```

Never import UI from game logic. Never import game from data tables.

| Area | Folder | Role |
|------|--------|------|
| Simulation | `src/engine/` | Entities, producers, reactors, currencies (third-party engine, local copy). |
| Rules | `src/game/` | Meta, economy, unlocks, save (v6), quack/answer flow, hype, regions, upgrades wiring. |
| Content | `src/data/` | Producers, upgrades, ducks, regions, hype, quacks, acts/eras, copy constants. |
| Presentation | `src/ui/` | HUD, chat, tabs, cards, modals, theme, audio hooks. |
| Audio | `src/audio/` | WebAudio samples and duck synth. |
| Entry | `src/main.js` | Boot, loop, wires game handlers to UI. |

## Paved paths

Use these instead of one-off markup or duplicate helpers.

| Need | Module |
|------|--------|
| Modals / settings / about shell | `src/ui/gameWindow.js` |
| Stroke SVG icons (tabs, cards, HUD) | `src/ui/icons.js` (`iconForTab`, `iconForProducer`, …) |
| Coin cost markup | `src/ui/coinMark.js` |
| Purchasable list cards (buy + cost) | `src/ui/cardList.js` |
| Settings merge / defaults | `mergeSettings()` in `src/game/save.js` (or meta settings helper) |
| Day / night theme | `src/ui/theme.js`; tests use `forceTheme()` in `scripts/lib/theme-capture.mjs` |
| Tunable balance numbers | `src/data/*` tables, not scattered UI constants |
| Stage contrast / stacking gates | `scripts/stage-a11y.test.mjs`, `scripts/lib/stage-a11y.mjs` |

## UI modules

- `render.js`: DOM cache, view mode, dock tabs, HUD chrome icon injection, toasts for unlocks.
- `chat.js`: QLM-style thread; hero surface.
- `shop.js` / `upgrades.js` / `hype.js` / `regions.js`: card lists; share `cardList.js`.
- `modal.js` / `ending.js` / `confirm.js`: narrative overlays via `gameWindow.js`.
- `dex.js` / `answerdex.js`: collection grids (in-world emoji in catalogue cells is content, not chrome).

## Save and settings

Save format v6: `src/game/save.js` migrates older saves. All settings reads/writes go through `mergeSettings()` so new keys get defaults without breaking installs.

## Tests

`npm test` runs Node unit tests and Playwright-backed layout/contrast captures. `npm run typecheck` uses `jsconfig.json` + JSDoc `@ts-check` on touched modules.