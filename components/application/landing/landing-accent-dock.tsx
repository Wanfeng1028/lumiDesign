"use client";

import { useEffect, useState } from "react";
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
 * The well popover on the original also carries a hue/saturation picker
 * above the hex field; this port keeps the hex field only — the field is
 * the path that commits a custom color.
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

/** The hex field inside the custom-color popover (module 260680 `h` +
 * the input half of `m`). A valid hex commits a custom accent live;
 * an invalid draft resets to the current accent on blur / Enter. */
function HexField({ source }: { source: string }) {
  const selection = useAccentSelection();
  const [initialHex] = useState(() => hexForSelection(selection));
  const [draft, setDraft] = useState(initialHex);
  useEffect(() => {
    setDraft(hexForSelection(selection));
  }, [selection]);

  const reset = () => {
    if (!isValidHex(draft)) setDraft(hexForSelection(selection));
  };

  return (
    <input
      type="text"
      dir="ltr"
      value={draft}
      spellCheck={false}
      aria-label="Hex color"
      onChange={(event) => {
        const value = event.currentTarget.value;
        setDraft(value);
        if (isValidHex(value)) setAccent({ kind: "custom", hex: value }, source);
      }}
      onBlur={reset}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          reset();
        }
      }}
      className="h-8 w-full min-w-0 rounded-2lg bg-background-tertiary-default px-2.5 font-mono text-[13px] text-text-primary uppercase outline-none ring-2 ring-transparent ring-inset transition-[background-color,box-shadow] duration-150 ease placeholder:text-text-placeholder focus:bg-background-primary-default focus:ring-border-focus-ring"
    />
  );
}

/** The rainbow well: art face, popover with the hex field (module 260680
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
      <Popover placement={placement} aria-label="Custom accent color">
        <HexField source={source} />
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
