---
name: hub-ui
description: Change and maintain the Mems Hub's front end (src/index.html) as Hub UI developer. Covers the page structure, tabs and sub-tabs, forms and dialogs, status pills, colors, fonts, the always-light rule, phone layout, testing locally with Playwright, screenshots, and shipping (publish to the Claude artifact or push to GitHub, both ask-first). Use for any change to how the Hub looks or works on screen: a new tab, field, button, view, pill, layout fix or bug.
---

# Hub UI: the Mems Hub front end

Read `mems-core` and `brand` first. Owner: **Khadeeja** (with Rim for brand calls).
The data side lives in `hub-backend`; the record fields live in `mems-core/references/data-model.md`.

## One page, two homes
- `src/index.html` is the **whole app**: HTML, CSS and JavaScript in one file, no framework, no build step of its own.
- **In Claude** it runs as the artifact (slug `90ad7713-b08b-49e3-bcff-3e693406e120`), where `window.claude.use('db' | 'user' | 'sample')` comes from Claude.
- **On Cloudflare** `scripts/build.mjs` copies it to `public/index.html` and adds the phone-app tags and `public/hub-shim.js`, which gives the same `window.claude.use(...)` backed by `/api`.
- So: **never call `fetch('/api/…')` from `src/index.html`.** Only use `window.claude.use('db')` (`db.collection(col).onSnapshot`, `db.doc(col+'/'+id).set(obj)` / `.delete()`). That is what keeps both homes working.
- Never edit `public/index.html` by hand; it's rebuilt from `src/`.

## Map of src/index.html
| Lines (approx.) | What |
|---|---|
| `<head>` | Google Fonts link (Bodoni Moda, Jost, Pinyon Script), design notes comment |
| `<style>` ~10–194 | `@font-face` (Sprat, Necto Mono from `fonts/`), `:root` palette, layout, cards, pills, hover, phone rules |
| `<header>` | Monogram mark, "MEMS HUB" wordmark with "For the Mems" script line, "Viewing as" picker, `#nav` tabs |
| `<main>` | `#quiet` banner (automations off), `#view` (the current tab renders here) |
| `<footer>` | Stacked wordmark only, centered |
| `<dialog id="dlg">` | One shared dialog; forms render into `#frm` |
| `<script>` ~217+ | Constants → helpers → `V` (tab renderers) → `S` (Socials sub-tabs) → dialogs → `save`/`del` → event listeners → startup |

**Constants** (top of the script)
`STAGES`, `STAGE_NOTE`, `BOOTHS`, `OWNERS`, `SOURCES`, `METHODS`, `PREP` (key, label), `TABS` (key, label), `STAFF_TABS`, `PILLARS`, `STUDIO_ST`, `KPI`, and `D` (one array per collection; **must list every collection**).
Change a list here and every view, form and pill that uses it follows. Keep them matching the data model and the skills.

**Helpers**: `$` (querySelector), `e` (HTML-escape: **wrap every value you print**), `ymd`, `TODAY`, `pd`, `days`, `fd` (friendly date), `money`, `bk` (booth short name), `paidFor`, `owed`, `nameOf`, `uid(prefix)`, `toast`.

**Routing**: hash based (`#pipeline`, `#social-ads`). `route()` falls back to `today`; Booth staff only get `STAFF_TABS`. `render()` = `nav()` + `V[route]()` into `#view`, then per-tab binders (`bindCal`, `drawChart`).

**Tabs** `V.today · V.pipeline · V.calendar · V.money · V.studio · V.social · V.team`. Socials has sub-tabs in `S` (Instagram insights, Facebook insights, 30-day plan, Ads, Growth plan, Brand kit).

**Saving**: `save(col, obj)` updates `D` and re-renders at once (optimistic), then writes; `del(col, id)` the same. Live updates arrive through `onSnapshot` and re-render.

**Events**: one delegated `click` and one `change` listener on `document`, matched by `data-*` attributes (`data-open`, `data-task`, `data-collab`…). Add new actions there with a new `data-` name; don't attach listeners inside renderers.

