# Baresquare UI — building with it

The Baresquare brand design system: gallery-like sophistication, hand-mixed muted
earth tones, never Tailwind-default colours. Import the stylesheet once, then build
with the components below.

## Setup & wrapping

- Import the stylesheet once at your app root: `import "@ggrigo/baresquare-ui/styles.css";`
- Components are **fully styled in light / purple without any provider** — the default
  tokens live at `:root`. You only need `ThemeProvider` to enable **dark mode** and to
  switch the **brand accent** (purple / green / gold / coral / slate):

  ```tsx
  <ThemeProvider pref="auto" accent="purple"> … </ThemeProvider>
  ```

  `pref` is `auto | light | dark` (`auto` follows the system). Place `<ThemeToggle />`
  and `<AccentSwitcher />` anywhere inside it — they read and write the provider via
  `useTheme()`. Pass `surface` to paint the full brand canvas (page background +
  padding) on the wrapper.

## The styling idiom — props + tokens, never utility classes

This kit exposes **no utility-class vocabulary**. Style in exactly two ways:

1. **Component props carry the design language** — `variant`, `size`, `font`, `tone`,
   `italic`, `muted`. e.g. `<Button variant="accent" size="sm">`,
   `<Text font="mono" muted>`, `<Heading size="display" italic>`.
2. **For your own layout glue, reference the `--bsq-*` CSS custom properties** — never
   hard-code hexes (the accent tokens recolour with the active brand accent):
   - Surfaces: `--bsq-canvas` (page), `--bsq-paper`, `--bsq-card`, `--bsq-frame` (dark inverse panel)
   - Text: `--bsq-ink`, `--bsq-muted`, `--bsq-cream` (text on the dark frame)
   - Accent (theme- + accent-aware): `--bsq-accent` (fill), `--bsq-accent-ink` (readable ink)
   - Borders: `--bsq-line`
   - Type: `--bsq-font-display` (Newsreader), `--bsq-font-sans` (Geist), `--bsq-font-mono` (Geist Mono)
   - Radii: `--bsq-radius-sm`, `--bsq-radius`, `--bsq-radius-lg`, `--bsq-pill`

## Where the truth lives

- The full token + class source is the bound `styles.css` and its `@import` of
  `_ds_bundle.css` — read it before styling. Raw brand ramps:
  `/Projects/baresquare/design-tokens/tokens.css`.
- Each component's API and usage is in its `<Name>.d.ts` and `<Name>.prompt.md`.

## Components

- **Surfaces & type:** `Card` (variant: `default | lined | frame`), `Heading`, `Text`,
  `Eyebrow`, `Chip`.
- **Actions:** `Button` (`primary | secondary | accent`).
- **Theme:** `ThemeProvider`, `useTheme`, `ThemeToggle`, `AccentSwitcher`, `Swatch`, `TokenSwatch`.

## One idiomatic example

```tsx
import { ThemeProvider, Card, Eyebrow, Heading, Text, Button } from "@ggrigo/baresquare-ui";
import "@ggrigo/baresquare-ui/styles.css";

<ThemeProvider accent="purple">
  <Card style={{ maxWidth: "32rem", display: "grid", gap: "var(--bsq-radius)" }}>
    <Eyebrow>weekly report</Eyebrow>
    <Heading size="lg" italic>Performance is up across every market.</Heading>
    <Text muted>Set in the Baresquare brand voice — calm, gallery-like, deliberate.</Text>
    <Button variant="primary">Open report</Button>
  </Card>
</ThemeProvider>
```
