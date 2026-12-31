// The end of the free demo (src/ui/demo.ts): what the first years made of him, and the save code that carries the life
// into the full game. Nothing is lost: the life stays saved in this browser too. Each start stops at its own spring
// (832, 844, 866) and is told so; the copy works inside itch's frame (copyText.ts).
import { useState } from 'preact/hooks';
import type { ContentBundle } from '../../content/schema';
import type { GameState } from '../../engine/state';
import { toSave } from '../../engine/save';
import { encodeSaveCode } from '../../engine/savecode';
import { livingFame } from '../../engine/fame';
import { formatSilverShort } from '../../engine/format';
import { DEMO_END_YEAR, FULL_GAME_URL, demoStart } from '../demo';
import { copyText } from '../copyText';
import { reckoning } from '../../engine/saga';
import { RateAsk } from './RateAsk';

export function DemoEnd({ content, state, onTitle }: { content: ContentBundle; state: GameState; onTitle: () => void }) {
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const copy = async (plain: boolean) => {
    const c = await encodeSaveCode(toSave(state, content), plain ? { plain: true } : undefined);
    setCode(c);
    const done = await copyText(c, document.getElementById('save-code') as HTMLTextAreaElement | null);
    setMsg(done === 'copied' ? `Copied: ${c.length} characters. Keep it somewhere safe.` : 'This page is not allowed to copy. The code below is selected: copy it by hand.');
  };
  const name = state.hero.name;
  const ships = state.ships.length;
  const start = demoStart(state.flags);
  const year = DEMO_END_YEAR[start];
  // where he is on that morning differs by start and by life: the later starts' words say nothing of where he wintered
  const told = {
    830: {
      scene: `The ice is off the fjord and the war-arrow is going round the farms. Men are asking whose ship they will row in this summer, and some of them are asking for ${name}.`,
      ahead: 'the third summer and every one after it, to the Frankish rivers, the Irish ship-forts, the Great Army in England, land of your own, and a son to carry the saga on',
    },
    843: {
      scene: `The winter is breaking, wherever it found you. Men are talking of the Loire and the Seine, of Hastein's island, and of who will have a ship of his own this year; some of them are talking of ${name}.`,
      ahead: 'the summers after this one, Paris in 845, the rivers of Frankia, the Irish ship-forts, the Great Army in England, land of your own, and a son to carry the saga on',
    },
    865: {
      scene: `The winter is breaking, wherever it found you. In East Anglia the army that came over in the autumn has horses now, and the talk is of the north, and of York. Some of the talk is of ${name}.`,
      ahead: 'York, Wessex, the long war for England, and in the end land of your own, and a son to carry the saga on',
    },
  }[start];
  return (
    <main class="screen">
      <h1>Spring, {year}</h1>
      <p>{told.scene}</p>
      <p>This is where the demo ends. Your life goes on in the full game: {told.ahead}.</p>
      {/* what men say of him so far, as the death page tells a whole life (saga.ts reckoning; Josh, 2026-11-21: "it ends
          with the rate me page (like in the full build) and the save exporter") */}
      <h3>What men say of you</h3>
      {reckoning(state, content).map((l, i) => <p key={i} class="small">{l}</p>)}
      <RateAsk at="demo-end" />
      <div class="card sans small">
        <dl class="kv">
          <dt>Fame</dt><dd>{Math.round(livingFame(state))}</dd>
          <dt>Silver</dt><dd>{formatSilverShort(state.silver)}</dd>
          <dt>Ships</dt><dd>{ships ? `${ships}` : 'none of your own yet'}</dd>
          <dt>Deeds</dt><dd>{state.deeds.length}</dd>
        </dl>
      </div>
      <h3>Take your life with you</h3>
      <p class="small sans">Copy your save code, then open the full game and choose <b>Load a saved life</b>. You go on from this same morning.</p>
      <div class="choices">
        <button class="choice primary" onClick={() => copy(false)}><span class="txt">Copy my save code</span></button>
        <button class="choice" onClick={() => copy(true)}><span class="txt">Copy it in plain letters (longer)</span></button>
        {/* always in the page, so the copy can select it on the same tap; not read-only, so a phone can select it by hand */}
        <textarea id="save-code" placeholder="Your save code appears here." value={code} spellcheck={false} inputMode="none" onInput={(e) => { (e.currentTarget as HTMLTextAreaElement).value = code; }} />
        {msg && <p class="small sans">{msg}</p>}
        <a class="choice" href={FULL_GAME_URL} target="_blank" rel="noopener"><span class="txt">Get the full game<span class="hint">The years after {year - 1}, to 878</span></span></a>
        <button class="choice" onClick={onTitle}><span class="txt">Back to the title</span></button>
      </div>
      <p class="muted small sans">Your life is also still saved in this browser.</p>
    </main>
  );
}
