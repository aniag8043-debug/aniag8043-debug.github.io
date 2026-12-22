# Naengsu Studio · Micro Web Tool 01 — 2027 AI Prompt Builder & Weekly Focus Checklist

**Live:** https://aniag8043-debug.github.io/prompt-builder/ (HTTP 200, GitHub Pages `built`, verified 2026-12-22)
**Hub:** https://aniag8043-debug.github.io/ (untouched — this tool lives in the `prompt-builder/` sub-folder of the same repository)
**Repo:** `aniag8043-debug/aniag8043-debug.github.io` · commits `365a340903` (first publish) → `48ef3ecd09` (KO wrapping, print polish, habit header) → `2f292f206d` (`app.js?v=2` cache-bust, aria fix); QA wrapper removed in `81b664ee33`. The hub's root `index.html` blob SHA was confirmed unchanged after every commit.

A zero-cost, zero-server micro web tool: everything is client-side JavaScript (no API keys, no accounts, no cookies, no analytics, no network calls after the page loads). English + Korean toggle (EN · 한) with automatic browser-language detection and `?lang=ko` / `?lang=en` override.

## What's inside

### 1. AI Prompt Builder (6 work types × 6 tones)
Pick a work type, a tone and a few key details → a structured, copy-paste-ready prompt is assembled live and copied with one click.

| Type | Input fields |
| --- | --- |
| Report 보고서 | topic · audience · key data & evidence · decision needed · output format |
| Meeting notes 회의록 | meeting & date · attendees · agenda/discussion · decisions · follow-ups (owner & due) |
| Email 이메일 | recipient & relationship · purpose (request/update/notice/apology/intro) · key content · follow-up & deadline · avoid/include |
| Proposal 기획안 | topic · problem · goal · audience · constraints · differentiator |
| Decline email 거절 메일 | recipient & relationship · request being declined · reason · alternative |
| Excel formula 엑셀 수식 | spreadsheet & version (Excel 365 / Excel 2019− / Google Sheets) · data layout · goal · edge cases |

Each generated prompt has the same six-part skeleton: **Role → Context → Task → Must include → Tone & style → Output format → Avoid → Final check**. The prompt language follows the UI language. Extras: per-type **example fill**, clear, character count, live preview (sticky on desktop), keyboard-accessible controls, and the builder state is saved in `localStorage`.

### 2. One-page Weekly Focus Checklist (A4 print / PDF)
- Week selector (auto-set to the current Monday) with a computed range (e.g. `2026년 12월 21일 – 27일` / `Dec 21 – 27, 2026`)
- **01 The one focus this week** (single big goal + done checkbox)
- **02 Top 3 priorities** (checkboxes, strikethrough when done)
- **03 Daily habit tracker** — 5 habits × 7 days (Mon–Sun with dates), accessible checkboxes
- **04 One-line note for Friday's review**
- Autosaves to `localStorage` on every keystroke (with "Saved · HH:MM" indicator), plus live stat counts (Focus 0/1 · Top 3 0/3 · habit checks)
- **Print / Save as PDF** → `window.print()` with print CSS that hides the site chrome and lays the sheet out on exactly one A4 portrait page. Day cells, checkmarks and paper colours all print (`print-color-adjust: exact`).
- "Jump to this week" (moves the date only, entries are kept) and "Reset sheet" (asks for confirmation first).

### 3. Monetisation CTAs (real links, no fake deadlines)
- **Free:** Notion Weekly OS Korea Lite · Notion 2027 Meeting, Report & AI Prompt OS (EN) · Gumroad Free Starter Kit ($0+)
- **Gumroad, 50% off with `LAUNCH50` (code attached to every link):** All-in-One 2027 Master Bundle ($63 value → $39 → **$19.50**) · 30 High-Impact AI Prompts ($7 → **$3.50**) · Executive AI Prompt Bible ($15 → **$7.50**) · 2027 Minimalist Planner ($9 → **$4.50**) · "See all 9 products on the hub"
- **Amazon (live 2):** Executive AI Prompt Bible — Kindle $7.99 (`B0HX4DQXVJ`) · 2027 Minimalist Daily & Weekly Planner — Paperback $14.99 (`B0HX4LBDPH`)
- **Kmong (live 4):** `#952702` Excel VBA automation 30,000원~ · `#952711` Google Sheets inventory/sales/CRM 30,000원~ · `#952692` Excel/Sheets formula help 10,000원~ · `#952715` photo → AI line art 5,000원~
- Every outbound link carries `utm_source=prompt_builder&utm_medium=tool&utm_campaign=webtool_01`
- **Support slot:** Ko-fi card (`ko-fi.com/naengsustudio`) in both sidebars
- **Ad slots (reserved, hidden while empty):** `#ad-slot-top` (after hero), `#ad-slot-inline` (between sections), `#ad-slot-sidebar` (builder sidebar). `.ad-slot:empty { display: none; }` — drop an AdSense unit inside the div and it appears without touching the layout. AdSense `<script>` has *not* been added (no AdSense account yet).

