import React from "react";
import { cx } from "../cx";
import { Swatch } from "./Swatch";
import { useTheme } from "../theme/ThemeProvider";
import { ACCENTS, ACCENT_ORDER } from "../theme/tokens";

/** Props for {@link AccentSwitcher}. */
export type AccentSwitcherProps = React.HTMLAttributes<HTMLDivElement>;

/** The live brand-accent picker — five swatches (Purple / Green / Gold / Coral /
 *  Slate) in a panel. Reads and writes the surrounding {@link ThemeProvider};
 *  selecting one recolours every accent in the subtree. */
export function AccentSwitcher({ className, ...rest }: AccentSwitcherProps) {
  const { accent, setAccent, resolvedDark } = useTheme();
  return (
    <div className={cx("bsq-accent-switcher", className)} role="group" aria-label="Brand accent" {...rest}>
      {ACCENT_ORDER.map((name) => {
        const a = ACCENTS[name];
        return (
          <Swatch
            key={name}
            color={resolvedDark ? a.fillD : a.fillL}
            active={accent === name}
            aria-label={name}
            aria-pressed={accent === name}
            onClick={() => setAccent(name)}
          />
        );
      })}
    </div>
  );
}
