"use client";

import { useState } from "react";
import Image from "next/image";
import { RiGithubFill, RiSparklingLine } from "@remixicon/react";

import { Button } from "@/components/base/buttons/button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { Input } from "@/components/base/input/input";
import { LiquidGlassSurface } from "@/components/application/liquid-glass/liquid-glass";
import { MOTION_GROUPS, SKILLS, SKILL_CATEGORIES } from "./canvas-data";
import { YouCursor } from "./canvas-cursor";

const H3 = "text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[32px] sm:leading-[38px]";
const H2 = "text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]";
const SECTION = "mx-auto flex w-full max-w-[1276px] flex-col items-center px-3 sm:px-6 xl:px-0";

/**
 * Feature card — the original renders the visual FIRST and the title +
 * blurb below it (PD4Hwq_card on boardui.com/canvas).
 */
export function FeatureCard({
  id,
  title,
  blurb,
  children,
  flush = false,
}: {
  id: string;
  title: string;
  blurb: string;
  children: React.ReactNode;
  /** Skip the top margin when cards sit in a grid instead of a stack. */
  flush?: boolean;
}) {
  return (
    <div
      id={id}
      className={
        flush
          ? "flex w-full flex-col items-center scroll-mt-20"
          : "mt-20 flex w-full flex-col items-center scroll-mt-20 sm:mt-28"
      }
    >
      <div className="w-full">{children}</div>
      <div className="mt-8 flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h3 className={H3}>{title}</h3>
        <p className="max-w-[570px] text-headline-medium text-text-secondary">{blurb}</p>
      </div>
    </div>
  );
}

export function MockupFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      aria-label={label}
      className="relative w-full overflow-hidden rounded-3xl border border-border-button-default bg-background-primary-default shadow-xs"
    >
      {children}
    </div>
  );
}

