import React from "react";
import { cx } from "../cx";

/** Props for {@link Eyebrow}. */
export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour tone. @default 'accent' */
  tone?: "accent" | "muted" | "ink";
}

/** A small uppercase Geist Mono label — the eyebrow that sits above headings
 *  marginalia that sits above headings and sections. */
export function Eyebrow({ tone = "accent", className, ...rest }: EyebrowProps) {
  return (
    <span
      className={cx("bsq-eyebrow", tone !== "accent" && `bsq-eyebrow--${tone}`, className)}
      {...rest}
    />
  );
}
