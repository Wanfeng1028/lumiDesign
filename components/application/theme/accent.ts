/*
 * BoardUI accent engine — a faithful port of the original's accent
 * store (boardui.com, js/2binuw8k-73j0.js module 50775) and its gloss
 * swatch gradients (js/1apmdf-kr--of.js module 260680, GLOSS_GRADIENTS).
 *
 * The accent is a full 50–950 ramp of OKLCH stops. A preset hue ships
 * its precomputed ramp; a custom hex builds one by interpolating the
 * default (blue) reference ramp around the new colour, exactly as the
 * original does. Applying a selection writes `--color-accent-*` inline
 * on <html> and sets an empty `data-accent` attribute; the default
 * (blue) clears both, so theme.css's own blue mapping shows through.
 * The selection + computed ramp persist under `boardui:accent`, and
 * changes broadcast on `boardui:accent-change` so every listener (the
 * landing dock, the colour page grid, embedded previews) stays in sync.
 */

import { useSyncExternalStore } from "react";

export const ACCENT_STORAGE_KEY = "boardui:accent";
export const ACCENT_CHANGE_EVENT = "boardui:accent-change";
export const ACCENT_DEFAULT_HUE = "blue";

export const ACCENT_STOPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type AccentStop = (typeof ACCENT_STOPS)[number];
export type AccentRamp = Record<AccentStop, string>;

