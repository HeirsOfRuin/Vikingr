import { describe, it, expect } from 'vitest';
import { content } from '../helpers';
import { playLife } from '../../tools/bot-lib';
import { newGame } from '../../src/engine/index';
import { dayOf, dateOf } from '../../src/engine/calendar';
import { toSave, fromSave } from '../../src/engine/save';
import { encodeSaveCode, decodeSaveCode } from '../../src/engine/savecode';
import { reckoning } from '../../src/engine/saga';
import { DEMO_END_YEAR, demoEndDay, demoOver, demoStart, type DemoStart } from '../../src/ui/demo';
import { copyText } from '../../src/ui/copyText';

(globalThis as { __DEMO__?: boolean }).__DEMO__ = false;

// Josh, 2026-12-31: the demo plays "the first year or 2 of the other start dates" as well as 830 to the spring of 832
describe('the free demo', () => {
  it('stops each start on 1 March of its own year, and never outside the demo build', () => {
    for (const era of [830, 843, 865] as DemoStart[]) {
      const s = newGame(content, { background: 'younger_son', seed: 3, name: 'Bot', ...(era === 830 ? {} : { era }) });
      expect(demoStart(s.flags)).toBe(era);
      expect(demoEndDay(s.flags)).toBe(dayOf(DEMO_END_YEAR[era], 59));
      expect(demoOver({ day: demoEndDay(s.flags), flags: s.flags }, true)).toBe(true);
      expect(demoOver({ day: demoEndDay(s.flags) - 1, flags: s.flags }, true)).toBe(false);
      expect(demoOver({ day: demoEndDay(s.flags), flags: s.flags }, false)).toBe(false);
    }
  });

  for (const era of [830, 843, 865] as DemoStart[]) {
    it(`a life from ${era} reaches its stopping day, says how many summers it went viking, and its code loads in the full game`, async () => {
      let reached = 0;
      for (const policy of ['raider', 'homebody', 'reckless'] as const) {
        const r = playLife(content, policy, 4100 + era, 6, 'younger_son', (s) => demoOver(s, true), era === 830 ? undefined : { era });
        expect(r.error, r.error ?? '').toBeFalsy();
        if (r.state.death) continue;
        reached++;
        const s = r.state;
        expect(dateOf(s.day).year).toBe(DEMO_END_YEAR[era]);
        const summers = DEMO_END_YEAR[era] - era;
        expect(reckoning(s, content)[0]).toMatch(summers === 1 ? /has gone viking one summer\./ : new RegExp(`has gone viking ${summers} summers\\.`));
        const back = fromSave(await decodeSaveCode(await encodeSaveCode(toSave(s, content))), content).state;
        expect(back.day).toBe(s.day);
        expect(back.flags).toEqual(s.flags);
      }
      expect(reached).toBeGreaterThan(0);
    });
  }
});

describe('copying a save code', () => {
  const box = () => ({ value: '', focus() {}, select() {}, setSelectionRange() {} }) as unknown as HTMLTextAreaElement;
  it('copies with the old command inside a frame that refuses the clipboard, as on itch', async () => {
    const a = box();
    expect(await copyText('VIKR2~x', a, { exec: () => true, write: () => Promise.reject(new Error('NotAllowed')) })).toBe('copied');
    expect(a.value).toBe('VIKR2~x');
  });
  it('leaves the code selected when both ways are refused', async () => {
    expect(await copyText('VIKR2~x', box(), { exec: () => false, write: () => Promise.reject(new Error('no')) })).toBe('selected');
  });
});
