"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { RiVolumeMuteLine, RiVolumeUpLine } from "@remixicon/react";

import { WaitlistForm } from "./waitlist-form";
import { GRAFFITI_SOUND_KEY } from "./canvas-data";

/**
 * Hero — from boardui.com/canvas (captured 2026-12-10). The graffiti
 * layer behind the headline is canvas-painted on the original (the
 * /canvas/graffiti.svg + graffiti-phone.svg files are the reduced-motion
 * fallback art, shown here as the static layer); the "Graffiti sound"
 * toggle persists in localStorage under boardui:canvas-graffiti-sound.
 * The H1 breaks after "production" on wide screens only.
 */
export function CanvasHero() {
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    try {
      setSoundOn(window.localStorage.getItem(GRAFFITI_SOUND_KEY) === "on");
    } catch {
      // Storage unavailable — sound stays off.
    }
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    try {
      if (next) {
        window.localStorage.setItem(GRAFFITI_SOUND_KEY, "on");
      } else {
        window.localStorage.removeItem(GRAFFITI_SOUND_KEY);
      }
    } catch {
      // Storage unavailable — the toggle still works this session.
    }
  };

  return (
    <section
      id="overview"
      aria-labelledby="canvas-hero-title"
      className="relative mx-auto flex w-full max-w-[1276px] flex-col items-center overflow-hidden px-3 pt-20 pb-16 text-center sm:px-6 sm:pt-28 xl:px-0"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/canvas/graffiti.svg"
          alt=""
          fill
          priority
          className="hidden object-cover object-top opacity-60 sm:block"
        />
        <Image
          src="/canvas/graffiti-phone.svg"
          alt=""
          fill
          priority
          className="object-cover object-top opacity-60 sm:hidden"
        />
      </div>
      <div className="relative flex items-center gap-2">
        <p className="rounded-full border border-border-button-default bg-background-primary-default px-3 py-1 text-body-regular text-text-secondary">
          Join waitlist for early access
        </p>
        <button
          type="button"
          aria-label="Graffiti sound"
          aria-pressed={soundOn}
          onClick={toggleSound}
          className="inline-flex size-8 items-center justify-center rounded-full border border-border-button-default bg-background-primary-default text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          {soundOn ? (
            <RiVolumeUpLine className="size-4" aria-hidden />
          ) : (
            <RiVolumeMuteLine className="size-4" aria-hidden />
          )}
        </button>
      </div>
      <h1
        id="canvas-hero-title"
        className="relative mt-6 max-w-[820px] text-[36px] leading-[43px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[72px] sm:leading-[84px]"
      >
        Design and ship to production
        <br className="hidden sm:block" />
        in the same canvas
      </h1>
      <p className="relative mt-5 max-w-[640px] text-headline-medium text-text-secondary">
        Bring your favorite agents into Canvas and start designing together. Push updates to your repo when
        you&rsquo;re ready.
      </p>
      <div id="waitlist" className="relative mt-8 flex w-full scroll-mt-24 justify-center">
        <WaitlistForm idPrefix="hero" />
      </div>
    </section>
  );
}