/** Hue presets, precomputed OKLCH ramps verbatim from the original. */
export const ACCENT_PRESETS: Record<string, AccentRamp> = {
  red: { 50: "oklch(97.1% 0.013 17.38)", 100: "oklch(93.6% 0.032 17.717)", 200: "oklch(88.5% 0.062 18.334)", 300: "oklch(80.8% 0.114 19.571)", 400: "oklch(70.4% 0.191 22.216)", 500: "oklch(63.7% 0.237 25.331)", 600: "oklch(57.7% 0.245 27.325)", 700: "oklch(50.5% 0.213 27.518)", 800: "oklch(44.4% 0.177 26.899)", 900: "oklch(39.6% 0.141 25.723)", 950: "oklch(25.8% 0.092 26.042)" },
  orange: { 50: "oklch(98% 0.016 73.684)", 100: "oklch(95.4% 0.038 75.164)", 200: "oklch(90.1% 0.076 70.697)", 300: "oklch(83.7% 0.128 66.29)", 400: "oklch(75% 0.183 55.934)", 500: "oklch(70.5% 0.213 47.604)", 600: "oklch(64.6% 0.222 41.116)", 700: "oklch(55.3% 0.195 38.402)", 800: "oklch(47% 0.157 37.304)", 900: "oklch(40.8% 0.123 38.172)", 950: "oklch(26.6% 0.079 36.259)" },
  amber: { 50: "oklch(98.7% 0.022 95.277)", 100: "oklch(96.2% 0.059 95.617)", 200: "oklch(92.4% 0.12 95.746)", 300: "oklch(87.9% 0.169 91.605)", 400: "oklch(82.8% 0.189 84.429)", 500: "oklch(76.9% 0.188 70.08)", 600: "oklch(66.6% 0.179 58.318)", 700: "oklch(55.5% 0.163 48.998)", 800: "oklch(47.3% 0.137 46.201)", 900: "oklch(41.4% 0.112 45.904)", 950: "oklch(27.9% 0.077 45.635)" },
  yellow: { 50: "oklch(98.7% 0.026 102.212)", 100: "oklch(97.3% 0.071 103.193)", 200: "oklch(94.5% 0.129 101.54)", 300: "oklch(90.5% 0.182 98.111)", 400: "oklch(85.2% 0.199 91.936)", 500: "oklch(79.5% 0.184 86.047)", 600: "oklch(68.1% 0.162 75.834)", 700: "oklch(55.4% 0.135 66.442)", 800: "oklch(47.6% 0.114 61.907)", 900: "oklch(42.1% 0.095 57.708)", 950: "oklch(28.6% 0.066 53.813)" },
  lime: { 50: "oklch(98.6% 0.031 120.757)", 100: "oklch(96.7% 0.067 122.328)", 200: "oklch(93.8% 0.127 124.321)", 300: "oklch(89.7% 0.196 126.665)", 400: "oklch(84.1% 0.238 128.85)", 500: "oklch(76.8% 0.233 130.85)", 600: "oklch(64.8% 0.2 131.684)", 700: "oklch(53.2% 0.157 131.589)", 800: "oklch(45.3% 0.124 130.933)", 900: "oklch(40.5% 0.101 131.063)", 950: "oklch(27.4% 0.072 132.109)" },
  green: { 50: "oklch(98.2% 0.018 155.826)", 100: "oklch(96.2% 0.044 156.743)", 200: "oklch(92.5% 0.084 155.995)", 300: "oklch(87.1% 0.15 154.449)", 400: "oklch(79.2% 0.209 151.711)", 500: "oklch(72.3% 0.219 149.579)", 600: "oklch(62.7% 0.194 149.214)", 700: "oklch(52.7% 0.154 150.069)", 800: "oklch(44.8% 0.119 151.328)", 900: "oklch(39.3% 0.095 152.535)", 950: "oklch(26.6% 0.065 152.934)" },
  emerald: { 50: "oklch(97.9% 0.021 166.113)", 100: "oklch(95% 0.052 163.051)", 200: "oklch(90.5% 0.093 164.15)", 300: "oklch(84.5% 0.143 164.978)", 400: "oklch(76.5% 0.177 163.223)", 500: "oklch(69.6% 0.17 162.48)", 600: "oklch(59.6% 0.145 163.225)", 700: "oklch(50.8% 0.118 165.612)", 800: "oklch(43.2% 0.095 166.913)", 900: "oklch(37.8% 0.077 168.94)", 950: "oklch(26.2% 0.051 172.552)" },
  teal: { 50: "oklch(98.4% 0.014 180.72)", 100: "oklch(95.3% 0.051 180.801)", 200: "oklch(91% 0.096 180.426)", 300: "oklch(85.5% 0.138 181.071)", 400: "oklch(77.7% 0.152 181.912)", 500: "oklch(70.4% 0.14 182.503)", 600: "oklch(60% 0.118 184.704)", 700: "oklch(51.1% 0.096 186.391)", 800: "oklch(43.7% 0.078 188.216)", 900: "oklch(38.6% 0.063 188.416)", 950: "oklch(27.7% 0.046 192.524)" },
  cyan: { 50: "oklch(98.4% 0.019 200.873)", 100: "oklch(95.6% 0.045 203.388)", 200: "oklch(91.7% 0.08 205.041)", 300: "oklch(86.5% 0.127 207.078)", 400: "oklch(78.9% 0.154 211.53)", 500: "oklch(71.5% 0.143 215.221)", 600: "oklch(60.9% 0.126 221.723)", 700: "oklch(52% 0.105 223.128)", 800: "oklch(45% 0.085 224.283)", 900: "oklch(39.8% 0.07 227.392)", 950: "oklch(30.2% 0.056 229.695)" },
  sky: { 50: "oklch(97.7% 0.013 236.62)", 100: "oklch(95.1% 0.026 236.824)", 200: "oklch(90.1% 0.058 230.902)", 300: "oklch(82.8% 0.111 230.318)", 400: "oklch(74.6% 0.16 232.661)", 500: "oklch(68.5% 0.169 237.323)", 600: "oklch(58.8% 0.158 241.966)", 700: "oklch(50% 0.134 242.749)", 800: "oklch(44.3% 0.11 240.79)", 900: "oklch(39.1% 0.09 240.876)", 950: "oklch(29.3% 0.066 243.157)" },
  blue: { 50: "oklch(97% 0.014 254.604)", 100: "oklch(93.2% 0.032 255.585)", 200: "oklch(88.2% 0.059 254.128)", 300: "oklch(80.9% 0.105 251.813)", 400: "oklch(70.7% 0.165 254.624)", 500: "oklch(62.3% 0.214 259.815)", 600: "oklch(54.6% 0.245 262.881)", 700: "oklch(48.8% 0.243 264.376)", 800: "oklch(42.4% 0.199 265.638)", 900: "oklch(37.9% 0.146 265.522)", 950: "oklch(28.2% 0.091 267.935)" },
  indigo: { 50: "oklch(96.2% 0.018 272.314)", 100: "oklch(93% 0.034 272.788)", 200: "oklch(87% 0.065 274.039)", 300: "oklch(78.5% 0.115 274.713)", 400: "oklch(67.3% 0.182 276.935)", 500: "oklch(58.5% 0.233 277.117)", 600: "oklch(51.1% 0.262 276.966)", 700: "oklch(45.7% 0.24 277.023)", 800: "oklch(39.8% 0.195 277.366)", 900: "oklch(35.9% 0.144 278.697)", 950: "oklch(25.7% 0.09 281.288)" },
  violet: { 50: "oklch(96.9% 0.016 293.756)", 100: "oklch(94.3% 0.029 294.588)", 200: "oklch(89.4% 0.057 293.283)", 300: "oklch(81.1% 0.111 293.571)", 400: "oklch(70.2% 0.183 293.541)", 500: "oklch(60.6% 0.25 292.717)", 600: "oklch(54.1% 0.281 293.009)", 700: "oklch(49.1% 0.27 292.581)", 800: "oklch(43.2% 0.232 292.759)", 900: "oklch(38% 0.189 293.745)", 950: "oklch(28.3% 0.141 291.089)" },
  purple: { 50: "oklch(97.7% 0.014 308.299)", 100: "oklch(94.6% 0.033 307.174)", 200: "oklch(90.2% 0.063 306.703)", 300: "oklch(82.7% 0.119 306.383)", 400: "oklch(71.4% 0.203 305.504)", 500: "oklch(62.7% 0.265 303.9)", 600: "oklch(55.8% 0.288 302.321)", 700: "oklch(49.6% 0.265 301.924)", 800: "oklch(43.8% 0.218 303.724)", 900: "oklch(38.1% 0.176 304.987)", 950: "oklch(29.1% 0.149 302.717)" },
  fuchsia: { 50: "oklch(97.7% 0.017 320.058)", 100: "oklch(95.2% 0.037 318.852)", 200: "oklch(90.3% 0.076 319.62)", 300: "oklch(83.3% 0.145 321.434)", 400: "oklch(74% 0.238 322.16)", 500: "oklch(66.7% 0.295 322.15)", 600: "oklch(59.1% 0.293 322.896)", 700: "oklch(51.8% 0.253 323.949)", 800: "oklch(45.2% 0.211 324.591)", 900: "oklch(40.1% 0.17 325.612)", 950: "oklch(29.3% 0.136 325.661)" },
  pink: { 50: "oklch(97.1% 0.014 343.198)", 100: "oklch(94.8% 0.028 342.258)", 200: "oklch(89.9% 0.061 343.231)", 300: "oklch(82.3% 0.12 346.018)", 400: "oklch(71.8% 0.202 349.761)", 500: "oklch(65.6% 0.241 354.308)", 600: "oklch(59.2% 0.249 0.584)", 700: "oklch(52.5% 0.223 3.958)", 800: "oklch(45.9% 0.187 3.815)", 900: "oklch(40.8% 0.153 2.432)", 950: "oklch(28.4% 0.109 3.907)" },
  rose: { 50: "oklch(96.9% 0.015 12.422)", 100: "oklch(94.1% 0.03 12.58)", 200: "oklch(89.2% 0.058 10.001)", 300: "oklch(81% 0.117 11.638)", 400: "oklch(71.2% 0.194 13.428)", 500: "oklch(64.5% 0.246 16.439)", 600: "oklch(58.6% 0.253 17.585)", 700: "oklch(51.4% 0.222 16.935)", 800: "oklch(45.5% 0.188 13.697)", 900: "oklch(41% 0.159 10.272)", 950: "oklch(27.1% 0.105 12.094)" },
};

