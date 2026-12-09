"use client";

import { useState } from "react";
import Image from "next/image";
import { RiPenNibLine } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { FeatureCard, MockupFrame } from "./canvas-features";
import { YouCursor } from "./canvas-cursor";
import { AGENT_SLOTS, LAYOUT_THUMBNAILS } from "./canvas-data";

const H2 = "text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]";
const SECTION = "mx-auto flex w-full max-w-[1276px] flex-col items-center px-3 sm:px-6 xl:px-0";

/**
 * Agent subscription canvas — from boardui.com/canvas (captured
 * 2026-12-10). The four agent marks sit on a canvas at the original's
 * own coordinates (409px-wide card), each with a wash gradient, a scan
 * band and selection handles; the original animates the wash/scan, here
 * the wash gently pulses. No names are rendered — the marks are the
 * logos themselves, exactly as on the original.
 */
function AgentSubscriptionMockup() {
  return (
    <MockupFrame label="Connect your existing agent subscription — agent canvas preview">
      <div className="relative mx-auto aspect-[409/476] w-full max-w-[409px]">
        {AGENT_SLOTS.map((slot) => (
          <div
            key={slot.agent}
            className="absolute"
            style={{
              left: `${(slot.left / 409) * 100}%`,
              top: `${(slot.top / 476) * 100}%`,
              width: `${(slot.width / 409) * 100}%`,
              height: `${(slot.height / 476) * 100}%`,
            }}
          >
            <Image
              src={slot.logo}
              alt={`${slot.agent} logo`}
              width={slot.width}
              height={slot.height}
              className="h-full w-full"
              draggable={false}
            />
            <span
              aria-hidden
              className="absolute inset-0 animate-pulse overflow-hidden rounded-lg bg-linear-to-br from-accent-400/10 via-accent-500/20 to-accent-400/10 [animation-duration:3s]"
            />
            <span aria-hidden className="absolute inset-0">
              <span className="absolute top-0 left-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
              <span className="absolute top-0 right-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
              <span className="absolute bottom-0 left-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
              <span className="absolute right-0 bottom-0 size-2 rounded-[2px] border border-border-button-default bg-background-primary-default" />
            </span>
          </div>
        ))}
        <YouCursor className="right-[12%] bottom-[8%]" />
      </div>
    </MockupFrame>
  );
}

function DesignSystemMockup() {
  return (
    <MockupFrame label="Works with your design system — button token preview">
      <div className="flex flex-col items-center gap-4 p-6 sm:p-10">
        <Button variant="primary" size="medium">
          I&rsquo;m a primary button
        </Button>
        <div className="flex items-center gap-3 rounded-xl border border-border-button-default bg-background-full px-4 py-3">
          <span className="font-mono text-[13px] text-text-primary">button-primary-default</span>
          <span className="flex items-center gap-1.5 text-body-regular text-text-secondary">
            <span className="size-4 rounded-sm bg-accent-400" aria-hidden />
            accent.400
          </span>
        </div>
      </div>
    </MockupFrame>
  );
}

