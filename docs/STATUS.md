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
- Nothing. Josh, 2026-12-01: "They are being played online and may be updated
  in the future." No feature work is planned; a change comes from Josh, and
  every change protects players' saves (the fixtures below).

## Open
- `npm run check` fails on a fresh clone (typecheck: no `src/content/bundle.json`)
  until `npm run content` has run; the check does not build its own input.

## Recently done (newest first)
- 2026-12-01: save fixtures from the two shipped builds (1.0 at ca4b12e, the
  current build, 6d850e2 of 2026-11-21), six lives each, and a test that loads each and
  plays a year on. DESIGN 132 KB -> 61 KB: decisions before 1.0 and the
  October phase notes moved verbatim to `docs/archive/`.
- 2026-12-01: this file, CLAUDE.md, a Rejected table in DESIGN.
- 2026-11-21: the demo merged from another session; the rating ask ends it;
  the public site is the demo. Store copy: 646 scenes, nine boyhoods.
- 2026-11-20: an Android app for the full game; a free demo that carries into
  the full game; a download; the paid launch page.
- 2026-11-15: each way of being raised has its own boyhood.
- 2026-11-13: release 1.0 for itch.io; the sea-jarldom.
