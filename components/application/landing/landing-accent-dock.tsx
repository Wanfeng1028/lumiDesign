"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Transition } from "motion/react";

import { Popover, PopoverTrigger } from "@/components/base/popover/popover";
import { useTemplateCopy } from "@/components/foundations/template-copy/template-copy";
import { cx } from "@/utils/cx";
import {
  DOCK_HUES,
  GLOSS_GRADIENTS,
  hexForSelection,
  isValidHex,
  setAccent,
  useAccentSelection,
} from "@/components/application/theme/accent";

/**
 * The landing accent dock (boardui.com, js/36kdyyfb-yveb.js
 * `LandingAccentDock` + js/1apmdf-kr--of.js module 260680
 * `GlossSwatch` / `RainbowGlossWell`): a fixed pill at the bottom of the
 * homepage — "Make it yours", the six hue swatches, and the rainbow well
 * that opens the custom-color popover. Picking a hue re-tints the whole
 * page through the accent engine (`theme/accent.ts`).
 *
 * The well popover carries the original's hue/saturation picker above
 * the hex field (module 260680 `m`): an HSV saturation/brightness
 * panel, a hue strip, a gloss preview dot and the hex input, all
 * committing a custom accent live.
 */

/** The four gloss spans every gloss swatch carries (module 260680 `b`). */
function GlossOverlay() {
  return (
    <>
      <span aria-hidden className="absolute inset-0 bg-linear-to-b from-[#ffffff00] to-[#ffffff4d]" />
      <span aria-hidden className="absolute top-0 left-[7.7%] h-[38.5%] w-[84.6%] rounded-[50%] bg-linear-to-b from-[#ffffff80] to-[#ffffff00] blur-[0.5px]" />
      <span aria-hidden className="absolute top-0 left-[34.6%] h-[11.5%] w-[30.8%] rounded-[50%] bg-linear-to-b from-[#ffffff80] to-[#ffffff00] blur-[1px]" />
      <span aria-hidden className="absolute top-[73.1%] left-[-23.1%] h-[53.8%] w-[138.5%] rounded-[50%] bg-linear-to-b from-[#ffffff00] to-[#ffffff80] blur-[0.5px]" />
    </>
  );
}

/** The inset ring that marks the active swatch (module 260680 `v`). */
function ActiveRing() {
  return <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_2px_rgb(0_0_0/0.30)]" />;
}

/** One hue swatch (module 260680 `GlossSwatch`). */
export function GlossSwatch({
  hue,
  active,
  source,
  cellClassName = "size-[26px]",
  onSelect,
  label,
}: {
  hue: string;
  active?: boolean;
  source: string;
  cellClassName?: string;
  onSelect?: () => void;
  label?: string;
}) {
  const [light, dark] = GLOSS_GRADIENTS[hue] ?? GLOSS_GRADIENTS.blue;
  return (
    <button
      type="button"
      aria-label={label ?? `${hue} accent`}
      aria-pressed={active}
      title={hue}
      onClick={() => (onSelect ? onSelect() : setAccent({ kind: "preset", hue }, source))}
      className={cx(
        "relative shrink-0 cursor-pointer overflow-hidden rounded-full transition-transform duration-150 ease-out outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2",
        cellClassName,
      )}
      style={{ background: `radial-gradient(closest-side circle at 50% 50%, ${light} 0%, ${dark} 100%)` }}
    >
      <GlossOverlay />
      {active ? <ActiveRing /> : null}
    </button>
  );
}

/** The rainbow art inside the well (module 260680 `RainbowGlossArt`). */
function RainbowGlossArt() {
  return (
    <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
      <Image
        src="/accent-rainbow-well-light.png"
        loading="eager"
        alt=""
        fill
        sizes="128px"
        className="theme-asset-light object-cover"
      />
      <Image
        src="/accent-rainbow-well-dark.png"
        loading="eager"
        alt=""
        fill
        sizes="128px"
        className="theme-asset-dark object-cover"
      />
    </span>
  );
}

/** HSV helpers (module 260680 `d` / `u` / `p`). */
type Hsv = { h: number; s: number; v: number };

function hexToHsv(hex: string): Hsv | null {
  const match = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!match) return null;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(match[1].slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  let h = 0;
  if (delta !== 0) {
    h =
      max === r
        ? ((g - b) / delta + 6 * (g < b ? 1 : 0)) * 60
        : max === g
          ? ((b - r) / delta + 2) * 60
          : ((r - g) / delta + 4) * 60;
  }
  return { h, s: max === 0 ? 0 : delta / max, v: max };
}

