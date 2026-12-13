# LANTERN TIDE — 60 fish · 8 waters · 24 lures · 12 rods · 36 orders · 48 medals

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/ray5367/lantern-tide-fishing/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/ray5367/lantern-tide-fishing/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A lantern-boat fishing game about one rule:

**DEEPER WATER, RARER FISH — EVERY 10 M DOWN DOUBLES THE PRICE**

`PRICE = BASE 48 x DEPTH x32 x STREAK x1.63 = 3120 COIN` — a Royal Lantern
Cod at 50 m, priced on screen before you ever land it. The shallows pay
2 coin a fish and never snap your line. The Abyss Gate at 80 m pays
256x base and snaps it if you hold half a second too long. Every cast
is a choice about how deep your nerve goes.

## Scope (counted from the data tables, printed in the footer)

- **60 fish** — 12 families x 5 tiers (Pale, Bright, Gilded, Royal,
  Abyssal), each with its own price, home depth, weight and fight.
- **8 waters** — Reed Shallows 5 m to Abyss Gate 80 m, each doubling
  the price every 10 m down.
- **24 lures** — 6 colours x 4 kinds; spoons pull rarer tiers.
- **12 rods** — longer rods reach deeper water and forgive more
  over-tension before the line snaps.
- **36 market orders** — named buyers want named fish, pay on delivery.
- **48 medals** — 12 deeds x 4 grades, from First Light to Lantern.
- **8 weathers** — drizzle raises fish, moonlight stirs abyssal tiers,
  a storm edge pays 1.4x and snaps lines.

## How to fish

1. `1`-`8` pick a water (your rod must reach it), `Q`/`E` swap lure.
2. Hold `SPACE` (or mouse) to charge the cast, release to throw.
3. Wait for the bite, press `SPACE` inside the hook window.
4. The reel fight: hold to reel, release to breathe. Keep the tension
   needle in the green to drain the fish's stamina. Past the red, the
   line snaps — and the game tells you by how many tenths of a second.
5. `C` opens the almanac of all 60 fish. `L` closes the day: a ledger
   breaks the day down by water and tier, grades it S/A/B/C/D, counts
   medals, and the shop sells the next rod and lure (`B` to buy).
6. `ENTER` starts the next day, `R` is instant restart, `M` mutes.

A day runs 06:00-22:00 with 20 energy. Streaks multiply every price,
orders pay on top, and **the lake remembers** every cast, catch and
snapped line across days — the memory panel never resets.

## Run it

Static files, no build step, no network: serve `game/` with any static
server, or `node serve.ts` and open http://localhost:8080.
`node main.ts` hands the entry in: it copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with the vendored make.fun library.

## Structure (one job per file)

```
game/src/content/   fishTable, watersAndWeather, tackleTable, ordersAndMedals
game/src/sim/       gameState, castAndReel, marketDay
game/src/render/    paintScene (vista, boat, fish painter)
game/src/ui/        hud, playScreen, screens (title, codex, ledger)
game/src/memory/    lakeMemory — the lake remembers
game/src/audio/     synthEngine — WebAudio plucks, splash, ambient pad
game/src/shots/     stageShot — deterministic ?shot=1..4 scenes
main.ts             hand-in program (Node 22)
vendor/             makefun-game.ts, unchanged from the kit
```

All art is painted on canvas, all sound is synthesised — no image or
audio files. Original names, art and music throughout. MIT licensed.
