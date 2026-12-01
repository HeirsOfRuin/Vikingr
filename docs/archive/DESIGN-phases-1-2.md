# Vikingr: Phases 1 and 2 as built (2026-10-11 and 2026-10-12)

Moved verbatim from `docs/DESIGN.md` on 2026-12-01: what the first two phases
built (the engine, map and instruments; the year 830). The record, not the
game as it is now: everything since is in the decisions log and the frames.

---

## Phase 1 as built (2026-10-11)

### What exists
- **Stack:** Vite + Preact + TypeScript (strict), YAML content compiled to `src/content/bundle.json`, Zod schema, Vitest. PWA files and the Pages workflow (one-time setup: Settings > Pages > Source: GitHub Actions).
- **Map:** `tools/build-map.ts` turns Natural Earth land, lakes and rivers into a 468 × 360 tile grid (about 6.6 km a tile) from 16°W to 34°E, 45°N to 66.5°N. Biomes come from coarse zone polygons with domain warping. The output (`src/content/map.json`, 51 KB) is committed with its generator. Iceland, Iberia, the Mediterranean and Constantinople are outside the grid: they need a wider grid or regional insets later.
- **Places:** 30 real locations on the map; the 6 slice places are active and joined by 7 sea legs. Arriving somewhere teaches you the places next to it.
- **Engine (`src/engine/`):** calendar, conditions and effects (Adalia grammar), director (queued, arrival, sea, phase and hall triggers), voyage (daily wind, food, storms, foundering, encounters), duel, battle, raid (Phase 1 form: one surprise roll, then a shield-wall, then plunder), fame (deeds, telling, fading, verses, the legends table), share-out, the winter hall, the turn of the year, saves and `VIKR1.` save codes.
- **Instruments:** `validate` (links, references, lethal choices without `danger: true`, places off the map, unreachable places and scenes), `lint:style` (the lists in the style guide), `bot` (five policies, progress assertions), `measure:duel`, `measure:battle`, `smoke` (Chromium at 390 px, 18 screenshots), 34 unit tests.
- **UI:** title and new game, scene, report, muster, place with a mini map, voyage, duel, shield-wall, share-out, winter hall, death; tabs for the map, the hero, the crew and the saga.

### Measurements (all provisional)
**Shield-wall** (`measure:battle`, 1,000 battles a cell, "let the men handle it"):

| Scenario | Win | Lost | Broken off |
|---|---|---|---|
| Iona, 26 green men against 15 alert defenders | 100% | 0% | 0% |
| Bangor, surprised (15 levy) | 99% | 1% | 0% |
| Bangor, alert (29 levy) | 11% | 36% | 53% |
| Rival crew at sea, 26 against 20 | 97% | 3% | 0% |
| Equal crews, equal quality | 90% | 10% | 0% |

The hero went down in 8% of hard battles in the front rank, about 1% in the wall, and almost never behind it.

**Duels** (`measure:duel`, 3,000 holmgangs a cell, fighting on instinct): the hero at 16 wins 72% against Thorgils, 46% against an Irish champion and 83% against a farmer's boy. At 25 he wins 78–98%. Reading the opponent adds about 2–4 points: real, but small.

**Lives** (`bot`, 50 lives × 3 backgrounds, 10 years):

| Policy | Alive at 10 years | Fame | Raids | Battles won | Valhalla |
|---|---|---|---|---|---|
| Front rank (reckless) | 57% | 60 | 5.3 | 49% | 8% |
| In the wall (raider) | 85% | 47 | 5.6 | 44% | 1% |
| Behind the wall (coward) | 94% | 36 | 4.5 | 35% | 0% |
| Stays home | 98% | 11 | 0 | — | 0% |

The front rank buys fame with risk, as §1 intends.

