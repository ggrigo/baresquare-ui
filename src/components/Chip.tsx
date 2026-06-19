import React from "react";
import { cx } from "../cx";

/** Props for {@link Chip}. */
export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour tone (drives the keyline + text). @default 'ink' */
  tone?: "ink" | "muted" | "accent";
}

/** A bordered Geist Mono tag — a status pill or small
 *  metadata badge. Outline-only, no fill. */
export function Chip({ tone = "ink", className, ...rest }: ChipProps) {
  return (
    <span
      className={cx("bsq-chip", tone !== "ink" && `bsq-chip--${tone}`, className)}
      {...rest}
    />
  );
}
