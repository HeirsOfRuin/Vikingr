// The free demo (VITE_DEMO=1, `npm run build:demo`): the full game with one limit, a stopping day for each start.
//  - Horik's days (830) stop on 1 March 832: two summers, the length the author chose (2026-11-20): 830 on another
//    man's bench, and 831 with the first chance of a ship of your own. The muster of 832 is a door, not an ending.
//  - Ragnarr's days (843) and the Great Army (865) stop on 1 March of the next year: one summer each (Josh,
//    2026-12-31, "the first year or 2 of the other start dates"). A second year would give away the start's own
//    payoff: the oarsman's first ship in 844, and York in 866.
// At the stopping day play stops and the life is kept: the end screen gives its save code, and the full game loads that
// code and goes on from the same morning. On Android the full app installs over the demo app and simply carries on.
import { dayOf } from '../engine/calendar';

export type DemoStart = 830 | 843 | 865;

/** The year each start's demo stops in, on 1 March. */
export const DEMO_END_YEAR: Record<DemoStart, number> = { 830: 832, 843: 844, 865: 866 };

/** The game's itch page on the account (renamed from edmodo1 to Heirs of Ruin, 2026-11-21): the demo's end screen,
 *  the title and the rating ask all link here. The one place the address is written. */
export const FULL_GAME_URL = 'https://heirs-of-ruin.itch.io/vikingr';

/** Which start a life began in: the later starts set their era's flags (engine/era.ts). */
export const demoStart = (flags: Record<string, number>): DemoStart => (flags.era865 ? 865 : flags.era843 ? 843 : 830);

export const demoEndDay = (flags: Record<string, number>): number => dayOf(DEMO_END_YEAR[demoStart(flags)], 59);

/** Whether this life has reached its start's stopping day. Always false outside the demo build. */
export const demoOver = (state: { day: number; flags: Record<string, number> }, demo: boolean = __DEMO__): boolean =>
  demo && state.day >= demoEndDay(state.flags);
