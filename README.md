# @ggrigo/baresquare-ui

**Baresquare UI** — the Baresquare brand design system as a React component kit.
Gallery-like sophistication, hand-mixed muted earth tones — never Tailwind-default
colours. Five swappable in-brand accents (**Purple** primary / Green / Gold / Coral /
Slate), automatic light & dark.

Type: **Newsreader** (editorial display), **Geist** (UI sans), **Geist Mono** (technical).

> Forked from the proven machinery of [`@ggrigo/editorial-kit`](https://www.npmjs.com/package/@ggrigo/editorial-kit)
> (same tooling + design-sync pipeline), rethemed to the Baresquare brand. Raw token
> ramps live in `/Projects/baresquare/design-tokens/tokens.css`.

```bash
npm install @ggrigo/baresquare-ui
```

```tsx
import { ThemeProvider, Card, Heading, Text, Button } from "@ggrigo/baresquare-ui";
import "@ggrigo/baresquare-ui/styles.css";

export default function App() {
  return (
    <ThemeProvider accent="purple">
      <Card>
        <Heading>Baresquare UI</Heading>
        <Text>A gallery-like brand system.</Text>
        <Button variant="primary">Open report</Button>
      </Card>
    </ThemeProvider>
  );
}
```

All design tokens are `--bsq-*` CSS custom properties (namespaced to avoid
collisions) and components carry `bsq-` prefixed classes. The kit renders fully
styled in light / purple **without** a provider; `ThemeProvider` adds dark-mode and
accent switching.

## Components

- **Surfaces & type:** `Card` (`default | lined | frame`), `Heading`, `Text`, `Eyebrow`, `Chip`.
- **Actions:** `Button` (`primary | secondary | accent`).
- **Theme controls:** `ThemeProvider`, `useTheme`, `ThemeToggle`, `AccentSwitcher`, `Swatch`, `TokenSwatch`.

## Developing it (Claude-Design-first)

The designer iterates this kit visually in the **Claude Design** project, and changes
are pulled back into the repo. See [`DESIGNER.md`](./DESIGNER.md) for the loop.

## TODO

- Publish to npm (public, `npm login` first) + push to `github.com/ggrigo/baresquare-ui`.
- Create the Baresquare **Claude Design** project and run `/design-sync` (first upload).
- Wire one real Baresquare dashboard to consume it as a proof-of-fit.