### Found and fixed by the instruments
- **The year skipped:** after a winter in the hall the calendar jumped a whole year. Found by a unit test. It had also halved the bot's real play time.
- **Drowning:** about a quarter of lives drowned, so storm frequency and damage were cut and winter repairs added.
- **Order choice:** veterans lost to an equal levy, and "let the men handle it" always picked the wedge. Crew quality now also reduces blows taken, and the auto-picker scores morale, not raw losses.
- **Reading the opponent did nothing:** unread opponents were already 40% known. Unread is now a guess.
- **Instinct was too good:** it beat careful play. It now acts randomly 30% of the time, and skilled foes counter the hero's favourite move.
- **Instinct fought to the death in a holmgang:** it now stops once, when the hero is badly hurt, to offer the yield.

### Known gaps to carry into Phase 2
1. **The economy is thin:** about 3–6 marks of plunder a year, and battles in raids are won less than half the time across a life. Raid targets are too few and Bangor is a trap. Needs the full raid approach (§11.3), more targets, trade, and an economy pass (`docs/ECONOMY.md`).
2. **"Let the men handle it" is stronger than random play in the wall**, so fighting by hand needs a reason. Phase 2 should show a by-hand player beating the auto-picker.
3. **Duel deaths come mostly from the placeholder hall quarrel.** Its frequency and lethality are placeholder.
4. **Judgment** is a one-line formula (§14). The saga screen is a stub.
5. **Missing systems:** wounds on named men, nicknames, flyting, boasts, omens, feuds, marriage and rank are designed but not built.
6. **All 9 scenes are placeholders**, marked as such.

## Phase 2 as built: the year 830 (2026-10-12)

### What exists
- **The younger son's year, written in full:** 11 files in `content/scenes/830/`, from the boyhood (age 8) to the spring of 831.
  - Boyhood (4 scenes), the muster (3), the crossing pool (8), Birsay (2), Iona (7), Bangor (7), the way home and the homecoming (5), Yule (7), the holmgang (4), spring 831 (2), and a mourning scene for each of the four bench-mates.
  - 24 banter lines.
  - The calibration scenes have been folded into the real year and retired. The title screen's preview list is now **Play from a chapter** (Iona, Bangor, Yule), for playtesting; nothing played there is saved.
- **Bangor is the gate:**
  - Ásgeir's fate is rolled at the start of a life (`fate.asgeir_falls`, 50%).
  - Standing at his shoulder turns a death into a maiming.
  - **Command routes:** a speech, the deeds the men saw, Ketill's word, first blood against Steinarr, or Ásgeir naming him. Otherwise he serves on, under Ásgeir or Steinarr.
- **Spring 831:**
  - **In command:** he takes the Raven out again.
  - **At the oar:** he can get the jarl's old karvi through Ásgeir, or by asking himself; buy a karvi; or take his bench again.
  - The bench-mates swear to him, or leave, by loyalty.
- **Engine additions this round:**
  - effects: `captain` and `ship`; `queue` with zero days;
  - service pacing: the captain sails on 1 May and hauls up on 1 September, and goes west the way he went last year when no scene says otherwise;
  - first-blood duels leave light wounds only;
  - his grandfather's sword hits harder;
  - spring scenes open after the chapter card has been read.
- **Instruments:**
  - `npm run measure:830`;
  - a smoke test that plays the whole year in the browser (26 screenshots);
  - 8 new tests (42 in all);
  - the style lint now reads banter, boasts and effects nested inside `if`.

### Measurements (300 lives per policy; scene choices are random, so this is a careless player)
| | Raider | Random |
|---|---|---|
| Alive at spring 831 | 97% | 95% |
| Ásgeir's fate on him | 44% | 45% |
| Took command at Bangor | 21% | 15% |
| A ship of his own in 831 | 40% | 33% |
| Grautr (Porridge) | 38% | 38% |
| Other names | 11 others, 1–11% each | the same |

Economy: `docs/ECONOMY.md`.

### Known gaps
1. **Grautr is the commonest name**, because a careless player loses the flyting. A deliberate player wins it more often. Watch this in the playtest.
2. **Hand play against auto-resolve** in the shield-wall has not been re-measured since the economy and Bangor changes.
3. **Not yet ported from Adalia:** the scripted plans and transcripts.
4. **The outlaw and the freedman's son** still start in the Phase 1 sandbox, with placeholder scenes.
5. **Art still needed** for regeneration and for new scenes, as listed in `docs/ART.md`.