/** "Design with an agent that has taste" — plan card + Pro upgrade + Fill/Radius + chat. */
function TasteMockup() {
  return (
    <MockupFrame label="Design with an agent that has taste — plan card preview">
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
        <div className="flex flex-col gap-3 rounded-2xl border border-border-button-default bg-background-full p-4">
          <div className="flex items-center gap-2 text-body-regular text-text-tertiary">
            <RiSparklingLine className="size-4" aria-hidden />
            plan card
          </div>
          <p className="text-body-regular text-text-secondary">Generating: plan card</p>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-headline-medium font-medium text-text-primary">Pro</span>
            <span className="text-headline-medium text-text-primary">$12</span>
            <span className="text-body-regular text-text-secondary">/ month</span>
          </div>
          <p className="text-body-regular text-text-secondary">Unlimited agents and private canvases.</p>
          <Button variant="primary" size="small" className="mt-1 self-start">
            Upgrade to Pro
          </Button>
        </div>
        <div className="flex flex-col gap-3 rounded-2xl border border-border-button-default bg-background-full p-4">
          <div className="flex items-center gap-2 text-body-regular text-text-secondary">
            <span className="font-medium text-text-primary">Fill</span>
            <span className="flex items-center gap-1.5">
              <span className="size-4 rounded-sm bg-accent-400" aria-hidden />
              <span className="font-mono text-[13px] text-text-primary">2B7FFF</span>
            </span>
            <span className="ms-auto text-text-primary">100%</span>
          </div>
          <div className="flex items-center gap-2 text-body-regular text-text-secondary">
            <span className="font-medium text-text-primary">Radius</span>
            <span className="ms-auto">
              <span className="text-text-primary">20</span> px
            </span>
          </div>
          <div className="mt-auto flex items-center gap-2 rounded-xl border border-border-button-default px-3 py-2">
            <span className="flex-1 truncate text-body-regular text-text-primary">Hi, what do you need today?</span>
            <span className="text-body-regular text-text-tertiary">Opus 5.5</span>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const WEEK_BARS = [42, 68, 55, 80, 64, 92, 58];

/** "Dynamically create motion for your components" — steps chart + motion groups with sliders. */
function MotionMockup() {
  const [durations, setDurations] = useState<Record<string, number>>({
    "Tab sliding": 250,
    "Bars rising": 532,
    "Label swap": 332,
  });
  const [scales, setScales] = useState<Record<string, number>>({ "Bars rising": 0.34 });

  return (
    <MockupFrame label="Dynamically create motion — steps chart and motion controls preview">
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
        <div className="flex flex-col gap-3 rounded-2xl border border-border-button-default bg-background-full p-4">
          <p className="text-body-regular text-text-tertiary">Reading the steps chart</p>
          <p className="text-body-medium font-medium text-text-primary">Timing the pill and the bars</p>
          <div className="flex items-baseline gap-2">
            <span className="text-headline-medium font-medium text-text-primary">Steps</span>
            <span className="text-headline-medium text-text-primary">32,459</span>
            <span className="text-body-regular text-text-tertiary">total steps</span>
          </div>
          <p className="text-body-regular text-text-secondary">3,285 total steps</p>
          <p className="text-body-regular text-text-tertiary">29 Jun - 5 Jul</p>
          <div className="mt-1 flex h-24 items-end gap-2" aria-hidden>
            {WEEK_BARS.map((h, i) => (
              <span key={WEEK[i]} className="flex flex-1 flex-col items-center gap-1">
                <span className="w-full rounded-t-md bg-chart-1" style={{ height: `${h * 0.9}px` }} />
                <span className="text-[11px] text-text-tertiary">{WEEK[i]}</span>
              </span>
            ))}
          </div>
          <div className="flex gap-1">
            {["Style", "Agent", "Motion"].map((tab, i) => (
              <span
                key={tab}
                className={
                  i === 2
                    ? "rounded-md bg-background-secondary-default px-2 py-1 text-body-medium font-medium text-text-primary"
                    : "rounded-md px-2 py-1 text-body-medium text-text-secondary"
                }
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="rounded-xl border border-border-button-default p-3">
            <p className="text-body-medium font-medium text-text-primary">Create motion with AI</p>
            <p className="mt-1 text-body-regular text-text-secondary">
              Our agent will animate the right interactions and micro-animations for the selected element.
            </p>
            <Button variant="primary" size="small" className="mt-2">
              Create motion
            </Button>
          </div>
        </div>
        <div className="relative flex flex-col gap-4 rounded-2xl border border-border-button-default bg-background-full p-4">
          {MOTION_GROUPS.map((group) => (
            <section key={group.name} aria-label={`${group.name} motion settings`}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-body-medium font-medium text-text-primary">{group.name}</p>
                <p className="text-body-regular text-text-tertiary">{group.target}</p>
              </div>
              <div className="mt-2 flex flex-col gap-1">
                <div className="flex items-center justify-between text-body-regular text-text-secondary">
                  <span>Duration</span>
                  <span>
                    <span className="text-text-primary">{durations[group.name]}</span> ms
                  </span>
                </div>
                <Slider
                  aria-label={`${group.name} duration`}
                  minValue={0}
                  maxValue={1000}
                  step={1}
                  defaultValue={group.durationMs}
                  onChange={(value) => setDurations((prev) => ({ ...prev, [group.name]: value as number }))}
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-body-regular text-text-secondary">
                <span>Easing</span>
                <span className="text-text-primary">{group.easing}</span>
              </div>
              {group.scale !== undefined ? (
                <div className="mt-2 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-body-regular text-text-secondary">
                    <span>Scale</span>
                    <span className="text-text-primary">{scales[group.name]?.toFixed(2) ?? group.scale.toFixed(2)}</span>
                  </div>
                  <Slider
                    aria-label={`${group.name} scale`}
                    minValue={0}
                    maxValue={1}
                    step={0.01}
                    defaultValue={group.scale}
                    onChange={(value) => setScales((prev) => ({ ...prev, [group.name]: value as number }))}
                  />
                </div>
              ) : null}
            </section>
          ))}
          <Button variant="secondary" size="small" className="self-start">
            See more
          </Button>
          <YouCursor className="right-6 bottom-4" />
        </div>
      </div>
    </MockupFrame>
  );
}

/** "Connect your GitHub, pull your components" — the GitHub sign-in mockup. */
function GitHubMockup() {
  return (
    <MockupFrame label="Connect your GitHub — sign-in preview">
      <div className="flex flex-col items-center gap-4 p-6 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-border-button-default bg-background-full">
          <RiGithubFill className="size-6 text-text-primary" aria-hidden />
        </span>
        <Button variant="primary" size="medium">
          Get started
        </Button>
        <Checkbox defaultSelected>Remember me</Checkbox>
        <SegmentedControl defaultSelectedKeys={["light"]} aria-label="Color scheme">
          <SegmentedControlItem id="light">Light</SegmentedControlItem>
          <SegmentedControlItem id="dark">Dark</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </MockupFrame>
  );
}

/** "Use your favorite skills" — category chips, the skill list, details, and add-your-own. */
function SkillsMockup() {
  const [category, setCategory] = useState<string>("Most popular");
  const [selected, setSelected] = useState(0);
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const skill of SKILLS) initial[skill.name] = true;
    return initial;
  });
  const [customName, setCustomName] = useState("");
  const [customInstructions, setCustomInstructions] = useState("");
  const [saved, setSaved] = useState(false);

  const skill = SKILLS[selected];
  const prev = () => setSelected((i) => (i - 1 + SKILLS.length) % SKILLS.length);
  const next = () => setSelected((i) => (i + 1) % SKILLS.length);

  return (
    <MockupFrame label="Use your favorite skills — skill list preview">
      <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1fr_320px]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((chip) => (
              <button
                key={chip}
                type="button"
                aria-pressed={category === chip}
                onClick={() => setCategory(chip)}
                className={
                  category === chip
                    ? "rounded-full bg-button-primary px-3 py-1 text-body-medium text-text-white outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                    : "rounded-full border border-border-button-default px-3 py-1 text-body-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                }
              >
                {chip}
              </button>
            ))}
          </div>
          <ul className="flex flex-col divide-y divide-separator-border rounded-2xl border border-border-button-default bg-background-full">
            {SKILLS.map((item, i) => (
              <li
                key={item.name}
                className={`flex items-start gap-3 px-4 py-3 ${selected === i ? "bg-background-secondary-default" : ""}`}
              >
                <button
                  type="button"
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                  className="flex min-w-0 flex-1 items-start gap-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                >
                  <Image src={item.avatar} alt="" width={30} height={30} className="size-[30px] shrink-0 rounded-full" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-body-medium font-medium text-text-primary">
                      {item.name}
                      <span className="truncate font-normal text-text-tertiary">{item.author}</span>
                    </span>
                    <span className="mt-0.5 block text-body-regular text-text-secondary">{item.description}</span>
                  </span>
                </button>
                <Switch
                  size="sm"
                  isSelected={enabled[item.name]}
                  onChange={(value) => setEnabled((prev) => ({ ...prev, [item.name]: value }))}
                  aria-label={`Enable ${item.name}`}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-border-button-default bg-background-full p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-body-medium font-medium text-text-primary">Skill details</p>
              <span className="flex gap-1">
                <Button variant="secondary" size="small" onClick={prev}>
                  Previous
                </Button>
                <Button variant="secondary" size="small" onClick={next}>
                  Next
                </Button>
              </span>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <Image src={skill.avatar} alt="" width={30} height={30} className="size-[30px] shrink-0 rounded-full" />
              <div className="min-w-0">
                <p className="text-body-medium font-medium text-text-primary">{skill.name}</p>
                <p className="text-body-regular text-text-tertiary">{skill.author}</p>
                <p className="mt-1 text-body-regular text-text-secondary">{skill.description}</p>
              </div>
            </div>
          </div>
          <form
            className="flex flex-col gap-3 rounded-2xl border border-border-button-default bg-background-full p-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (!customName.trim()) return;
              setSaved(true);
            }}
          >
            <p className="text-body-medium font-medium text-text-primary">Add custom skill</p>
            <Input
              label="Skill name"
              value={customName}
              onChange={setCustomName}
              placeholder="my-skill"
              aria-label="Skill name"
            />
            <Input
              label="Skill instructions"
              value={customInstructions}
              onChange={setCustomInstructions}
              placeholder="What should the agent do with this skill?"
              aria-label="Skill instructions"
            />
            <Button type="submit" variant="primary" size="small" className="self-start">
              Save skill
            </Button>
            {saved ? (
              <p role="status" className="text-body-regular text-text-secondary">
                Saved “{customName}”.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </MockupFrame>
  );
}

/** "Shaders are here" — live glass driven by the original's slider defaults. */
function ShadersMockup() {
  const [refract, setRefract] = useState(0.99);
  const [depth, setDepth] = useState(64);
  const [chroma, setChroma] = useState(0.5);
  const [frost, setFrost] = useState(0);

  return (
    <MockupFrame label="Shaders are here — glass effect preview">
      <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-border-button-default bg-background-full">
          <div className="absolute inset-0 bg-linear-to-br from-chart-1 via-chart-3 to-chart-5 opacity-60" aria-hidden />
          <span className="absolute inset-x-8 inset-y-10 block" aria-hidden>
            <LiquidGlassSurface
              radius={24}
              refraction={refract}
              depth={depth / 32}
              dispersion={1 + chroma}
              frost={frost / 2}
              className="h-full w-full rounded-3xl"
            />
          </span>
          <span className="relative text-headline-medium text-text-primary">Glass</span>
          <YouCursor className="right-8 bottom-6" />
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-border-button-default bg-background-full p-4">
          <p className="text-body-medium font-medium text-text-primary">Glass</p>
          {(
            [
              { label: "Refract", value: refract, display: refract.toFixed(2), min: 0, max: 2, step: 0.01, set: setRefract },
              { label: "Depth", value: depth, display: `${depth} px`, min: 0, max: 128, step: 1, set: setDepth },
              { label: "Chroma", value: chroma, display: chroma.toFixed(1), min: 0, max: 1, step: 0.05, set: setChroma },
              { label: "Frost", value: frost, display: `${frost} px`, min: 0, max: 32, step: 1, set: setFrost },
            ] as const
          ).map((row) => (
            <div key={row.label} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-body-regular text-text-secondary">
                <span>{row.label}</span>
                <span className="text-text-primary">{row.display}</span>
              </div>
              <Slider
                aria-label={row.label}
                minValue={row.min}
                maxValue={row.max}
                step={row.step}
                defaultValue={row.value}
                onChange={(value) => row.set(value as number)}
              />
            </div>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
}

/**
 * "Boost your creativity with agents, while you still have all the
 * control" — the five feature blocks from boardui.com/canvas (captured
 * 2026-12-10). Each card shows its mockup first, then its title and
 * blurb, exactly as the original lays them out.
 */
export function CanvasFeatures() {
  return (
    <section
      id="features"
      aria-labelledby="canvas-features-title"
      className={`${SECTION} mt-24 scroll-mt-20 sm:mt-36`}
    >
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 id="canvas-features-title" className={H2}>
          Boost your creativity with agents, while you still have all the control
        </h2>
      </div>
      <FeatureCard
        id="taste"
        title="Design with an agent that has taste"
        blurb="Give it a go. Just type what you're looking for and our agents will design it for you."
      >
        <TasteMockup />
      </FeatureCard>
      <FeatureCard
        id="motion"
        title="Dynamically create motion for your components"
        blurb="Just select a part of the UI and let the agent create the motion for you. Later, fine-tune the animation with sliders until it feels right."
      >
        <MotionMockup />
      </FeatureCard>
      <FeatureCard
        id="github"
        title="Connect your GitHub, pull your components"
        blurb="Pull your existing components and pages into Canvas, edit them and push them back to GitHub."
      >
        <GitHubMockup />
      </FeatureCard>
      <FeatureCard
        id="skills"
        title="Use your favorite skills"
        blurb="Turn on the skills you trust, or add your own. Your agents follow them in every design."
      >
        <SkillsMockup />
      </FeatureCard>
      <FeatureCard
        id="shaders"
        title="Shaders are here"
        blurb="Create all kinds of glass effects, edit existing shaders or ask your agent to make a new one."
      >
        <ShadersMockup />
      </FeatureCard>
    </section>
  );
}