function LayoutsMockup() {
  const [mode, setMode] = useState("grid");
  return (
    <MockupFrame label="Create and edit layouts — layout picker preview">
      <div className="flex flex-col gap-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg border border-border-button-default px-2 py-1 text-body-medium text-text-primary">6</span>
          <span className="text-body-regular text-text-secondary">
            <span className="font-medium text-text-primary">3 × 2</span>
          </span>
          <span className="text-body-regular text-text-secondary">
            <span className="font-medium text-text-primary">6</span> px
          </span>
          <span className="flex gap-2 text-body-regular text-text-secondary" aria-label="Padding values">
            <span>12</span>
            <span>12</span>
            <span>24</span>
            <span>24</span>
            <span>24</span>
            <span>24</span>
          </span>
          <SegmentedControl
            aria-label="Layout mode"
            selectedKeys={[mode]}
            onSelectionChange={(keys) => {
              const next = [...keys][0] as string | undefined;
              if (next) setMode(next);
            }}
          >
            <SegmentedControlItem id="grid">Grid</SegmentedControlItem>
            <SegmentedControlItem id="masonry">Masonry</SegmentedControlItem>
          </SegmentedControl>
          <span className="flex gap-3 text-body-regular text-text-secondary">
            <span>
              <span className="font-medium text-text-primary">Yes</span> / No
            </span>
            <span>
              Columns <span className="font-medium text-text-primary">3</span>
            </span>
            <span>
              Rows <span className="font-medium text-text-primary">2</span>
            </span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3" aria-hidden>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex h-16 items-center justify-center rounded-xl border border-border-button-default bg-background-full text-body-regular text-text-tertiary">
              {i + 1}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {LAYOUT_THUMBNAILS.map((layout) => (
            <figure key={layout.name} className="flex flex-col items-center gap-2">
              <Image
                src={layout.src}
                alt={`${layout.name} layout example`}
                width={layout.width}
                height={layout.height}
                className="h-28 w-full rounded-xl border border-border-button-default object-cover object-top"
              />
              <figcaption className="text-body-regular text-text-secondary">{layout.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
}

function TextPropertiesMockup() {
  return (
    <MockupFrame label="Play with text properties — typography panel preview">
      <div className="flex flex-col items-center gap-4 p-6 sm:p-10">
        <span className="font-serif text-[96px] leading-none text-text-primary" aria-hidden>
          Aa
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-regular text-text-secondary">
          <span>
            <span className="font-medium text-text-primary">Times New Roman</span> · Regular
          </span>
          <span>
            <span className="font-medium text-text-primary">152</span> px
          </span>
          <span>
            <span className="font-medium text-text-primary">196</span> px
          </span>
          <span>
            <span className="font-medium text-text-primary">5.8%</span>
          </span>
        </div>
      </div>
    </MockupFrame>
  );
}

function SvgIconsMockup() {
  return (
    <MockupFrame label="Create SVG icons — icon editor preview">
      <div className="flex flex-col items-center gap-4 p-6 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-border-button-default bg-background-full">
          <RiPenNibLine className="size-6 text-text-primary" aria-hidden />
        </span>
        <svg width="120" height="80" viewBox="0 0 120 80" className="text-text-primary" aria-hidden>
          <path
            d="M10 70 C 30 10, 60 10, 70 40 S 100 75, 110 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="70" r="3" fill="currentColor" />
          <circle cx="110" cy="30" r="3" fill="currentColor" />
        </svg>
        <p className="text-body-regular text-text-secondary">Motion in progress</p>
        <Button variant="primary" size="small">
          Create motion
        </Button>
      </div>
    </MockupFrame>
  );
}

/**
 * "Connect your agent and start working with your design system or create
 * a new one" — the five blocks from boardui.com/canvas (captured
 * 2026-12-10). The cards sit in a 409px grid (three per row on desktop),
 * each with its mockup first, then its title and blurb.
 */
export function CanvasDesignSystem() {
  return (
    <section
      id="design-system"
      aria-labelledby="canvas-agent-ds-title"
      className={`${SECTION} mt-24 scroll-mt-20 sm:mt-36`}
    >
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 id="canvas-agent-ds-title" className={H2}>
          Connect your agent and start working with your
          <br className="sm:hidden" />
          design system or create a new one
        </h2>
      </div>
      <div className="mt-12 grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          flush
          id="agent-subscription"
          title="Connect your existing agent subscription"
          blurb="Bring your current agent to the chat or use the MCP to start designs from wherever you prefer."
        >
          <AgentSubscriptionMockup />
        </FeatureCard>
        <FeatureCard
          flush
          id="works-with-ds"
          title="Works with your design system"
          blurb="Create your own design system or pull your existing one into Canvas. Keep designing with what you have, iterate and push back to production."
        >
          <DesignSystemMockup />
        </FeatureCard>
        <FeatureCard
          flush
          id="layouts"
          title="Create and edit layouts as you wish"
          blurb="You need to change the layout of the grid or change some paddings or gaps? well, it's easy."
        >
          <LayoutsMockup />
        </FeatureCard>
        <FeatureCard
          flush
          id="text-properties"
          title="Play with text properties"
          blurb="Do you call it typeface or font? well doesn't matter. You can define fonts sizes in px, rem, em, % or ch."
        >
          <TextPropertiesMockup />
        </FeatureCard>
        <FeatureCard
          flush
          id="svg-icons"
          title="Create SVG icons and animate it"
          blurb="Be precise as possible, design icons with pen tool or let your agent design and animate it for you."
        >
          <SvgIconsMockup />
        </FeatureCard>
      </div>
    </section>
  );
}
