# Developing Baresquare UI with a designer

The loop is **Claude-Design-first**: the designer works visually in the kit's Claude
Design project; an engineer (or Claude Code) pulls accepted changes back into this repo
and ships a versioned release. Code stays the source of truth; Claude Design is the
working surface.

## The roles

- **Designer** — explores in the Claude Design project (claude.ai/design): tweaks tokens,
  proposes component variants, checks light/dark + the five brand accents. No git needed.
- **Engineer / Claude Code** — turns accepted changes into edits in `src/` + `styles.css`,
  re-validates, and cuts a release.

## The loop

1. **Designer iterates** in the Claude Design project (the synced "Baresquare UI" design
   system). They change colours, spacing, type, propose variants.
2. **Pull back to code.** In this repo run `/design-sync` — the driver diffs against the
   uploaded `_ds_sync.json`. Translate the designer's intent into the real source:
   - palette / accent changes → `src/theme/tokens.ts` (`ACCENTS`) and the token blocks in
     `styles.css` (keep them in step — see `.design-sync/NOTES.md`).
   - surface / type / radius changes → the `:root`, dark, and pinned blocks in `styles.css`.
   - new variants → the component's `.tsx` (add a prop value) + its CSS section.
   - **never** introduce utility classes or hard-coded hexes — props + `--bsq-*` tokens only
     (the rule is in `.design-sync/conventions.md`).
3. **Validate.** `npm run build` must stay green; the design-sync render-check must pass
   (`total / bad 0 / thin 0`). Brand ramps must still match
   `/Projects/baresquare/design-tokens/tokens.css` — that file is the brand's source of truth.
4. **Re-sync up.** `/design-sync` re-uploads only the changed components so the designer's
   surface reflects what actually shipped.
5. **Release.** Bump `version` in `package.json` (semver), commit, push, `npm publish`.
   Consumers (`baresquare/**` frontends) pick it up with `npm update @ggrigo/baresquare-ui`.

## First-time setup (one-off, owner)

- `npm login` (the publish account) — required before the first `npm publish`.
- First `/design-sync` does `create_project` (NOT reuse) so the project gets
  `type PROJECT_TYPE_DESIGN_SYSTEM`; the returned `projectId` is pinned in
  `.design-sync/config.json`. Share that project with the designer.
- Fresh clone before a render check: `npx playwright install chromium` (under `.ds-sync`).

## Guardrails

- The brand palette is **hand-mixed** — never reach for Tailwind-default colours.
- Keep `editorial-kit` (the personal typewriter kit) and `baresquare-ui` separate; they are
  intentionally different brands that happen to share machinery.
