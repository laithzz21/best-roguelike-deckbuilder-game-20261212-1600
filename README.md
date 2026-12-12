# Tidebound Reliquary

[![make.fun competition](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/laithzz21/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600/leaderboard)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/laithzz21/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600/leaderboard)

An original roguelike deckbuilder in a single self-contained HTML file.
The archive drowned a century ago, but its catalogue still bites. You are
its lantern-cartographer: chart a path through flooded rooms, fight what
nests in the stacks with a deck of ink-and-tide cards, draft new cards
after every battle, and take the Last Shelf from its Keeper.

## How to play

Open `game/index.html` in desktop Chrome — it plays fully offline, no
downloads, no network requests. Add `?seed=42` for a different map.

- **Map:** click a glowing room to enter it. Battles draft a card, elites
  guard richer rewards, rest rooms heal or upgrade a card, caches hide
  gold. The boss room at the top ends the run — win or lose.
- **Battle:** you have **3 Energy** each turn. Click a card (or press
  **1–9**) to play it; attack cards ask you to click a target when several
  enemies stand. Read each enemy's **intent** above its head — sword means
  it attacks for that much, shield means it gains Block, and so on.
  Press **E** (or End turn) to let the enemies act.
- **Deckbuilding:** after each victory, draft **1 of 3** new cards (or skip
  to keep the deck lean). Block stops damage for one turn, Vulnerable
  makes a foe take +50% damage, Weak cuts attack damage by 25%, and Silt
  ticks down like poison. Rest rooms upgrade a card permanently.
- **Win / lose:** defeat the **Keeper of the Last Shelf** to win the run;
  if your HP hits 0, the tide keeps you. Either way, restart a fresh run
  from the end screen.

Screenshot staging is reproducible: `?shot=cover|battle|map|reward&seed=7`
(see `shots.json`).

## Handing in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with `buildDossier` from `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