## Look and feel rules
- **Palette** in `:root`: `--bg` Cream, `--card`, `--ink`/`--brown`/`--band` Burgundy, `--cara` Chestnut, `--sage`, `--sand` Stone, `--line`/`--tint` Linen, `--rose` for overdue/alerts, `--ok`. Use the variables; never hard-code new colors. New colors only from the brand guide.
- **Always light.** No `light-dark()`, no `prefers-color-scheme: dark`, keep `color-scheme:light !important` and the cream `html,body` background. (The Claude viewer can force dark; this stops it.)
- **Fonts:** body Jost, headings Bodoni Moda. **Brand fonts only in the header and footer:** Sprat for "MEMS HUB", Pinyon Script for "For the Mems", Necto Mono for header small text, tabs and the picker. Don't spread brand fonts into the body (owners rolled that back).
- **Footer = logo only.** No text.
- **Status pills:** `pill(text)` → `<span class="pill" data-s="…">`; `stKey(text)` maps any status word to one of `new · replied · quoted · confirming · booked · wrapped · lost · alert` (e.g. "Paid/Posted/Delivered" → wrapped, "Overdue/Failed" → alert, "Draft/Idea" → new). New status words: check `stKey` maps them sensibly, or add a rule. Booked = solid burgundy, Wrapped = solid sage, Lost = outline and faded card.
- **Board columns** carry `data-s` for a colored top edge; cards get a left accent.
- **Hover:** cards lift, rows tint. Keep `prefers-reduced-motion` respected.
- **Phone:** one column under 600 px; the tab bar is **one scrolling row** (`flex-wrap:nowrap; overflow-x:auto`). Tables use `.stack` (labels come from the header row automatically). Test at 390 px wide.
- **Words:** plain, short, owner-friendly. Booth names in full. Never show money to Booth staff (see `who==='Booth staff'` checks).

## How to make a change safely
### Add a field to an existing record
1. Add it to the form in the open-dialog function (e.g. `openClient`) and to the read function (`readForm`).
2. Show it where it helps (card meta, table column), escaped with `e()`.
3. Old records won't have it: always handle empty (`c.x||''`).
4. Add it to `data-model.md`.

### Add a tab
1. Add `['key','Label']` to `TABS` (and to `STAFF_TABS` only if staff should see it).
2. Add `V.key = () => '…html…'`.
3. Check the tab bar still scrolls on a phone and the label is short.

### Add a collection
1. Add it to `D` here **and** to `COLLECTIONS` in `lib/shared.js` (see `hub-backend`). Both, in the same change, or saving fails on Cloudflare with 400.
2. Add it to `data-model.md` with every field.
3. Pick an id prefix for `uid()`.

### Add a Socials sub-tab
Add it to the `SUBS` list and add `S.key`.

## Test loop (local, no approval needed)
1. `npm run build` and `npm run dev` (wrangler pages dev on the local D1, `DEV_NO_AUTH=1` in `.dev.vars`) → http://localhost:8788.
2. Playwright (pre-installed: `require('playwright')`, `chromium.launch()`):
   - open every tab (`#today … #team`, each `#social-*`), as Rim and as Booth staff (set `localStorage.memsWho`);
   - collect `pageerror` and console errors: there must be **none**;
   - for a form change, open the dialog, fill, save, reload, check it stuck.
3. Screenshots at 1280 × 900 and 390 × 844 (phone), `deviceScaleFactor: 1` for your own check. Look at them: brand colors, fonts in the header only, pills right, nothing cut off, tab bar one row.
4. Dark-mode check: emulate `colorScheme: 'dark'` and also set `document.documentElement.style.colorScheme='dark'`; background must stay cream.
5. Screenshots for the owners: `deviceScaleFactor: 2`.
Keep test scripts and screenshots in the scratchpad, not the repo.

## Shipping (both are outside calls: ask first, one yes each)
| Where | How | When |
|---|---|---|
| **Claude artifact** (live until switch day) | `publish_files` with `src/index.html` as `index.html`, `base_version` = live version (`get_artifact` first) | Owners use it today |
| **GitHub → Cloudflare** | commit locally → ask → `git push origin main`; Cloudflare rebuilds | The hosted Hub |
Say exactly which one you are asking for. Never bundle a publish and a push under one yes.
Commit messages say what changed for the owners, e.g. "Pipeline: add venue to cards".

## Rollback
- Artifact: republish the previous `src/index.html` from git (`git show <commit>:src/index.html`).
- Cloudflare: Workers & Pages → mems-hub → Deployments → previous → "Rollback" (owner clicks), then `git revert` locally.

## Checklist before asking to ship
- [ ] No console errors on any tab, owner and staff view
- [ ] Phone and desktop screenshots checked
- [ ] Still light in forced dark mode
- [ ] Every printed value escaped with `e()`
- [ ] `D`, `COLLECTIONS`, data-model.md in step
- [ ] No client data added to the repo (seed/ stays gitignored)
- [ ] Owner saw and approved the look

## For owner review
- Line numbers drift; the map is a guide. Khadeeja as owner is Claude's suggestion.