export const ACCENT_HUES = Object.keys(ACCENT_PRESETS);

/** The six hues the landing accent dock offers. */
export const DOCK_HUES = ["blue", "violet", "pink", "red", "amber", "emerald"];

/** Gloss-swatch radial stops [light, dark], verbatim from GLOSS_GRADIENTS. */
export const GLOSS_GRADIENTS: Record<string, [string, string]> = {
  red: ["#E74241", "#CF0100"],
  orange: ["#f47327", "#d83f00"],
  amber: ["#F09E38", "#E57F00"],
  yellow: ["#e7b021", "#cd8800"],
  lime: ["#88c81c", "#6aa400"],
  green: ["#36c15c", "#009f13"],
  emerald: ["#55BA82", "#009040"],
  teal: ["#27b5a2", "#00957c"],
  cyan: ["#1bb4ce", "#0093ad"],
  sky: ["#14a3e3", "#0082c6"],
  blue: ["#437EF7", "#004DE9"],
  indigo: ["#5e66ea", "#3a3bd4"],
  violet: ["#8554F6", "#3E00CD"],
  purple: ["#a257f2", "#811ade"],
  fuchsia: ["#d24bec", "#b000d8"],
  pink: ["#E34798", "#D3006D"],
  rose: ["#ee4262", "#cf0043"],
};

