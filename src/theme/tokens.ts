/** A Baresquare brand accent family. Each carries the accent `fill` + readable
 *  `ink` in both light (`*L`) and dark (`*D`) themes — drawn from the brand
 *  palette's 50–900 ramps so an accent always sits right on either surface.
 *  `purple` is the primary Baresquare hue; the others are in-brand alternates
 *  (e.g. for distinct report types or client workspaces). */
export interface AccentValue {
  /** accent fill, light theme */
  fillL: string;
  /** accent fill, dark theme */
  fillD: string;
  /** accent ink (readable text/border), light theme */
  inkL: string;
  /** accent ink (readable text/border), dark theme */
  inkD: string;
}

/** Named accent keys. `purple` is the default Baresquare brand accent. */
export type Accent = "purple" | "green" | "gold" | "coral" | "slate";

/** Theme preference: follow the system, or pin light / dark. */
export type ThemePref = "auto" | "light" | "dark";

/** The brand accent lookup. Values are pulled from the Baresquare design-token
 *  ramps (`baresquare/design-tokens/tokens.css`): fill = 600 (light) / 500 (dark),
 *  ink = 700 (light) / 300 (dark) of each family. Muted earth tones, hand-mixed. */
export const ACCENTS: Record<Accent, AccentValue> = {
  purple: { fillL: "#6c588d", fillD: "#8a7aab", inkL: "#574873", inkD: "#b5a8c8" },
  green:  { fillL: "#7a9177", fillD: "#8ca589", inkL: "#637560", inkD: "#c4d4c2" },
  gold:   { fillL: "#b8834f", fillD: "#c98f5a", inkL: "#996c41", inkD: "#e8c4a0" },
  coral:  { fillL: "#c26a42", fillD: "#d26d42", inkL: "#a15536", inkD: "#f0a88a" },
  slate:  { fillL: "#6b6862", fillD: "#85827c", inkL: "#565350", inkD: "#d1cfcc" },
};

/** Ordered list of accents for switchers (brand-primary first). */
export const ACCENT_ORDER: Accent[] = ["purple", "green", "gold", "coral", "slate"];
