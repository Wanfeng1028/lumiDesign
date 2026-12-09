"use client";

import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/base/buttons/button";
import {
  BERKANT_X_URL,
  BOARDUI_X_URL,
  CAL_URL,
  DISCORD_URL,
  LICENSE_URL,
  MERTCAN_X_URL,
  PRIVACY_URL,
  TERMS_URL,
} from "./canvas-data";
import { focusCanvasWaitlist, useWaitlistJoined } from "./waitlist-form";

/**
 * Canvas footer — from boardui.com/canvas (captured 2026-12-10). "An
 * agentic design canvas for builders.", "Made in [EU flag] EU with love
 * from Mertcan & Berkant", Join waitlist / On the list, Talk to us,
 * the X + Discord links ("BoardUI elsewhere"), Features / Explore
 * columns, and the © 2026 BoardUI Canvas line with the legal links.
 */
const FEATURE_LINKS = [
  { label: "Motion", href: "#motion" },
  { label: "Breakpoints", href: "#breakpoints" },
  { label: "Design system", href: "#design-system" },
  { label: "Layouts", href: "#layouts" },
] as const;

const EXPLORE_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "BoardUI", href: "/" },
  { label: "FAQ", href: "#faq" },
] as const;

function FooterJoinButton() {
  const joined = useWaitlistJoined();
  return (
    <Button variant="primary" size="small" onClick={focusCanvasWaitlist}>
      {joined ? "On the list" : "Join waitlist"}
    </Button>
  );
}

export function CanvasFooter() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-[1276px] px-3 pb-10 sm:mt-36 sm:px-6 xl:px-0">
      <div className="flex flex-col gap-10 border-t border-separator-border pt-10 md:flex-row md:justify-between">
        <div className="flex max-w-[320px] flex-col gap-3">
          <Link href="/canvas" className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            <Image src="/canvas/brand/boardui-mark-64.png" alt="" width={32} height={32} className="size-8" />
            <span className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-headline-medium text-text-primary">Canvas</span>
              <span className="text-body-regular text-text-secondary">by BoardUI</span>
            </span>
          </Link>
          <p className="text-body-regular text-text-secondary">An agentic design canvas for builders.</p>
          <p className="flex flex-wrap items-center gap-x-1.5 text-body-regular text-text-secondary">
            Made in
            <Image src="/canvas/footer/eu-flag.png" alt="European Union flag" width={16} height={11} className="h-[11px] w-4" />
            EU with love from{" "}
            <a href={MERTCAN_X_URL} target="_blank" rel="noreferrer" className="text-text-primary underline">
              Mertcan<span className="sr-only"> on X, opens in a new tab</span>
            </a>{" "}
            &{" "}
            <a href={BERKANT_X_URL} target="_blank" rel="noreferrer" className="text-text-primary underline">
              Berkant<span className="sr-only"> on X, opens in a new tab</span>
            </a>
            .
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <FooterJoinButton />
            <a
              href={CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-body-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            >
              Talk to us<span className="sr-only">, book a 15 minute call, opens in a new tab</span>
            </a>
          </div>
          <ul role="list" aria-label="BoardUI elsewhere" className="mt-1 flex items-center gap-2">
            <li>
              <a
                href={BOARDUI_X_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="BoardUI on X"
                className="flex size-8 items-center justify-center rounded-lg text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                <Image src="/canvas/footer/x.svg" alt="" width={18} height={16} className="h-4 w-[18px]" />
              </a>
            </li>
            <li>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="BoardUI on Discord"
                className="flex size-8 items-center justify-center rounded-lg text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                <Image src="/canvas/footer/discord.svg" alt="" width={18} height={14} className="h-[14px] w-[18px]" />
              </a>
            </li>
          </ul>
        </div>
        <div className="flex gap-16">
          <nav aria-label="Features">
            <p className="text-body-medium font-medium text-text-primary">Features</p>
            <ul className="mt-3 flex flex-col gap-2">
              {FEATURE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-body-regular text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Explore">
            <p className="text-body-medium font-medium text-text-primary">Explore</p>
            <ul className="mt-3 flex flex-col gap-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-body-regular text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-separator-border pt-6 text-body-regular text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 BoardUI Canvas. All rights reserved.</p>
        <p className="flex gap-4">
          <a href={PRIVACY_URL} target="_blank" rel="noreferrer" className="outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            Privacy policy<span className="sr-only">, opens in a new tab</span>
          </a>
          <a href={TERMS_URL} target="_blank" rel="noreferrer" className="outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            Terms of service<span className="sr-only">, opens in a new tab</span>
          </a>
          <a href={LICENSE_URL} target="_blank" rel="noreferrer" className="outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            License<span className="sr-only">, opens in a new tab</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