## Files

```
index.html                    single page (inline CSS, local fonts, semantic landmarks; loads app.js?v=2)
app.js                        all logic + EN/KO dictionary + prompt data (no dependencies)
assets/favicon.svg            brand mark (same as the hub)
assets/og-image-1200x630.jpg  social preview (built by build_og.py)
assets/cover-*.jpg            four product covers (800×450, copied from the hub assets)
assets/fonts/*.ttf            EB Garamond, Inter, JetBrains Mono (SIL OFL)
README.md                     this file
publish_prompt_builder.py     uploads this folder to the hub repo under prompt-builder/ (local only)
build_og.py                   regenerates the OG image (local only)
screenshots/                  desktop + mobile + print QA captures (local only)
```

## Storage keys & privacy

- `naengsu-pt-01-builder-v1` — language, selected type/tone, per-type field values
- `naengsu-pt-01-week-v1` — week start, goal, top 3, habits (5×7), memo
- Nothing is sent to a server. Clearing site data removes everything.

## QA record (2026-12-22)

- Desktop (1920 viewport) and 390px mobile (temporary same-origin iframe wrapper, deleted after capture) screenshots in `screenshots/` — KO + EN.
- Tested live: example fill → type switch (report → excel) → tone → EN/한 toggle → copy prompt (clipboard OK, button shows “Copied ✓”) → weekly goal/Top 3/habit checks → stats (1/1, 1/3, 2) → localStorage reload persistence → Jump to this week / Reset (confirm).
- Print: `window.print()` produced a **single A4 page** (595 × 842 pt) in both EN and KO; placeholders are hidden on print, habit header aligns with the seven day columns.
- Links audit (DOM): 40 links, all `https://`, all Gumroad links carry `code=LAUNCH50` (except the free starter kit), every outbound link carries `utm_source=prompt_builder&utm_medium=tool&utm_campaign=webtool_01` (YouTube channel link excluded).

## Distribution (2026-12-22)

- Hub root card added in Free Starters (commit `6fcef3018a`) → `https://aniag8043-debug.github.io/prompt-builder/?utm_source=hub&utm_medium=organic`; hero free count 11.
- Pinterest pins 70–72 (`utm_campaign=webtool_prompt_builder`, board *AI Prompts & Work Tools*): https://www.pinterest.com/pin/1015983997213338296/ · https://www.pinterest.com/pin/1015983997213338319/ · https://www.pinterest.com/pin/1015983997213338347/ — images built by `pinterest/src/build_pins7.py` from the screenshots here (pins 67–69 are Etsy planner pins).

## Deploy

The site is served by GitHub Pages from the `main` branch (root) of `aniag8043-debug/aniag8043-debug.github.io`. This folder is published under the `prompt-builder/` prefix; the hub's root `index.html` is never modified by the script.

```bash
cd projects/zero-base-income/webtool-prompt-builder
python3 publish_prompt_builder.py        # reads $GITHUB_NAENGSUSTUDIO_PAT from the vault
```

`publish_prompt_builder.py` uses the GitHub Git Data API (blobs → tree with `base_tree` → commit → ref) through the REST API because `git`/`gh` are blocked in this shell; unchanged files are skipped by comparing blob SHA-1s. It then waits for the Pages build and verifies HTTP 200 on `/prompt-builder/` and on the hub root.

## AI disclosure

This tool's code, copy, prompts and design were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher. The footer of the page states this as well.

## License

Site copy, code and artwork © 2026 Naengsu Studio. Bundled fonts are licensed under the SIL Open Font License.
