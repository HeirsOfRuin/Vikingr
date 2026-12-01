# Vikingr: working rules

A turn-based RPG of one man's life in the 9th century, from nothing to sea king
and, if he dies well, Valhalla. **Shipped:** version 1.0 on itch.io at USD 2
(2026-11-13); a free demo (830 to the spring of 832) on GitHub Pages
(2026-11-21). 646 written scenes, three eras (830, 843, 865), a real-coastline
map. Players have saves: treat every change as a change to a live game.

## Read first, every session
1. `docs/STATUS.md`: where the game is, what waits on the author, what is open.
2. `docs/DESIGN.md` sections 0 to 1a (decisions, pillars, tone and content
   lines), its decisions log since 1.0 and its Rejected table. The rest of the
   design (61 KB in all) by section when the work touches it. Decisions before
   1.0 are in `docs/archive/DESIGN-decisions-to-1.0.md`: they still hold, so
   search there before changing a system.
3. `content/style-guide.md` before writing or editing any player-facing text.
4. The `docs/FRAME-*.md` for the system the work touches.

## Who you are working for
- Josh designs and plays; he does not read the code. Answer first, in plain
  words: what changed in the game, not which functions moved.
- Ask when the decision is his: look, balance, story, what goes in. Do the
  obvious engineering yourself.
- Show, do not claim: screenshots for anything visual, tests and numbers (with
  run counts) for the rest. Say which checks ran, what you could not check, and
  what did not reproduce.

## Hard rules
- Built with the HeirsOfRuin game-building skills (`Game-Workshop/skills/`):
  read `game-building/SKILL.md` before writing game logic and
  `game-narrative/SKILL.md` before writing scenes.
- **The public site is the demo, never the full game** (Josh, 2026-11-21:
  "make the public pages point at the demo"). `.github/workflows/pages.yml`
  builds `build:pwa:demo` and refuses anything else. The full game ships only
  through itch.io.
- **Saves are contracts.** `src/engine/save.ts`: format `vikingr-save`,
  `SAVE_VERSION` with a migration chain; `fromSave` repairs saves after content
  changes (a removed scene is skipped with a warning). `tests/fixtures/saves/`
  holds saves and save codes written by the builds that shipped (1.0 at
  `ca4b12e`, the current build of 2026-11-21 at `6d850e2`);
  `tests/engine/save-fixtures.test.ts` loads each and plays a year on. A
  round trip of today's save cannot catch new code reading a field an old save
  never wrote: these do (proved 2026-12-01). Never edit a fixture to pass; fix
  `fromSave`. Before each release that changes the state, run
  `tools/make-save-fixture.ts` in a worktree of the build being replaced, and
  commit what it writes. Never rename the format or the storage key.
- **Content lines** (DESIGN §1a): sexual violence is acknowledged in implication
  and aftermath, never depicted, never a player action. Killing children is
  never shown or offered. Slavery is a player choice, never required, never
  glorified, with consequences. One content note on the title screen; no gore
  slider.
- **History is not borrowed from the shows** (DESIGN §1a): no horned helmets,
  no compressed decades; real places, events and figures as they were. The
  gods are in the weather: every omen has an explanation without them, and the
  game never says which reading is true until the end.
- Humour comes from people, never from the narrator. `npm run lint:style`
  enforces the style guide's lists.
- The map is generated: `npm run map` (Natural Earth, cached in `.map-cache/`).
  Change the generator, not its output.
- Every commit runs `npm run check` first; read each check's verdict line, not
  only its exit code. Numbers in a commit message carry their run counts.
  Stage files by name, never `git add -A`.
- Update `docs/STATUS.md` in the same commit: add what was done, delete what is
  no longer true, keep it under about 40 lines.
- A bug fix comes with a test that fails on the old code (Josh's saves are the
  best reproductions: `tests/engine/playtest*.test.ts`, `save-review.test.ts`).
  To prove it fails, copy the fix aside and restore the old file; never
  `git stash`.
- Change only what was asked. A fault seen in passing goes in STATUS.md.
- Decisions go in DESIGN's decisions log with Josh's words quoted; ideas he
  turns down go in its Rejected table. Only Josh makes a rule.
- Scratch files are `tools/_*.ts` or `*.tmp.*` and are never committed (three
  were committed once). `dist/`, `out/`, `release/` are output.
- Do not open a pull request unless Josh asks.

## Running and testing
- `npm run content` first on a fresh clone (the check does not build the
  content bundle it typechecks against).
- `npm run check`: typecheck, tests, validate, style lint, render scan,
  continuity, the gauntlet (fast), 100 bot lives of 10 years.
- `npm run build:dev && npm run smoke`: Chromium at phone size, screenshots in
  `smoke-out/`; look at them after any screen change.
- Balance: `npm run measure:<battle|duel|trade|power|pace|...>` for the system
  touched; `npm run gauntlet:all` for the full invariant and save-fuzz run.
- Release: `npm run build:itch` (full game), `build:itch:demo`, `build:app`
  (Android). The version is `package.json`'s.

Write for a reader who was not there: plain words, the failure behind each
rule, the number that was measured. If this file contradicts what Josh says
now, Josh wins; update this file.
