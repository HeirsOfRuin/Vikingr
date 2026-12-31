// Copying a save code where the page may not be allowed to. itch.io runs the game in a frame, and its phone app
// refuses the clipboard API; a Knight of Adalia player could neither copy his code there nor select it by hand in a
// read-only box (itch comment, December 2026). The older copy command still works inside a frame on a tap, so the
// code is put in the box, selected, and copied that way first; the clipboard API second.

export interface CopyEnv {
  /** document.execCommand('copy') on the current selection */
  exec: () => boolean;
  /** navigator.clipboard.writeText, where there is one */
  write?: (text: string) => Promise<void>;
}

export type Copied = 'copied' | 'selected';

/** Puts the text in the box and selects it (so a hand copy is one step away), then tries both ways of copying. */
export async function copyText(text: string, area: HTMLTextAreaElement | null | undefined, env: CopyEnv = browserEnv()): Promise<Copied> {
  if (area) {
    if (area.value !== text) area.value = text;
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    try { if (env.exec()) return 'copied'; } catch { /* refused: try the clipboard */ }
  }
  if (env.write) {
    try { await env.write(text); return 'copied'; } catch { /* refused too */ }
  }
  return 'selected';
}

function browserEnv(): CopyEnv {
  return {
    exec: () => document.execCommand('copy'),
    write: navigator.clipboard ? (t) => navigator.clipboard.writeText(t) : undefined,
  };
}
