import React, { forwardRef } from "react";
import { cx } from "../cx";

/** Props for {@link Button}. */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` fills with the accent ink, `secondary` is an
   *  outline, `accent` uses the solid brand-accent fill. @default 'primary' */
  variant?: "primary" | "secondary" | "accent";
  /** Size. @default 'md' */
  size?: "sm" | "md" | "lg";
}

/** A pill action button set in Geist. The kit's primary control. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className, type = "button", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("bsq-btn", `bsq-btn--${variant}`, `bsq-btn--${size}`, className)}
      {...rest}
    />
  );
});
