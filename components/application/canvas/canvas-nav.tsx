"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { ThemeToggle } from "@/components/application/theme/theme-toggle";
import { CAL_URL, DISCORD_URL } from "./canvas-data";
import { focusCanvasWaitlist, useWaitlistJoined } from "./waitlist-form";

const NAV_LINKS: { label: string; href: string; external?: boolean; note?: string }[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "BoardUI", href: "/" },
  { label: "Join Discord", href: DISCORD_URL, external: true },
  { label: "FAQ", href: "#faq" },
  { label: "Talk to us", href: CAL_URL, external: true, note: ", book a 15 minute call, opens in a new tab" },
];

function JoinButton({ onDone }: { onDone?: () => void }) {
  const joined = useWaitlistJoined();
  return (
    <Button
      variant="primary"
      size="small"
      onClick={() => {
        focusCanvasWaitlist();
        onDone?.();
      }}
    >
      {joined ? "On the list" : "Join waitlist"}
    </Button>
  );
}

function NavLink({
  link,
  onNavigate,
}: {
  link: (typeof NAV_LINKS)[number];
  onNavigate?: () => void;
}) {
  const inner = (
    <>
      {link.label}
      {link.note ? <span className="sr-only">{link.note}</span> : null}
    </>
  );
  const className =
    "rounded-lg px-3 py-2 text-body-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring";
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className} onClick={onNavigate}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className} onClick={onNavigate}>
      {inner}
    </Link>
  );
}

/**
 * Canvas nav — from boardui.com/canvas (captured 2026-12-10). Distinct
 * from the main site nav: the BoardUI mark + "Canvas by BoardUI", the
 * five links (Pricing, BoardUI, Join Discord, FAQ, Talk to us), a theme
 * toggle, and the "Join waitlist" button, which flips to "On the list"
 * once joined and focuses the hero waitlist input on click.
 */
export function CanvasNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-separator-border bg-background-full/80 backdrop-blur-md">
      <nav aria-label="Canvas" className="mx-auto flex h-14 w-full max-w-[1276px] items-center gap-2 px-3 sm:px-6 xl:px-0">
        <Link
          href="/canvas"
          className="flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          <Image src="/canvas/brand/boardui-mark-64.png" alt="" width={32} height={32} className="size-8" />
          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-headline-medium text-text-primary">Canvas</span>
            <span className="text-body-regular text-text-secondary">by BoardUI</span>
          </span>
        </Link>
        <div className="ms-auto hidden items-center md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.label} link={link} />
          ))}
        </div>
        <div className="ms-auto flex items-center gap-1 md:ms-0">
          <ThemeToggle />
          <span className="hidden sm:inline-flex">
            <JoinButton />
          </span>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="canvas-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-lg text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring md:hidden"
          >
            {menuOpen ? <RiCloseLine className="size-5" aria-hidden /> : <RiMenuLine className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>
      {menuOpen ? (
        <div id="canvas-mobile-menu" className="border-t border-separator-border px-3 py-3 md:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.label} link={link} onNavigate={() => setMenuOpen(false)} />
            ))}
            <span className="mt-2">
              <JoinButton onDone={() => setMenuOpen(false)} />
            </span>
          </div>
        </div>
      ) : null}
    </header>
  );
}
