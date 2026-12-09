"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { BREAKPOINT_IMAGE, BREAKPOINT_TABS } from "./canvas-data";

/**
 * "Adapt your design to different breakpoints with your agent" — from
 * boardui.com/canvas (captured 2026-12-10). One screenshot
 * (medical-desktop-1440.webp, srcSet 1024/1440/2048, sizes
 * "(max-width: 1179.98px) 75vw, 1019px") inside a frame whose width
 * follows the tab; the light screenshot variant is shown in light mode,
 * exactly as the original swaps them by theme. The play button replays
 * the original's "Generating: medical report dashboard" reveal.
 */
export function CanvasBreakpoints() {
  const [tab, setTab] = useState<string>("desktop");
  const [generating, setGenerating] = useState(false);
  const timerRef = useRef<number | null>(null);
  const current = BREAKPOINT_TABS.find((t) => t.id === tab) ?? BREAKPOINT_TABS[0];

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const replay = () => {
    if (generating) return;
    setGenerating(true);
    timerRef.current = window.setTimeout(() => setGenerating(false), 1200);
  };

  return (
    <section
      id="breakpoints"
      aria-labelledby="canvas-breakpoints-title"
      className="mx-auto mt-24 flex w-full max-w-[1276px] scroll-mt-20 flex-col items-center px-3 sm:mt-36 sm:px-6 xl:px-0"
    >
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2
          id="canvas-breakpoints-title"
          className="text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]"
        >
          Adapt your design to different breakpoints with your agent
        </h2>
      </div>
      <div className="mt-8 flex w-full flex-col items-center gap-4">
        <div
          className="relative w-full overflow-hidden rounded-3xl border border-border-button-default bg-background-primary-default shadow-xs"
          style={{ maxWidth: current.frameWidth }}
        >
          <div className="flex items-center gap-2 border-b border-separator-border px-3 py-2">
            <button
              type="button"
              onClick={replay}
              aria-label="Play breakpoint preview"
              className="inline-flex size-7 items-center justify-center rounded-md text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            >
              <Image src="/canvas/breakpoints/frame-play.svg" alt="" width={14} height={14} className="size-3.5" />
            </button>
            <span className="text-body-medium text-text-primary">{BREAKPOINT_IMAGE.alt}</span>
            <span className="text-body-regular text-text-tertiary">{current.label.toLowerCase()}</span>
            <span className="ms-auto text-body-regular text-text-tertiary">{current.frameWidth}px</span>
            <Image src="/canvas/breakpoints/frame-plus.svg" alt="" width={14} height={14} className="size-3.5" aria-hidden />
          </div>
          {generating ? (
            <p className="flex h-[240px] items-center justify-center text-body-regular text-text-tertiary sm:h-[420px]">
              Generating: medical report dashboard
            </p>
          ) : (
            <>
              {/* Plain <img>: next/image has no srcSet prop, and the original
                  serves exactly these srcSet/sizes values. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BREAKPOINT_IMAGE.src}
                srcSet={BREAKPOINT_IMAGE.srcSet}
                sizes={BREAKPOINT_IMAGE.sizes}
                alt={BREAKPOINT_IMAGE.alt}
                width={1440}
                height={900}
                className="hidden h-auto w-full dark:block"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BREAKPOINT_IMAGE.srcLight}
                srcSet={BREAKPOINT_IMAGE.srcSetLight}
                sizes={BREAKPOINT_IMAGE.sizes}
                alt={BREAKPOINT_IMAGE.alt}
                width={1440}
                height={900}
                className="h-auto w-full dark:hidden"
              />
            </>
          )}
          <div className="flex items-center gap-2 border-t border-separator-border px-3 py-2">
            <span className="flex-1 truncate rounded-lg border border-border-button-default px-3 py-1.5 text-body-regular text-text-primary">
              Hi, what do you need today?
            </span>
            <span className="text-body-regular text-text-tertiary">Opus 5.5</span>
          </div>
        </div>
        <SegmentedControl
          aria-label="Breakpoint"
          selectedKeys={[tab]}
          onSelectionChange={(keys) => {
            const next = [...keys][0] as string | undefined;
            if (next) setTab(next);
          }}
        >
          {BREAKPOINT_TABS.map((t) => (
            <SegmentedControlItem key={t.id} id={t.id}>
              <span className="flex items-center gap-1.5">
                <Image src={t.icon} alt="" width={16} height={16} className="size-4" aria-hidden />
                {t.label}
              </span>
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    </section>
  );
}
