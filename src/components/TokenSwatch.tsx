import React from "react";
import { cx } from "../cx";

/** Props for {@link TokenSwatch}. */
export interface TokenSwatchProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Token name, e.g. `paper`. */
  name: string;
  /** Light-theme value (the large block). */
  light: string;
  /** Dark-theme value (the corner chip). */
  dark: string;
}

const hex = (v: string) => v.replace(/^#/, "");

/** A palette token card: a large block of the light value with the dark value
 *  pinned in the corner, and both hexes labelled below. The unit a colour
 *  specimen grid is built from. */
export function TokenSwatch({ name, light, dark, className, ...rest }: TokenSwatchProps) {
  return (
    <div className={cx("bsq-token", className)} {...rest}>
      <div className="bsq-token__block" style={{ background: light }} />
      <div className="bsq-token__chip" style={{ background: dark }} />
      <div className="bsq-token__label">
        <div className="bsq-token__name">{name}</div>
        <div className="bsq-token__hex">
          {hex(light)} · {hex(dark)}
        </div>
      </div>
    </div>
  );
}
