// Saves are contracts. Every file in tests/fixtures/saves was written by a build
// that shipped (tools/make-save-fixture.ts, run in a worktree of that build):
//   1.0.0-ca4b12e: the 1.0 release commit, 2026-11-13 (the four commits after it that
//     night changed no state or save code, so their saves have this shape);
//   1.0.0-6d850e2: the current build, 2026-11-21 (the demo site's since then).
// A round trip of today's save (engine.test.ts) cannot catch new code that reads a
// field an older save never wrote: these can. Each must load, satisfy the gauntlet's
// invariants, and play on for a year without a dead end. Never edit a fixture to make
// it pass; fix the loader (fromSave) instead. Add a set from every build that ships
// a change to the state.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { content } from '../helpers';
import { fromSave, toSave } from '../../src/engine/save';
import { decodeSaveCode } from '../../src/engine/savecode';
import { act } from '../../src/engine/index';
import { dateOf } from '../../src/engine/calendar';
import { RngCursor, seedRng } from '../../src/engine/rng';
import { Bot } from '../../tools/bot-lib';
import { checkStep } from '../../tools/gauntlet/invariants';
import type { GameState } from '../../src/engine/state';

const DIR = join(import.meta.dirname, '..', 'fixtures', 'saves');
const saves = readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();

const errors = (prev: GameState | null, s: GameState) => checkStep(prev, s, content).filter((p) => p.severity === 'error');

describe('save fixtures from shipped builds', () => {
  it('has fixtures from the 1.0 release and the current build', () => {
    expect(saves.filter((f) => f.startsWith('1.0.0-ca4b12e-')).length).toBeGreaterThanOrEqual(6);
    expect(saves.filter((f) => f.startsWith('1.0.0-6d850e2-')).length).toBeGreaterThanOrEqual(6);
  });

  for (const file of saves) {
    describe(file, () => {
      const raw = JSON.parse(readFileSync(join(DIR, file), 'utf8'));

      it('loads, keeps its invariants and saves again unchanged', () => {
        const { state } = fromSave(raw, content);
        expect(errors(null, state)).toEqual([]);
        expect(fromSave(JSON.parse(JSON.stringify(toSave(state, content))), content).state).toEqual(state);
      });

      // A save code keeps only the newest journal lines (compact() in savecode.ts), by
      // design, to stay short: everything else must come back the same.
      it('loads from its save code as from its JSON, journal shortened', async () => {
        const code = readFileSync(join(DIR, file.replace(/\.json$/, '.code.txt')), 'utf8');
        const fromCode = fromSave(await decodeSaveCode(code), content).state;
        const fromJson = fromSave(raw, content).state;
        expect(fromJson.journal.slice(-fromCode.journal.length)).toEqual(fromCode.journal);
        expect(fromCode.journal.length).toBeGreaterThan(0);
        expect({ ...fromCode, journal: [] }).toEqual({ ...fromJson, journal: [] });
      });

      it('plays on for a year', () => {
        let state = fromSave(raw, content).state;
        const startDay = state.day;
        const endYear = dateOf(state.day).year + 1;
        const bot = new Bot('raider', new RngCursor(seedRng(7)));
        let steps = 0;
        while (!state.death && dateOf(state.day).year < endYear && steps < 5000) {
          const a = bot.choose(state, content);
          expect(a, `dead end at day ${state.day}`).not.toBeNull();
          const next = act(content, state, a!);
          expect(errors(state, next), `day ${next.day}`).toEqual([]);
          state = next;
          steps++;
        }
        expect(state.death || state.day > startDay, 'the clock moved').toBeTruthy();
        expect(steps).toBeLessThan(5000);
      });
    });
  }
});