function hsvToHex({ h, s, v }: Hsv): string {
  const channel = (n: number) => {
    const i = (n + h / 60) % 6;
    return Math.round(255 * (v - v * s * Math.max(0, Math.min(i, 4 - i, 1))))
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Pointer-drag plumbing for the picker surfaces (module 260680 `x`). */
function usePickerDrag(onPick: (x: number, y: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const pick = useCallback(
    (event: React.PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      onPick(clamp01((event.clientX - rect.left) / rect.width), clamp01((event.clientY - rect.top) / rect.height));
    },
    [onPick],
  );
  return {
    ref,
    onPointerDown: useCallback(
      (event: React.PointerEvent) => {
        event.preventDefault();
        ref.current?.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        pick(event);
      },
      [pick],
    ),
    onPointerMove: useCallback(
      (event: React.PointerEvent) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) pick(event);
      },
      [pick],
    ),
  };
}

const PICKER_THUMB =
  "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-white/0 shadow-[0_2px_4px_rgb(0_0_0/0.18),inset_0_0_0_1px_rgb(0_0_0/0.06)]";

/** The hue/saturation picker + hex field (module 260680 `m`). */
function AccentColorPicker({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (hex: string) => void;
  className?: string;
}) {
  const [hsv, setHsv] = useState<Hsv>(() => hexToHsv(value) ?? { h: 259, s: 0.83, v: 1 });
  const [draft, setDraft] = useState(() => value.toLowerCase());
  const [seenValue, setSeenValue] = useState(() => value.toLowerCase());
  const [committed, setCommitted] = useState(() => value.toLowerCase());
  const frameRef = useRef(0);

  const normalized = value.toLowerCase();
  if (normalized !== seenValue) {
    setSeenValue(normalized);
    if (normalized !== committed) {
      const parsed = hexToHsv(normalized);
      if (parsed) {
        setCommitted(normalized);
        setHsv(parsed);
        setDraft(normalized);
      }
    }
  }

  const commitHsv = useCallback(
    (next: Hsv) => {
      setHsv(next);
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const hex = hsvToHex(next);
        setCommitted(hex);
        setDraft(hex);
        onChange(hex);
      });
    },
    [onChange],
  );
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const saturationDrag = usePickerDrag(
    useCallback((x: number, y: number) => commitHsv({ ...hsv, s: x, v: 1 - y }), [commitHsv, hsv]),
  );
  const hueDrag = usePickerDrag(
    useCallback((x: number) => commitHsv({ ...hsv, h: Math.min(360 * x, 359.9) }), [commitHsv, hsv]),
  );

  const commitDraft = () => {
    const parsed = hexToHsv(draft);
    if (!parsed) {
      setDraft(committed);
      return;
    }
    const hex = hsvToHex(parsed);
    setCommitted(hex);
    setHsv(parsed);
    setDraft(hex);
    onChange(hex);
  };

  const pureHue = hsvToHex({ h: hsv.h, s: 1, v: 1 });
  const currentHex = hsvToHex(hsv);

  return (
    <div className={cx("flex flex-col gap-2.5", className)}>
      <div
        {...saturationDrag}
        role="slider"
        tabIndex={0}
        aria-label="Saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(100 * hsv.v)}
        aria-valuetext={`saturation ${Math.round(100 * hsv.s)}%, brightness ${Math.round(100 * hsv.v)}%`}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 0.1 : 0.02;
          const patch = {
            ArrowLeft: { s: clamp01(hsv.s - step) },
            ArrowRight: { s: clamp01(hsv.s + step) },
            ArrowUp: { v: clamp01(hsv.v + step) },
            ArrowDown: { v: clamp01(hsv.v - step) },
          }[event.key];
          if (patch) {
            event.preventDefault();
            commitHsv({ ...hsv, ...patch });
          }
        }}
        className="relative aspect-[3/2] w-full cursor-crosshair touch-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2"
        style={{
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pureHue})`,
          backgroundBlendMode: "normal",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06),inset_0_1px_0_rgb(255_255_255/0.12)]"
        />
        <span
          aria-hidden
          className={PICKER_THUMB}
          style={{ left: `${100 * hsv.s}%`, top: `${(1 - hsv.v) * 100}%`, background: currentHex }}
        />
      </div>
      <div
        {...hueDrag}
        role="slider"
        tabIndex={0}
        aria-label="Hue"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(hsv.h)}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 15 : 3;
          const delta =
            event.key === "ArrowLeft" || event.key === "ArrowDown"
              ? -step
              : event.key === "ArrowRight" || event.key === "ArrowUp"
                ? step
                : null;
          if (delta !== null) {
            event.preventDefault();
            commitHsv({ ...hsv, h: Math.min(Math.max(hsv.h + delta, 0), 359.9) });
          }
        }}
        className="relative h-3 w-full cursor-pointer touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2"
        style={{
          background:
            "linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]"
        />
        <span
          aria-hidden
          className={cx(PICKER_THUMB, "top-1/2")}
          style={{ left: `${(hsv.h / 360) * 100}%`, background: pureHue }}
        />
      </div>
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className="relative size-8 shrink-0 overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]"
          style={{ background: currentHex }}
        >
          <GlossOverlay />
        </span>
        <input
          type="text"
          dir="ltr"
          value={draft}
          spellCheck={false}
          aria-label="Hex color"
          onChange={(event) => setDraft(event.currentTarget.value)}
          onBlur={commitDraft}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commitDraft();
            }
          }}
          className="h-8 w-full min-w-0 rounded-2lg bg-background-tertiary-default px-2.5 font-mono text-[13px] text-text-primary uppercase outline-none ring-2 ring-transparent ring-inset transition-[background-color,box-shadow] duration-150 ease placeholder:text-text-placeholder focus:bg-background-primary-default focus:ring-border-focus-ring"
        />
      </div>
    </div>
  );
}

/** Picker bound to the accent engine (module 260680 `h`). */
function AccentPickerField({ source }: { source: string }) {
  const selection = useAccentSelection();
  const [initialHex] = useState(() => hexForSelection(selection));
  const value = selection?.kind === "custom" ? selection.hex : initialHex;
  return (
    <AccentColorPicker
      value={value}
      onChange={(hex) => {
        if (isValidHex(hex)) setAccent({ kind: "custom", hex }, source);
      }}
    />
  );
}

/** The rainbow well: art face, popover with the hue/saturation picker (module 260680
 * `RainbowGlossWell` + the generic well `g`). */
export function RainbowGlossWell({
  placement = "bottom",
  active,
  source,
  cellClassName = "size-[26px]",
}: {
  placement?: "top" | "bottom" | "top end" | "bottom end";
  active?: boolean;
  source: string;
  cellClassName?: string;
}) {
  return (
    <PopoverTrigger>
      <button
        type="button"
        aria-label="Custom color"
        className={cx(
          "relative flex shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110",
          cellClassName,
        )}
      >
        <RainbowGlossArt />
        {active ? <ActiveRing /> : null}
      </button>
      <Popover placement={placement} aria-label="Custom accent color" className="w-[248px] rounded-3xl p-0" dialogClassName="gap-0 p-2.5">
        <AccentPickerField source={source} />
      </Popover>
    </PopoverTrigger>
  );
}

export function LandingAccentDock() {
  const copy = useTemplateCopy();
  const selection = useAccentSelection();
  const reducedMotion = useReducedMotion();
  const [labelCollapsed, setLabelCollapsed] = useState(false);
  const activeHue = selection == null ? "blue" : selection.kind === "preset" ? selection.hue : null;

  useEffect(() => {
    const timer = setTimeout(() => setLabelCollapsed(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const itemTransition = (index: number): Transition => ({
    delay: 1.35 + 0.3 * index,
    scale: { delay: 1.35 + 0.3 * index, type: "spring", visualDuration: 0.5, bounce: 0.25 },
    width: { delay: 1.35 + 0.3 * index, duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    opacity: { delay: 1.35 + 0.3 * index, duration: 0.2, ease: "easeOut" },
  });
  const itemWidth = (index: number) => (index === 0 ? 26 : 30);

  return copy(
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 sm:bottom-5 min-[68.75rem]:bottom-6">
      <motion.div
        initial={!reducedMotion && { opacity: 0, y: 28, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex h-10 items-center rounded-full border border-border-button-default bg-background-primary-default px-[7px] shadow-xs"
      >
        <motion.span
          animate={labelCollapsed ? { width: 0 } : undefined}
          transition={{ duration: 0.3 * Number(!reducedMotion), ease: [0.4, 0, 0.2, 1], delay: 0.12 * Number(!reducedMotion) }}
          className="overflow-hidden max-sm:hidden"
        >
          <motion.span
            animate={
              labelCollapsed
                ? reducedMotion
                  ? { opacity: 0 }
                  : { x: [0, 5, -32], opacity: [1, 1, 0] }
                : undefined
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.38, times: [0, 0.38, 1], ease: ["easeOut", "easeIn"] }
            }
            className="inline-block pr-2 pl-[6px] text-body-2-medium whitespace-nowrap text-text-tertiary"
          >
            Make it yours
          </motion.span>
        </motion.span>
        <div className="flex items-center">
          {DOCK_HUES.map((hue, index) => (
            <motion.span
              key={hue}
              initial={!reducedMotion && { width: 0, scale: 2, opacity: 0 }}
              animate={{ width: itemWidth(index), scale: 1, opacity: 1 }}
              transition={itemTransition(index)}
              className={cx("flex items-center", index > 0 && "justify-end")}
            >
              <GlossSwatch hue={hue} active={hue === activeHue} source="landing_dock" />
            </motion.span>
          ))}
          <motion.span
            initial={!reducedMotion && { width: 0, scale: 2, opacity: 0 }}
            animate={{ width: itemWidth(DOCK_HUES.length), scale: 1, opacity: 1 }}
            transition={itemTransition(DOCK_HUES.length)}
            className="flex items-center justify-end"
          >
            <RainbowGlossWell placement="top" active={selection?.kind === "custom"} source="landing_dock" />
          </motion.span>
        </div>
      </motion.div>
    </div>,
  );
}
