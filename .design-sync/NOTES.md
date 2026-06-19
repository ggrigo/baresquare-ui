# .design-sync/NOTES.md — Baresquare UI sync notes

## Repo facts
- React+TS component library, **forked from `@ggrigo/editorial-kit`** (2026-06-19) and
  rethemed to the Baresquare brand. Package `@ggrigo/baresquare-ui`, global `BaresquareUI`.
- Build: `npm run build` (tsup → `dist/index.mjs` ESM + `dist/index.d.ts`).
- `styles.css` + `fonts/` live at the package ROOT (not in dist). `cfg.cssEntry="styles.css"`.

## What changed from editorial-kit
- Prefix `--ek-*` / `ek-` → `--bsq-*` / `bsq-`; provider attr `data-bsq-theme`; LS keys `bsq_*`.
- Palette → Baresquare brand (purple/green/gold/coral/slate ramps from
  `/Projects/baresquare/design-tokens/tokens.css`); fonts → Newsreader + Geist + Geist Mono.
- Colourway machinery repurposed: `ColorwaySwitcher` → **`AccentSwitcher`**, `COLORWAYS` →
  **`ACCENTS`** (5 brand accent families, `purple` default).
- **Dropped** the pure-typewriter components: `Keycap`, `Nameplate`, `RibbonRule`, `Stamp`.
  Button `ribbon` variant → `accent`. Buttons are now pills (`--bsq-pill`).
- 10 components remain: Card, Heading, Text, Eyebrow, Chip, Button, Swatch, TokenSwatch,
  ThemeToggle, AccentSwitcher (+ ThemeProvider/useTheme).

## Status
- ✅ Builds clean (`npm run build`: ESM + DTS success).
- ⏳ **Not yet uploaded to Claude Design** — no `projectId` pinned. On first sync,
  `create_project` (NOT reuse) so it gets `type PROJECT_TYPE_DESIGN_SYSTEM`; then pin
  the returned id here.
- ⏳ **Geist + Geist Mono woff2 not bundled** — system fallback until added to `fonts/`
  + `@font-face` in `styles.css`.
- ⏳ Not yet pushed to GitHub / published to npm.

## Re-sync risks (what can silently go stale)
- `conventions.md` enumerates token + component names — re-validate if anything is renamed.
- **Frame text override** (`.bsq-card--frame .bsq-heading/.bsq-text → cream`) lives in
  `styles.css`. New text components won't inherit cream on the dark frame unless added there.
- Accent ramps are hard-coded in `src/theme/tokens.ts` (`ACCENTS`) — if the brand ramps in
  `baresquare/design-tokens/tokens.css` change, update both.
- `playwright/chromium` under `.ds-sync` (gitignored) must be reinstalled on a fresh clone
  before the render check: `npx playwright install chromium`.
