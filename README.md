# Luxury Vanilla Coffee Room Scent Recipe

[![make.fun · u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)
[![rank](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/aangerk/vanilla-coffee-scent-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)
[![reward](https://make.fun/badge/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557/aangerk/vanilla-coffee-scent-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557)

One line: a toasted-praline simmer recipe for a vanilla-coffee room scent
from ordinary kitchen ingredients. See the bounty:
https://make.fun/bounty/u-kiencx-luxury-vanilla-coffee-room-scent-recipe-b1050557

## The entry (769 characters)

> Toasted Praline Espresso — room scent only, never for skin or drinking.
> One medium pan: 700 ml water, 45 g dry blend: 16 g whole coffee beans, cracked; 10 g flaked almonds; 7 g dark brown sugar; 6 g cocoa nibs; 3 g vanilla pod (1 pod), split, scraped; 2 g orange peel, no pith; 1 g crushed cardamom seeds.
> 1) On medium heat, dry-toast coffee, almonds and nibs 90 seconds, shaking, until almonds are pale gold. 2) Add water, sugar, orange and cardamom; bare-simmer at 85°C for 25 minutes, topping up to 700 ml. 3) Off heat, add vanilla, steep 10 minutes, then lowest heat; never boil it.
> Cracked beans stay deep, not bitter; almond bridges espresso to vanilla custard, cocoa darkens it, orange-cardamom leaves a clean patisserie finish. Supervise; discard after 3 hours.

## Why this recipe

- **Balance by form, not just weight:** coffee leads at 16 g but stays
  whole and merely cracked, so it perfumes deeply without the bitter,
  ashtray edge ground coffee gives a long simmer; the 3 g vanilla pod is
  added off the heat at the end, so its custard note survives instead of
  cooking flat — vanilla and coffee meet as equals in the air.
- **An original bridge:** 10 g flaked almonds, dry-toasted with the beans
  and cocoa nibs, turn the obvious coffee-plus-vanilla pairing into
  praline — almond is the hinge between espresso and vanilla custard,
  and the 90-second toast is a technique, not another spice.
- **Amounts that add up:** 16 + 10 + 7 + 6 + 3 + 2 + 1 = 45 g dry blend
  in 700 ml water, every ingredient weighed, with the small guards that
  make it reproducible (orange peel with no pith, topping back up to
  700 ml, a named 85°C bare simmer rather than "low heat").
- **Luxury kept in check:** brown sugar (7 g) and cocoa nibs (6 g) darken
  and sweeten; orange peel (2 g) and cardamom (1 g) are held low as a
  clean patisserie lift, never a citrus or spice takeover.
- **Safe and room-only:** water is the only carrier — no flammable
  solvents, nothing for skin or drinking — and it closes on practice:
  supervise the pan, discard after 3 hours.

## The program (`main.ts`)

Writes the recipe above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–799 characters (800 with the trailing newline, inside the
gate), that the dry-blend grams sum to 45 g, that every required element
is present, and that no flammable solvent or skin use appears.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 769 characters (770 with the trailing newline, 773 bytes
  UTF-8), inside the 1–800 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
