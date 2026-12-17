// lib/theme.ts
//
// Design tokens, ported 1:1 from styles/globals.css of the web app:
// dark-first neutral stage, one rose brand accent, champagne gold for value.
// Values are space-separated RGB triplets so Tailwind's
// `rgb(var(--x) / <alpha-value>)` colors keep working under NativeWind.

export const lightTokens = {
  "--bg": "250 250 250",
  "--surface": "255 255 255",
  "--surface-raised": "244 244 245",
  "--border": "228 228 231",
  "--text": "9 9 11",
  "--muted": "113 113 122",
  "--gold": "176 125 38",
  "--gold-soft": "251 243 226",
  "--crimson": "200 22 62",
  "--crimson-soft": "254 230 235",
  "--pink": "236 32 90",
  "--pink-soft": "253 232 239",
} as const;

export const darkTokens = {
  "--bg": "9 9 11",
  "--surface": "19 19 22",
  "--surface-raised": "28 28 32",
  "--border": "39 39 44",
  "--text": "244 244 245",
  "--muted": "161 161 170",
  "--gold": "222 178 96",
  "--gold-soft": "42 33 18",
  "--crimson": "225 29 72",
  "--crimson-soft": "48 14 24",
  "--pink": "255 51 102",
  "--pink-soft": "52 14 28",
} as const;

export type ColorName =
  | "bg"
  | "surface"
  | "surface-raised"
  | "border"
  | "text"
  | "muted"
  | "gold"
  | "gold-soft"
  | "crimson"
  | "crimson-soft"
  | "pink"
  | "pink-soft";

export type Palette = Record<ColorName, string>;

function toPalette(t: Record<string, string>): Palette {
  const out = {} as Palette;
  for (const key of Object.keys(t)) {
    out[key.slice(2) as ColorName] = `rgb(${t[key].split(" ").join(", ")})`;
  }
  return out;
}

export const lightPalette = toPalette(lightTokens);
export const darkPalette = toPalette(darkTokens);

// Status-bar / system chrome tint (same hex values as the web theme-color meta).
export const chromeColor = { light: "#fafafa", dark: "#09090b" } as const;

// One typeface everywhere: Geist. React Native selects weights by family
// name, so each weight is its own loaded face. `display` is a style (Geist
// SemiBold, set tight), not a second family — same as the web.
export const FONT = {
  sans: "Geist_400Regular",
  "sans-medium": "Geist_500Medium",
  "sans-semibold": "Geist_600SemiBold",
  "sans-bold": "Geist_700Bold",
  "sans-extrabold": "Geist_800ExtraBold",
  display: "Geist_600SemiBold",
  "display-medium": "Geist_500Medium",
  "display-bold": "Geist_700Bold",
  "display-italic": "Geist_600SemiBold_Italic",
  italic: "Geist_400Regular_Italic",
} as const;

// The type scale, identical to the web's tailwind.config.ts. `size` and
// `lineHeight` in px; `tracking` in em (converted to px by <Text>, because
// React Native's letterSpacing is absolute).
export const TYPE_SCALE = {
  micro: { size: 10, lineHeight: 12, tracking: 0.02 },
  caption: { size: 11, lineHeight: 14, tracking: 0.01 },
  footnote: { size: 12, lineHeight: 16, tracking: 0 },
  subhead: { size: 13, lineHeight: 18, tracking: 0 },
  callout: { size: 14, lineHeight: 20, tracking: -0.005 },
  body: { size: 15, lineHeight: 22, tracking: -0.01 },
  headline: { size: 17, lineHeight: 22, tracking: -0.015 },
  "title-3": { size: 20, lineHeight: 26, tracking: -0.02 },
  "title-2": { size: 24, lineHeight: 30, tracking: -0.022 },
  "title-1": { size: 30, lineHeight: 36, tracking: -0.025 },
  display: { size: 40, lineHeight: 44, tracking: -0.03 },
  "display-lg": { size: 56, lineHeight: 60, tracking: -0.035 },
} as const;

export type TypeStyle = keyof typeof TYPE_SCALE;

// Headlines set with `font-display` get this tracking (em), like the web.
export const DISPLAY_TRACKING = -0.025;

// "250 249 247" + 0.5 -> "rgba(250,249,247,0.5)" (for gradients that fade to a
// theme color, where `transparent` would blend through black).
export function rgba(triplet: string, alpha: number) {
  return `rgba(${triplet.split(" ").join(",")},${alpha})`;
}

// Fixed brand colours for places that can't read a theme variable (gradients,
// shadows, SVG strokes). The brand gradient runs rose → deep rose.
export const BRAND = {
  accent: "rgb(255,51,102)",
  accentDeep: "rgb(225,29,72)",
  gold: "rgb(222,178,96)",
  track: "rgb(39,39,44)",
} as const;
export const BRAND_GRADIENT = [BRAND.accent, BRAND.accentDeep] as const;
