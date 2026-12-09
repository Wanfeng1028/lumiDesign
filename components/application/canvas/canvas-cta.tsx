import Image from "next/image";

import { WaitlistForm } from "./waitlist-form";

/**
 * Final CTA — from boardui.com/canvas (captured 2026-12-10). "Let's make
 * ui design great again!" with "great" picked out, the selection chrome
 * around the heading, and the two final-art images (red@2x, fun@2x) at
 * the original's own positions, then the waitlist form and the
 * "First come, first served. Join early to get access early." line.
 */
export function CanvasCta() {
  return (
    <section
      id="early-access"
      aria-labelledby="canvas-cta-title"
      className="mx-auto mt-24 flex w-full max-w-[1276px] scroll-mt-20 flex-col items-center px-3 text-center sm:mt-36 sm:px-6 xl:px-0"
    >
      <div className="relative flex w-full justify-center">
        <h2
          id="canvas-cta-title"
          className="max-w-[640px] text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]"
        >
          Let&rsquo;s make ui design <span className="text-accent-500">great</span> again!
        </h2>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden h-full justify-center lg:flex">
          <span className="relative block h-full w-[1265px] max-w-full">
            <span className="absolute inset-0 rounded-lg border border-border-button-default" />
            <span className="absolute top-0 left-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
            <span className="absolute top-0 right-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
            <span className="absolute bottom-0 left-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
            <span className="absolute right-0 bottom-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
          </span>
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <Image
            src="/canvas/cta/red@2x.webp"
            alt=""
            width={253}
            height={131}
            className="absolute"
            style={{ left: 771, top: -3, width: 253, height: 130.5 }}
          />
          <Image
            src="/canvas/cta/fun@2x.webp"
            alt=""
            width={235}
            height={114}
            className="absolute"
            style={{ left: 791, top: 14, width: 235, height: 114 }}
          />
        </span>
      </div>
      <div className="mt-8 flex w-full justify-center">
        <WaitlistForm idPrefix="cta" />
      </div>
      <p className="mt-4 max-w-[570px] text-headline-medium text-text-secondary">
        First come, first served. Join early to get access early.
      </p>
    </section>
  );
}
