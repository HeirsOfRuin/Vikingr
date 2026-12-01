# Vikingr: status

What a new session needs before it starts. Updated in every commit: add what
was done, delete what is no longer true, keep it under about 40 lines (git
keeps the history).

## Where it is
Version 1.0, sold on itch.io (USD 2, 2026-11-13). The free demo (830 to the
spring of 832) is the public Pages site and ends with the reckoning of the
life, the rating ask and the save exporter (2026-11-21). An Android build of
the full game is made by GitHub (2026-11-20).

## Waiting on the author
- What comes next is not recorded. `docs/FRAME-NEXT.md` (diplomacy, family,
  great fleets, eras, new ports) was framed on 2026-10-21; much of it has
  since been built (the 843 and 865 eras, lineage, the Mediterranean). Ask
  which parts remain wanted before building any of it.

## Open
- **No fixture from the shipped build.** The save tests round-trip the current
  version only (`tests/engine/engine.test.ts`, `kit.test.ts`). Players hold
  1.0 saves; write a fixture from the 1.0 build (a save, and a save code) and a
  test that it loads and plays on, before the next save-touching change.
- `npm run check` fails on a fresh clone (typecheck: no `src/content/bundle.json`)
  until `npm run content` has run; the check does not build its own input.
- `docs/DESIGN.md` is 132 KB (74 KB the decisions log). Splitting the log's
  older rows into `docs/archive/` would cut what a session reads.

## Recently done (newest first)
- 2026-12-01: this file, CLAUDE.md, a Rejected table in DESIGN.
- 2026-11-21: the demo merged from another session; the rating ask ends it;
  the public site is the demo. Store copy: 646 scenes, nine boyhoods.
- 2026-11-20: an Android app for the full game; a free demo that carries into
  the full game; a download; the paid launch page.
- 2026-11-15: each way of being raised has its own boyhood.
- 2026-11-13: release 1.0 for itch.io; the sea-jarldom.
