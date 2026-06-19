// @ggrigo/baresquare-ui — public API.
// Import the stylesheet once in your app: import "@ggrigo/baresquare-ui/styles.css";

// Theme
export { ThemeProvider, useTheme } from "./theme/ThemeProvider";
export type { ThemeProviderProps, ThemeContextValue } from "./theme/ThemeProvider";
export {
  ACCENTS,
  ACCENT_ORDER,
  type Accent,
  type AccentValue,
  type ThemePref,
} from "./theme/tokens";

// Components
export { Button, type ButtonProps } from "./components/Button";
export { Card, type CardProps } from "./components/Card";
export { Heading, type HeadingProps } from "./components/Heading";
export { Text, type TextProps } from "./components/Text";
export { Eyebrow, type EyebrowProps } from "./components/Eyebrow";
export { Chip, type ChipProps } from "./components/Chip";
export { ThemeToggle, type ThemeToggleProps } from "./components/ThemeToggle";
export { AccentSwitcher, type AccentSwitcherProps } from "./components/AccentSwitcher";
export { Swatch, type SwatchProps } from "./components/Swatch";
export { TokenSwatch, type TokenSwatchProps } from "./components/TokenSwatch";
