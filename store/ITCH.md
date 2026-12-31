# Vikingr: the itch.io launch kit

Paid full game with a free demo (the author, 2026-11-20: "it is worth charging some money for it", with "a free
demo download that lets you play 2 or 3 years"). Everything to upload is built by the commands below; the page
copy is `store/description.html`; the files in the order to upload them are in the launch kit zip's START-HERE.

## Files

| File | What it is | Built by |
|---|---|---|
| `release/vikingr-1.0.0-demo-itch.zip` | The free demo, played on the page: all three starts, each to its stopping spring, with a save code | `npm run build:itch:demo` |
| `release/vikingr-1.0.0-demo-download.zip` | The free demo as a download for Windows, macOS and Linux: the same demo in one offline HTML file | `npm run build:single:demo` |
| `vikingr-demo.apk` | The free demo for Android. The full app installs over it and keeps the life | GitHub Actions, `android.yml`, with **demo** ticked |
| `release/vikingr-1.0.0-download.zip` | The full game for Windows, macOS and Linux: one HTML file that plays offline, with the fonts' licences | `npm run build:single` |
| `vikingr.apk` | The full game for Android, signed with the HeirsOfRuin key | GitHub Actions, `android.yml` (`docs/ANDROID.md`) |
| `release/vikingr-1.0.0-itch.zip` | The full game as a browser zip: only needed for Plan B below | `npm run build:itch` |

The demo is the full game with one limit (`src/ui/demo.ts`): each start stops on 1 March, as the spring muster
opens, on an end screen that gives the save code and links to this page. The full game loads that code and goes on.

| Start | Demo stops | Summers played |
|---|---|---|
| Horik's days, 830 | 1 March 832 | two (the length chosen 2026-11-20) |
| Ragnarr's days, 843 | 1 March 844 | one |
| The Great Army, 865 | 1 March 866 | one |

The later starts were opened in the demo on 2026-12-31 (Josh: "the first year or 2 of the other start dates"), at one
summer each: a second would give away each start's own payoff (the first ship of your own in 844, York in 866).
Until then the demo was 830 only. Proved 2026-11-20 on three bot lives in 830 (raider, reckless, homebody): each
reached the end screen, the screen held after a reload, and each code loaded into the full game, which played one on
to 836. Proved again 2026-12-31 for all three starts (`tests/engine/demo.test.ts`): bot lives stop on their start's
day, the end screen counts the summers from that start, and the code loads with the same day and flags.

The same demo is in three places: on the page, as a download, and as an Android app. One length everywhere, so the
page never has to explain which demo is which. The demo app uses the full app's id, and every full APK is numbered
above every demo APK (`android.yml`), so buying the game and installing the full APK over the demo keeps the life on
the phone. A demo APK cannot install over the full game.

## Pricing

| Field | Value |
|---|---|
| Pricing | Paid, **$5.00**, "Allow people to pay more" on (name your price, $5 minimum) |
| Launch sale | 20% off for the first 7 days (Edit game > Sales). A sale lists the game on itch's sale pages. |
| If it does not sell | Drop to "No payments" with donations on, or $0 minimum. Nobody who paid loses anything. |

## Uploads: Plan A, one page (try this first)

1. **Upload 1:** `vikingr-1.0.0-demo-itch.zip`. Tick **"This file will be played in the browser"**, and tick
   **"This file is a demo"** if the upload form offers it.
   - **Demo downloads (optional, after 1 to 3 work):** `vikingr-1.0.0-demo-download.zip` (Windows, macOS, Linux,
     display name "Vikingr demo (opens in any browser)") and `vikingr-demo.apk` (Android, "Vikingr demo (Android)"),
     each with **"This file is a demo"** ticked. If the form does not offer that tick on a paid page, these go on the
     Plan B demo page instead.
2. **Upload 2:** the download zip. Platforms: Windows, macOS, Linux. Display name: "Vikingr (full game, opens in any browser)".
3. **Upload 3:** the APK. Platform: Android only. Display name: "Vikingr (Android)".
4. **Check it as a visitor before going public.** Save as a draft, open the page in a private window while logged
   out, and confirm the demo plays on the page without paying. Not verified from here: whether itch lets a paid
   project's browser game be played free. If it asks for payment first, use Plan B.

## Uploads: Plan B, two pages (if the demo will not play free on a paid page)

- **"Vikingr (demo)"**, free (No payments): the demo zip played in the browser. In its description, a line and a
  link: "The full game: [Vikingr](https://heirs-of-ruin.itch.io/vikingr)".
- **"Vikingr"**, paid as above: the download zip and the APK. Its description links back to the demo page.
- In `src/ui/demo.ts`, `FULL_GAME_URL` already points at the paid page; if the paid page's address differs,
  change it and rebuild the demo.

## Page settings

| Field | Value |
|---|---|
| Kind of project | HTML |
| Embed | **540 x 960** (`npx tsx tools/make-press.ts --only=embed`, results in `store/embed-check.txt`) |
| Mobile friendly | On, orientation portrait |
| Fullscreen button | On. Automatically start on page load: on (the game opens on its title screen) |
| Scrollbars | Enable scrollbars: on (scene text scrolls inside the frame; the tab bar stays at the bottom) |
| Classification | Games |
| Release status | Released |
| Genre | Simulation (the life-simulation and simulation listings send this account most of its visits) |
| Tags | historical, vikings, medieval, life-simulation, text-based, interactive-fiction, choices-matter, rpg, turn-based, pixel-art |
| Cover | `store/cover.png` (630 x 500). `cover-315.png` is only for checking it at listing size; do not upload it. |
| Screenshots | In order: `shot-1-story.png`, `shot-2-map.png`, `shot-3-battle.png`, `shot-4-plunder.png`, `shot-5-lords.png` |
| Short description | `store/short-description.txt`: the verbs, then the arc (The Lists' shape, Game-Workshop `store-page.md`) |
| Description | `store/description.html`, pasted with the <> (HTML) button |
| Content | Violence, death and slavery: say so in the description (it does) and in itch's content questionnaire |
| Community | Comments on, so players can post save codes with bug reports |

## AI disclosure

Filled 2026-11-20 with the wording the author's other pages use; the author confirms or edits it. In the upload
form's "AI generation disclosure", tick **Text**, **Graphics** and **Code**. The page line (last line of the
description):

> Made with AI assistance. I designed the game, its systems and its world, and directed, edited and play-tested it;
> the code, the text and the pictures were generated with AI models to that design, and the pictures redrawn in the
> game's own fixed palette.

The in-game About screen already says the pictures are "generated source images, cropped and redrawn in the game's
own fixed palette" (`src/ui/components/Help.tsx`).

## Privacy

No account, no ads, no analytics. Nothing leaves the page: `tools/make-press.ts` fails if the page requests
anything outside its own files, and the download was opened from disk on 2026-11-20 with every network request
refused: 4 typefaces loaded from the file, a life loaded and played, no outside requests.

## Known constraints

- Saves live in the browser or app they were made in. To move a life between the demo, the download, the app and
  another device, use the menu's **Save as text**, then **Load a saved life** on the title screen.
- The download does not keep saves in Safari when opened from a file; Chrome, Edge and Firefox do.
- The demo's browser game and the full download keep separate saves: the demo's end screen gives the code.
- On Android the demo app and the full app are the same app: the full APK installs over the demo and the save stays.
  Installing the demo APK over the full game is refused by the phone (a lower version number).

## Before going public

- [ ] `node tools/check-store.mjs --slug=vikingr` clean (Game-Workshop game-release): links on heirs-of-ruin.itch.io, both rating asks
- [ ] `npm run check` green on the commit being released
- [ ] The three files built from that commit (demo zip, download zip, APK from GitHub)
- [ ] The draft opened logged out in a private window: the demo plays on the page; Plan A or B decided
- [ ] On a phone: the demo to its end screen (or load a code near the end), copy the code, open the full game, load it
- [ ] The APK installed on an Android phone, a life begun, a save code loaded
- [ ] Then Public, and post the launch devlog (`store/devlog-launch.md`)

## After publishing

Watch the comments the first week and ask for a save code with every bug report. Each fix: rebuild the files,
upload over the old ones (the page stays), and a devlog for anything players would notice.
