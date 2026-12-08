# Design system (in-game UI)

Visual rules for the live HUD, dock, and management panels. Tokens live in `styles/tokens.css` (generated palette) and component rules in `styles/main.css`. Modal chrome follows `gameWindow` patterns in `styles/main.css` (`.gamewin-*`).

## Hierarchy

1. **Hero:** chat with the duck (thread + input). Largest vertical share on phone portrait.
2. **HUD:** duck and coin counts as display typography; minimal boxes.
3. **Secondary:** upgrade/flock/marketing lists when the player opens a dock tab.
4. **Settings:** rare toggles (theme, motion, audio, buy mode) only in Settings / About.

## Tokens

- Sky/water/grass/sunlight/bread/reeds scales from `tokens.css`; day/night shifts via `--brand-*` animation on `data-time`.
- Semantic: `--good` (affordable/success), `--bad`, `--accent` (rewards, not decoration), `--muted`, `--ink`.
- Display numbers: `var(--font-display)` with tabular nums on rates and costs.

## Icons

One filled sticker set: `assets/icons/svg/` (chunky shapes, `#294039` outline stroke, flat fills). `src/ui/icons.js` maps game ids via `assets/icons/map.json` and renders `<img class="gw-sticker">` so colours stay faithful (no `currentColor` tints). Modal chrome (close, audio tiles) keeps thin stroke glyphs (`gw-icon--stroke`).

Outline weight is baked per asset at the 64×64 artboard (outline class ~8 units ≈ 12.5% of the frame). Scale in CSS only; do not restroke in the browser.

| Surface | Width |
|--------|--------|
| HUD (phone) | 20px |
| HUD (≥900px) | 24px |
| Dock tabs | 24px |
| Shop cards | 36px (max 40px) |

Night: one theme rule on `.gw-sticker` adds a thin light halo (`drop-shadow` from `--highlight`) so `#294039` rims stay visible on navy panels.

No emoji in tabs, card headers, dashboard stat glyphs, or feed button.

- Coin spends: `coinMark.js` (unchanged brand coin image + labels).
- App / PWA: `assets/favicon.svg` and prepared PNGs (same duck family as `duck.svg` sticker).

## Radius and surfaces

- Game panels use flat rows with hairline dividers (`--row-divider`), not nested cards.
- Border-radius is purposeful: dock tabs and round controls only where touch targets need it; list rows stay square.
- At most one container level per group; no metric card grids.

## Pills and badges

Allowed only for **changing** or **attention** state: hype decay animation, affordable row tint (`is-affordable`), dock notification dot, strike badge on quacks. No badge for static "owned" or "tap to buy". Owned/maxed purchases use muted title + plain "Owned" / "Active" text.

## Copy on cards

From `cardCopy.js`:

- **Effect line:** terse math/stat line (digits allowed).
- **Flavour:** humour only; no numbers or equation symbols in flavour text.

## Motion

Respect `prefers-reduced-motion` and Settings override (`body.force-reduce-motion`). Purchase flash and hungry feed wobble are short; hype decay pulses only while decaying.

## References

Incremental peers: Tap Titans 2 (primary), Cell to Singularity, Egg Inc, AdVenture Capitalist. Tone: QLM satire, duck humour in flavour and catalogue content, not in chrome labels.