export type AccentSelection = { kind: "preset"; hue: string } | { kind: "custom"; hex: string };

export function parseOklch(value: string): { l: number; c: number; h: number } {
  const m = value.match(/oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)/);
  if (!m) throw new Error(`unparseable oklch: ${value}`);
  return { l: Number(m[1]) / 100, c: Number(m[2]), h: Number(m[3]) };
}

/** The default (blue) reference ramp, parsed — the custom ramp interpolates around it. */
const REFERENCE_RAMP: Record<AccentStop, { l: number; c: number; h: number }> = Object.fromEntries(
  ACCENT_STOPS.map((stop) => [stop, parseOklch(ACCENT_PRESETS.blue[stop])]),
) as Record<AccentStop, { l: number; c: number; h: number }>;

/** Validate a hex string and normalise it to lowercase `#rrggbb`, or null. */
export function normalizeHex(value: string): string | null {
  const m = value.trim().match(/^#?([0-9a-f]{6})$/i);
  return m ? `#${m[1].toLowerCase()}` : null;
}
export function isValidHex(value: string): boolean {
  return normalizeHex(value) !== null;
}

/** Hex → OKLCH (sRGB → linear → LMS → OKLCH), as on the original. */
export function hexToOklch(hex: string): { l: number; c: number; h: number } | null {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  const [r, g, b] = [0, 2, 4].map((at) => {
    const v = parseInt(norm.slice(at + 1, at + 3), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const lms0 = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const lms1 = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const lms2 = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * lms0 - 2.428592205 * lms1 + 0.4505937099 * lms2;
  const c = 0.0259040371 * lms0 + 0.7827717662 * lms1 - 0.808675766 * lms2;
  return {
    l: 0.2104542553 * lms0 + 0.793617785 * lms1 - 0.0040720468 * lms2,
    c: Math.hypot(a, c),
    h: ((180 * Math.atan2(c, a)) / Math.PI + 360) % 360,
  };
}

/** OKLCH → lowercase hex, as on the original. */
export function oklchToHex(value: string): string | null {
  let oklch: { l: number; c: number; h: number };
  try {
    oklch = parseOklch(value);
  } catch {
    return null;
  }
  const rad = (oklch.h * Math.PI) / 180;
  const a = oklch.c * Math.cos(rad);
  const b = oklch.c * Math.sin(rad);
  const c1 = (oklch.l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const d = (oklch.l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const u = (oklch.l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const channels = [
    4.0767416621 * c1 - 3.3077115913 * d + 0.2309699292 * u,
    -1.2684380046 * c1 + 2.6097574011 * d - 0.3413193965 * u,
    -0.0041960863 * c1 - 0.7034186147 * d + 1.707614701 * u,
  ];
  return `#${channels
    .map((v) => {
      const t = Math.min(1, Math.max(0, v));
      const s = t <= 0.0031308 ? 12.92 * t : 1.055 * t ** (1 / 2.4) - 0.055;
      return Math.round(255 * s).toString(16).padStart(2, "0");
    })
    .join("")}`;
}

/** The hex the colour field shows for a selection: the custom hex itself,
 * or the preset's 500 stop converted back to hex. */
export function hexForSelection(selection: AccentSelection | null): string {
  if (!selection) return "#2b7fff";
  if (selection.kind === "custom") return selection.hex;
  return oklchToHex(ACCENT_PRESETS[selection.hue]?.[500] ?? ACCENT_PRESETS.blue[500]) ?? "#2b7fff";
}

/** Build the ramp for a selection: preset ramps ship precomputed; a custom
 * hex interpolates the blue reference ramp around the new colour. */
export function rampForSelection(selection: AccentSelection): AccentRamp | null {
  if (selection.kind === "preset") {
    const ramp = ACCENT_PRESETS[selection.hue];
    return ramp ? { ...ramp } : null;
  }
  const target = hexToOklch(selection.hex);
  const hex = normalizeHex(selection.hex);
  if (!target || !hex) return null;
  const mid = REFERENCE_RAMP[500];
  const top = Math.max(REFERENCE_RAMP[50].l, target.l);
  const bottom = Math.min(REFERENCE_RAMP[950].l, target.l);
  const chromaScale = Math.min(target.c / mid.c, 1.5);
  return Object.fromEntries(
    ACCENT_STOPS.map((stop) => {
      if (stop === 500) return [stop, hex];
      const ref = REFERENCE_RAMP[stop];
      const lightness =
        ref.l > mid.l
          ? target.l + ((ref.l - mid.l) / (REFERENCE_RAMP[50].l - mid.l)) * (top - target.l)
          : target.l - ((mid.l - ref.l) / (mid.l - REFERENCE_RAMP[950].l)) * (target.l - bottom);
      const chroma = +(ref.c * chromaScale).toFixed(4);
      const hue = +((((target.h + (ref.h - mid.h)) % 360) + 360) % 360).toFixed(3);
      return [stop, `oklch(${+(100 * lightness).toFixed(1)}% ${chroma} ${hue})`];
    }),
  ) as AccentRamp;
}

function broadcast(selection: AccentSelection | null, source?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(ACCENT_CHANGE_EVENT, { detail: { selection, source } }));
}

/** Write a ramp onto <html> and mark the accent as set. */
export function applyAccentRamp(ramp: AccentRamp): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const stop of ACCENT_STOPS) root.style.setProperty(`--color-accent-${stop}`, ramp[stop]);
  root.setAttribute("data-accent", "");
}

/** Clear a custom accent: the default blue mapping in theme.css shows through. */
export function clearAccent(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const stop of ACCENT_STOPS) root.style.removeProperty(`--color-accent-${stop}`);
  root.removeAttribute("data-accent");
}

let cachedSelection: AccentSelection | null | undefined;

/** Read the persisted selection (validated), or null. */
export function readStoredAccent(): AccentSelection | null {
  try {
    const raw = localStorage.getItem(ACCENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { selection?: AccentSelection };
    const selection = parsed?.selection;
    if (selection?.kind === "preset" && selection.hue in ACCENT_PRESETS) return selection;
    if (selection?.kind === "custom" && typeof selection.hex === "string" && isValidHex(selection.hex))
      return { kind: "custom", hex: normalizeHex(selection.hex) as string };
    return null;
  } catch {
    return null;
  }
}

/** The current selection: the default (blue) reads as null, like the original. */
export function getAccentSelection(): AccentSelection | null {
  if (cachedSelection === undefined) cachedSelection = typeof window === "undefined" ? null : readStoredAccent();
  return cachedSelection;
}

/** Set an accent (null, or the blue preset, restores the default). */
export function setAccent(selection: AccentSelection | null, source?: string): void {
  if (typeof document === "undefined") return;
  if (!selection || (selection.kind === "preset" && selection.hue === ACCENT_DEFAULT_HUE)) {
    cachedSelection = null;
    clearAccent();
    try { localStorage.removeItem(ACCENT_STORAGE_KEY); } catch { /* private mode */ }
    broadcast(null, source);
    return;
  }
  const ramp = rampForSelection(selection);
  if (!ramp) return;
  cachedSelection = selection;
  applyAccentRamp(ramp);
  try { localStorage.setItem(ACCENT_STORAGE_KEY, JSON.stringify({ selection, ramp })); } catch { /* private mode */ }
  broadcast(selection, source);
}

/** Restore the persisted accent on load, if one is stored (the original's `E`). */
export function restoreAccent(): void {
  if (typeof document === "undefined" || document.documentElement.hasAttribute("data-accent")) return;
  const selection = readStoredAccent();
  if (!selection) return;
  const ramp = rampForSelection(selection);
  if (ramp) {
    cachedSelection = selection;
    applyAccentRamp(ramp);
  }
}

/** Subscribe to accent changes (the original's `Q`). */
export function onAccentChange(listener: (event: Event) => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(ACCENT_CHANGE_EVENT, listener);
  return () => window.removeEventListener(ACCENT_CHANGE_EVENT, listener);
}

/** Reactive current selection for components (dock, swatches, colour page). */
export function useAccentSelection(): AccentSelection | null {
  return useSyncExternalStore(
    onAccentChange,
    () => getAccentSelection(),
    () => null,
  );
}

