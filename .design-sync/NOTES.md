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

## Status (2026-06-19)
- ✅ Builds clean (`npm run build`: ESM + DTS success).
- ✅ **Geist + Geist Mono woff2 bundled** in `fonts/` (+ `@font-face` in `styles.css`);
  Newsreader + Geist + Geist Mono all render. Visually verified via a `/tmp/bsq-specimen`
  preview (light + dark + 5 accents).
- ✅ **Pushed to GitHub** (public): https://github.com/ggrigo/baresquare-ui (main).
- ✅ **npm-publish-ready**: `publishConfig.access=public`, `prepublishOnly` builds dist,
  repository/homepage set. **Owner step:** `npm login` then `npm publish` (npm was not
  authed on this machine — `npm whoami` → ENEEDAUTH).
- ⏳ **Not yet uploaded to Claude Design** — no `projectId` pinned. Repo is fully
  design-sync-ready (clean `config.json`, no stale projectId). **Run `/design-sync` from
  this dir on a surface that has the skill** (the one that synced editorial-kit). First
  sync does `create_project` (NOT reuse) → pin the returned id in `config.json`. Needs
  `.ds-sync` deps + `npx playwright install chromium` first (both excluded from the repo).

## Re-sync risks (what can silently go stale)
- `conventions.md` enumerates token + component names — re-validate if anything is renamed.
- **Frame text override** (`.bsq-card--frame .bsq-heading/.bsq-text → cream`) lives in
  `styles.css`. New text components won't inherit cream on the dark frame unless added there.
- Accent ramps are hard-coded in `src/theme/tokens.ts` (`ACCENTS`) — if the brand ramps in
  `baresquare/design-tokens/tokens.css` change, update both.
- `playwright/chromium` under `.ds-sync` (gitignored) must be reinstalled on a fresh clone
  before the render check: `npx playwright install chromium`.
