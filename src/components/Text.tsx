import React, { createElement } from "react";
import { cx } from "../cx";

/** Props for {@link Text}. */
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  /** Type family. `sans` = Geist (UI), `serif` = Newsreader (editorial),
   *  `mono` = Geist Mono (the typed body). @default 'sans' */
  font?: "sans" | "serif" | "mono";
  /** Size. @default 'md' */
  size?: "sm" | "md" | "lg";
  /** Muted tone for secondary text. @default false */
  muted?: boolean;
  /** Italic. @default false */
  italic?: boolean;
  /** Element to render. @default 'p' */
  as?: "p" | "span" | "div";
}

/** Body copy in any of the kit's three reading faces. Use `mono` for the
 *  typed-page voice, `serif` for editorial deks, `sans` for UI text. */
export function Text({
  font = "sans",
  size = "md",
  muted = false,
  italic = false,
  as = "p",
  className,
  ...rest
}: TextProps) {
  return createElement(as, {
    className: cx(
      "bsq-text",
      `bsq-text--${font}`,
      `bsq-text--${size}`,
      muted && "bsq-text--muted",
      italic && "bsq-text--italic",
      className
    ),
    ...rest,
  });
}
