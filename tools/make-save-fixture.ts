// Writes save fixtures from the build it runs in: the exact JSON the game keeps
// in the browser (toSave) and the save code a player copies out (Menu > Save as
// text), for a handful of lives at different points.
//
//   npx tsx tools/make-save-fixture.ts --label 1.0.0 --out tests/fixtures/saves
//
// Saves are contracts: players hold saves from every build that shipped, and a
// change that breaks one passes every round-trip test, because a round trip only
// proves today's code reads today's saves. Run this in a worktree of the build
// that shipped (it uses only APIs Vikingr 1.0 already had), then commit what it
// writes; tests/engine/save-fixtures.test.ts loads every fixture and plays on.
//
// The lives are bot lives, chosen to reach the parts of the state that later
// code is most likely to read: a long 830 life with ships and men, the other two
// backgrounds, a life that has just reached the demo's end (1 March 832), and
// both later eras.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent } from './content-loader';
import { BOT_OPTS, playLife, type Policy } from './bot-lib';
import { toSave } from '../src/engine/save';
import { encodeSaveCode } from '../src/engine/savecode';
import { dayOf } from '../src/engine/calendar';
import type { GameState } from '../src/engine/state';

const args = process.argv.slice(2);
const arg = (k: string) => {
  const i = args.indexOf(`--${k}`);
  if (i < 0 || !args[i + 1]) throw new Error(`--${k} is required`);
  return args[i + 1]!;
};
const label = arg('label');
const out = arg('out');
mkdirSync(out, { recursive: true });

const content = loadContent();
const DEMO_END = dayOf(832, 59);

interface Case { name: string; policy: Policy; background: string; years: number; era?: 830 | 843 | 865; until?: (s: GameState) => boolean; ambitious?: boolean }
const CASES: Case[] = [
  { name: '830-younger_son-raider-8y', policy: 'raider', background: 'younger_son', years: 8, ambitious: true },
  { name: '830-outlaw-homebody-4y', policy: 'homebody', background: 'outlaw', years: 4 },
  { name: '830-freedman-random-3y', policy: 'random', background: 'freedman', years: 3 },
  { name: '830-demo-end', policy: 'raider', background: 'younger_son', years: 3, until: (s) => s.day >= DEMO_END },
  { name: '843-younger_son-raider-3y', policy: 'raider', background: 'younger_son', years: 3, era: 843 },
  { name: '865-younger_son-raider-3y', policy: 'raider', background: 'younger_son', years: 3, era: 865 },
];

let written = 0;
for (const c of CASES) {
  BOT_OPTS.ambitious = !!c.ambitious;
  // a living hero: the save a player resumes. Try seeds until the life is alive at the end.
  let life = null;
  for (let seed = 1001; seed < 1041 && !life; seed++) {
    const r = playLife(content, c.policy, seed, c.years, c.background, c.until, c.era ? { era: c.era } : undefined);
    if (!r.error && !r.state.death) life = { seed, state: r.state, years: r.years };
  }
  if (!life) throw new Error(`${c.name}: no living hero in 40 seeds`);
  const save = toSave(life.state, content);
  const base = join(out, `${label}-${c.name}`);
  writeFileSync(`${base}.json`, JSON.stringify(save) + '\n');
  writeFileSync(`${base}.code.txt`, (await encodeSaveCode(save)) + '\n');
  written++;
  console.log(`${base}: seed ${life.seed}, ${life.years} years, day ${life.state.day}, content ${content.hash}`);
}
console.log(`make-save-fixture: ${written} of ${CASES.length} lives written for ${label}`);
