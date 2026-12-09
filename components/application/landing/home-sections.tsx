"use client";

import { Suspense, useEffect, useState } from "react";
import {
  RiArrowDownCircleLine,
  RiArrowRightLine,
  RiArrowDownSLine,
  RiBox3Line,
  RiCheckLine,
  RiComputerLine,
  RiDeviceLine,
  RiSmartphoneLine,
} from "@remixicon/react";
import Link from "next/link";

import { Button, ButtonLink } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import {
  CHARTS,
  DISCORD_URL,
  FEATURE_ICONS,
  MCP_CURSOR_LINK,
  MCP_VSCODE_LINK,
  SHOWCASE,
  TEMPLATE_CARDS,
  TIERS,
} from "./home-data";
import { homeString, localizeHomeData, type HomeData } from "./home-locale";
import type { SiteLocale } from "@/components/application/docs/site-language-config";
import { ProLogoMark } from "./pro-logo-mark";
import { TestimonialsSection } from "./testimonials";
import { cx } from "@/utils/cx";
import { ComposerAttachments } from "@/components/application/pro/composer-attachments";
import { WebSearch } from "@/components/application/pro/web-search";
import { AgentLimitsCard } from "@/components/application/pro/agent-limits-card";
import { AgentProgress } from "@/components/application/pro/agent-progress";
import { AgentThinking } from "@/components/application/agent-thinking/agent-thinking";
import { ComposerLoader } from "@/components/application/composer-loader/composer-loader";
import { ActivityRingsCard } from "@/components/application/charts/activity-rings-card";
import { EarningsChartCard } from "@/components/application/charts/earnings-chart-card";
import { FunnelChartCard } from "@/components/application/charts/funnel-chart-card";
import { RadarChartCard } from "@/components/application/charts/radar-chart-card";
import { SankeyChartCard } from "@/components/application/charts/sankey-chart-card";
import { StageBarsCard } from "@/components/application/charts/stage-bars-card";
import { RadialChartCard } from "@/components/application/charts/radial-chart-card";
import { AreaChartCard } from "@/components/application/charts/area-chart-card";
import { ComboChartCard } from "@/components/application/charts/combo-chart-card";
import { ContributionsCard } from "@/components/application/charts/contributions-card";
import { Calendar } from "@/components/application/pro/calendar";
import { AuthCard } from "@/components/application/auth/auth-card";
import {
  AgentThinkingPreview,
  DataTablePreview,
  FileUploadPreview,
  MeetingSchedulePreview,
  SidebarPreview,
} from "@/components/application/docs/free-landing-previews";
import { AiImageGenerationTemplate } from "@/app/templates/ai-image-generation/page";
import MultiAgentChatTemplatePage from "@/app/templates/multi-agent-chat/page";
import AiChatTemplatePage from "@/app/templates/ai-chat/page";
import ProjectBoardTemplatePage from "@/app/templates/project-board/page";
import MarketingTemplatePage from "@/app/templates/marketing/page";
import AiProfileTemplatePage from "@/app/templates/ai-profile/page";
import MedicalProfileTemplatePage from "@/app/templates/medical-profile/page";
import DashboardTemplatePage from "@/app/templates/dashboard/page";
import CalendarTemplatePage from "@/app/templates/calendar/page";

/**
 * Homepage sections below the hero, verbatim from boardui.com (2026-12-09).
 * Every section is centred (flex-col items-center) on a 1276px column, with
 * its own top margin (mt-24 / mt-36 / mt-40 …) — there is no shared gap.
 * All h2s are 32/38 mobile, 48/53 at sm+, font-medium, tracking -0.02em,
 * except the newsletter h2 which is text-title-2-medium (20/26).
 */

const H2 = "text-[32px] leading-[38px] font-medium tracking-[-0.02em] text-balance text-text-primary sm:text-[48px] sm:leading-[53px]";
const SECTION = "mx-auto flex w-full max-w-[1276px] flex-col items-center px-3 sm:px-6 xl:px-0";

function SectionHeading({ title, blurb }: { title: string; blurb?: string }) {
  return (
    <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
      <h2 className={H2}>{title}</h2>
      {blurb ? <p className="max-w-[570px] text-headline-medium text-text-secondary">{blurb}</p> : null}
    </div>
  );
}

/** The npm install chip: mono terminal line, rotating component name, blinking caret. */
function NpmChip({ locale }: { locale: SiteLocale }) {
  const names = SHOWCASE.map((item) => item.href.split("/").pop() ?? item.name);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % names.length), 2500);
    return () => clearInterval(t);
  }, [names.length]);
  const name = names[idx];
  return (
    <p className="font-mono text-[12px] leading-[18px] text-text-secondary sm:text-[18px] sm:leading-[26px]">
      <span className="text-pink-400">npm</span>{" "}
      <span className="text-blue-400">boardui</span>
      <span className="text-text-secondary">@latest add </span>
      <span className="text-purple-500">{name}</span>
      <span aria-hidden className="animate-terminal-caret ms-1 inline-block h-[1em] w-[2px] translate-y-[2px] bg-text-primary" />
      <span className="sr-only" aria-live="polite">
        {`npm boardui@latest add ${name}`}
      </span>
    </p>
  );
}

/** Live preview for one showcase card, by component href. */
function ShowcasePreview({ href }: { href: string }) {
  const slug = href.split("/").pop() ?? "";
  switch (slug) {
    case "composer-attachments":
      return <ComposerAttachments />;
    case "web-search":
      return <WebSearch />;
    case "agent-limits-card":
      return <AgentLimitsCard />;
    case "data-table":
      return <DataTablePreview />;
    case "activity-rings-card":
      return <ActivityRingsCard />;
    case "sidebar":
      return <SidebarPreview />;
    case "ai-profile":
      return <ContributionsCard />;
    case "agent-progress":
      return <AgentProgress />;
    case "composer-loader":
      return (
        <div className="flex h-full items-center justify-center p-4">
          <ComposerLoader>
            <div className="flex w-full items-center gap-2 rounded-2xl border border-border-button-default bg-background-primary-default px-3 py-2.5">
              <span className="flex-1 text-body-regular text-text-tertiary">Ask BoardUI anything…</span>
            </div>
          </ComposerLoader>
        </div>
      );
    case "agent-thinking":
      return <AgentThinkingPreview />;
    case "ai-image-generation":
      return (
        <div className="pointer-events-none h-[420px] origin-top scale-[0.55] sm:scale-75 xl:scale-[0.55]">
          <AiImageGenerationTemplate />
        </div>
      );
    case "calendar":
      return (
        <div className="pointer-events-none origin-top scale-[0.8] xl:scale-[0.62]">
          <Calendar />
        </div>
      );
    case "auth-card":
      return (
        <div className="flex h-full items-center justify-center p-4">
          <AuthCard mode="signin" />
        </div>
      );
    case "date-picker":
      return <MeetingSchedulePreview />;
    case "earnings-chart-card":
      return <EarningsChartCard />;
    case "file-upload":
      return <FileUploadPreview />;
    default:
      return null;
  }
}

function ShowcaseSection({ locale, showcase }: { locale: SiteLocale; showcase: HomeData["showcase"] }) {
  return (
    <section className={cx(SECTION, "mt-24")} aria-label={homeString("Components", locale)}>
      <div className="flex max-w-[521px] flex-col items-center gap-[18px] text-center sm:max-w-[600px]">
        <NpmChip locale={locale} />
        <h2 className={H2}>{homeString("Install tons of interactive dashboard components", locale)}</h2>
        <p className="max-w-[480px] text-headline-medium text-text-secondary">
          {homeString(
            "Agentic components, buttons, checkboxes, calendar or a meeting scheduler, all you need is here.",
            locale,
          )}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <ButtonLink href="/installation" variant="primary" size="medium" leadingIcon={RiArrowDownCircleLine} className="h-10 px-2.5">
            {homeString("Install for free", locale)}
          </ButtonLink>
          <ButtonLink href="/components" variant="secondary" size="medium" className="h-10 px-2.5">
            {homeString("Browse all components", locale)}
          </ButtonLink>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-[repeat(4,304px)]">
        {showcase.map((item) => (
          <article
            key={item.name}
            className="landing-showcase-card group/card relative isolate h-[332px] cursor-pointer overflow-hidden rounded-[28px] border border-transparent bg-background-primary-default [container-type:inline-size] dark:bg-transparent xl:h-[299px]"
          >
            <div className="relative h-[230px] overflow-hidden xl:h-[197px]">
              <div className="pointer-events-none absolute inset-0">
                <ShowcasePreview href={item.href} />
              </div>
            </div>
            <div className="flex flex-col gap-1 px-5 pt-3 pb-5">
              <h3 className="text-headline-medium text-text-primary">{item.name}</h3>
              <p className="line-clamp-2 text-headline-regular text-text-secondary">{item.blurb}</p>
            </div>
            <Link
              href={item.href}
              aria-label={homeString("View {0}", locale).replace("{0}", item.name)}
              className="absolute inset-0 z-50 rounded-[25px] outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

/** Four agent avatars floating in above the multi-agent heading. */
function MultiAgentAvatars() {
  const agents = [
    { initials: "PP", color: "#91B6EB", style: { left: 0, top: 24 }, delay: "0.1s" },
    { initials: "SG", color: "#A6E0B5", style: { left: 40, top: 0 }, delay: "0.25s" },
    { initials: "DA", color: "#9CC8E8", style: { left: 84, top: 28 }, delay: "0.4s" },
    { initials: "PP", color: "#EBC7AD", style: { left: 120, top: 8 }, delay: "0.55s" },
  ];
  return (
    <div aria-hidden className="relative mb-6 h-28 w-40">
      {agents.map((agent, i) => (
        <span
          key={i}
          className="landing-avatar-in absolute flex size-12 items-center justify-center rounded-full text-body-medium text-white shadow-md"
          style={{ ...agent.style, backgroundColor: agent.color, animationDelay: agent.delay }}
        >
          {agent.initials}
        </span>
      ))}
    </div>
  );
}

function MultiAgentSection({ locale }: { locale: SiteLocale }) {
  return (
    <section
      id="multi-agent-chat"
      className={cx(SECTION, "scroll-mt-20 pt-40 pb-24 sm:pt-48 sm:pb-32")}
      aria-label={homeString("Multi-agent chat", locale)}
    >
      <div className="flex max-w-[640px] flex-col items-center text-center">
        <MultiAgentAvatars />
        <h2 id="multi-agent-heading" className={H2}>
          {homeString("Build your multi-agent interface in seconds.", locale)}
        </h2>
        <p className="mt-4 max-w-[580px] text-headline-medium text-text-secondary">
          {homeString(
            "Start with group chats, customizable agents, and smooth interactions already built. Connect your agents and make it your own.",
            locale,
          )}
        </p>
        <div className="mt-6">
          <ButtonLink href="/templates/multi-agent-chat" variant="secondary" size="medium" className="h-9">
            {homeString("Explore the template", locale)}
            <span aria-hidden className="ms-1.5 flex size-5 items-center justify-center rounded-full bg-[#91B6EB] text-[10px] font-semibold text-white">
              PP
            </span>
          </ButtonLink>
        </div>
      </div>
      <div className="mt-10 w-full rounded-[calc(var(--preview-radius,24px)+var(--preview-inset,6px)+1px)] border border-border-button-default bg-background-secondary-default p-1.5 sm:p-2">
        <div className="relative aspect-[390/700] w-full overflow-hidden rounded-3xl bg-background-primary-default sm:aspect-[768/800] lg:aspect-[1440/840]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <MultiAgentChatTemplatePage />
          </div>
          <span aria-hidden className="absolute -top-[72px] left-4 w-24 rotate-6 sm:w-32">
            <span className="block h-24 rounded-full sm:h-32" style={{ backgroundColor: "hsl(157 37% 76%)" }} />
          </span>
          <span aria-hidden className="absolute -top-[72px] right-4 w-24 -rotate-6 sm:w-32">
            <span className="block h-24 rounded-full sm:h-32" style={{ backgroundColor: "hsl(253 65% 76%)" }} />
          </span>
        </div>
      </div>
    </section>
  );
}

function LoaderSection({ locale }: { locale: SiteLocale }) {
  return (
    <section className={cx(SECTION, "mt-36 pb-16 sm:mt-56 sm:pb-28")} aria-label={homeString("Composer loader", locale)}>
      <div className="flex max-w-[635px] flex-col items-center text-center">
        <h2 className={H2}>{homeString("A loading state worth staring at", locale)}</h2>
        <p className="mt-4 max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "Composer Loader wraps your chat input in an orbiting light while the agent works, glass controls included. Pick a color.",
            locale,
          )}
        </p>
        <div className="mt-6">
          <ButtonLink
            href="/components/composer-loader"
            variant="primary"
            size="medium"
            leadingIcon={RiBox3Line}
            className="h-10 px-2.5"
          >
            {homeString("Get the component", locale)}
          </ButtonLink>
        </div>
      </div>
      <div className="mt-10 h-[120px] w-full max-w-[640px] origin-top sm:h-[150px] sm:scale-125 lg:h-[200px] lg:scale-[1.75] xl:h-[230px] xl:scale-200">
        <ComposerLoader>
          <div className="flex w-full items-center gap-2 rounded-2xl border border-border-button-default bg-background-primary-default px-3 py-2.5">
            <span className="flex-1 text-body-regular text-text-tertiary">Ask BoardUI anything…</span>
            <span className="flex size-8 items-center justify-center rounded-full bg-accent-500 text-white">
              <RiArrowRightLine className="size-4" aria-hidden />
            </span>
          </div>
        </ComposerLoader>
      </div>
    </section>
  );
}

type Device = "desktop" | "tablet" | "mobile";

const DEVICE_CANVAS: Record<Device, number> = { desktop: 1440, tablet: 768, mobile: 390 };
const DEVICE_CONTAINER: Record<Device, string> = {
  desktop: "w-full",
  tablet: "mx-auto w-full max-w-[768px]",
  mobile: "mx-auto w-full max-w-[390px]",
};
const DEVICE_HEIGHT: Record<Device, string> = {
  desktop: "h-[640px]",
  tablet: "h-[700px]",
  mobile: "h-[800px]",
};

const TEMPLATE_PAGES: Record<string, React.ComponentType> = {
  "Agentic chat": AiChatTemplatePage,
  "Image generation": AiImageGenerationTemplate,
  "Project board": ProjectBoardTemplatePage,
  Marketing: MarketingTemplatePage,
  "Contributor profile": AiProfileTemplatePage,
  Healthcare: MedicalProfileTemplatePage,
  "Analytics dashboard": DashboardTemplatePage,
  Calendar: CalendarTemplatePage,
};

function TemplatesSection({
  locale,
  templateCards,
}: {
  locale: SiteLocale;
  templateCards: HomeData["templateCards"];
}) {
  const [device, setDevice] = useState<Device>("desktop");
  const [active, setActive] = useState(0);
  const selected = templateCards[active];
  const TemplatePage = TEMPLATE_PAGES[selected.name] ?? AiChatTemplatePage;
  const canvasW = DEVICE_CANVAS[device];

  return (
    <section className={cx(SECTION, "mt-40")} aria-label={homeString("Templates", locale)}>
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="inline-flex h-9 items-center gap-2 rounded-2lg border border-border-button-default bg-background-primary-default px-3 shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/boardui_pro.png" alt="" width={20} height={20} className="theme-logo-light size-5" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/boardui_pro_dark.png" alt="" width={20} height={20} className="theme-logo-dark size-5" />
          <span className="text-body-medium text-text-primary">{homeString("Included with Pro", locale)}</span>
        </span>
        <h2 className={H2}>{homeString("Ready to go templates with BoardUI across domains", locale)}</h2>
        <p className="mt-0 max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "Looking for an agentic chat, a marketing dashboard, or a healthcare interface? It's already here.",
            locale,
          )}
        </p>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <div
          role="group"
          aria-label={homeString("Preview device", locale)}
          className="flex items-center gap-1 rounded-full border border-border-button-default bg-background-primary-default p-1"
        >
          {(
            [
              { id: "desktop", label: homeString("Desktop", locale), Icon: RiComputerLine },
              { id: "tablet", label: homeString("Tablet", locale), Icon: RiDeviceLine },
              { id: "mobile", label: homeString("Mobile", locale), Icon: RiSmartphoneLine },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={device === id}
              onClick={() => setDevice(id)}
              className={cx(
                "flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-body-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                device === id
                  ? "bg-background-secondary-default text-text-primary"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <ButtonLink href="/templates" variant="secondary" size="medium" trailingIcon={RiArrowRightLine}>
          {homeString("Browse all templates", locale)}
        </ButtonLink>
      </div>
      <div className="mt-8 flex w-full flex-col gap-4 lg:flex-row">
        <ul className="grid shrink-0 grid-cols-2 gap-2 self-start sm:grid-cols-4 lg:w-64 lg:grid-cols-1">
          {templateCards.map((card, i) => (
            <li key={card.name}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cx(
                  "w-full cursor-pointer rounded-2lg px-3 py-2 text-start text-body-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                  i === active
                    ? "bg-background-secondary-default text-text-primary"
                    : "text-text-secondary hover:bg-background-secondary-hover hover:text-text-primary",
                )}
              >
                {card.name}
              </button>
            </li>
          ))}
        </ul>
        <div className={cx("min-w-0 flex-1", DEVICE_CONTAINER[device])}>
          <div
            className={cx(
              "w-full overflow-hidden rounded-3xl border border-border-button-default bg-background-secondary-default [container-type:inline-size]",
              DEVICE_HEIGHT[device],
            )}
            style={{ "--template-canvas-w": canvasW } as React.CSSProperties}
          >
            <div
              className="origin-top-left"
              style={{
                width: `${canvasW}px`,
                transform: `scale(calc(100cqw / var(--template-canvas-w)))`,
              }}
            >
              <Suspense fallback={null}>
                <TemplatePage />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href={selected.href} variant="primary" size="medium" trailingIcon={RiArrowRightLine}>
          {homeString("Live preview", locale)}
        </ButtonLink>
        <p className="rounded-full bg-background-secondary-default px-3 py-1 text-caption-1-medium text-text-secondary">
          {homeString("Included with Pro", locale)}
        </p>
      </div>
    </section>
  );
}

/** Live preview for one chart card, by component href. */
function ChartPreview({ href }: { href: string }) {
  const slug = href.split("#")[0].split("/").pop() ?? "";
  switch (slug) {
    case "funnel-chart-card":
      return <FunnelChartCard />;
    case "earnings-chart-card":
      return <EarningsChartCard />;
    case "radar-chart-card":
      return <RadarChartCard />;
    case "sankey-chart-card":
      return <SankeyChartCard />;
    case "stage-bars-card":
      return <StageBarsCard />;
    case "radial-chart-card":
      return <RadialChartCard />;
    case "area-chart-card":
      return <AreaChartCard />;
    case "combo-chart-card":
      return <ComboChartCard />;
    default:
      return null;
  }
}

function ChartsSection({ locale, charts }: { locale: SiteLocale; charts: HomeData["charts"] }) {
  return (
    <section className={cx(SECTION, "mt-40")} aria-label={homeString("Charts", locale)}>
      <SectionHeading
        title={homeString("Charts that make your data worth reading", locale)}
        blurb={homeString(
          "Radar, radial, funnel, Sankey and more - live Recharts cards with period switchers, hover focus and stat tiles, all on the same tokens.",
          locale,
        )}
      />
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href="/#pricing" variant="primary" size="medium">
          {homeString("Get every chart with Pro", locale)}
        </ButtonLink>
        <ButtonLink href="/components" variant="secondary" size="medium" trailingIcon={RiArrowRightLine}>
          {homeString("Browse all charts", locale)}
        </ButtonLink>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {charts.map((chart) => (
          <article
            key={chart.name}
            className="landing-showcase-card group/card relative isolate cursor-pointer overflow-hidden rounded-[28px] border border-transparent bg-background-primary-default [container-type:inline-size] dark:bg-transparent"
          >
            <div className="relative flex h-[329px] items-start justify-center overflow-hidden">
              <div className="pointer-events-none w-[596px] shrink-0">
                <ChartPreview href={chart.href} />
              </div>
            </div>
            <div className="flex flex-col gap-1 px-5 pt-3 pb-5">
              <h3 className="text-headline-medium text-text-primary">{chart.name}</h3>
              <p className="line-clamp-2 text-headline-regular text-text-secondary">{chart.blurb}</p>
            </div>
            <Link
              href={chart.href}
              aria-label={homeString("View {0}", locale).replace("{0}", chart.name)}
              className="absolute inset-0 z-50 rounded-[25px] outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

function PricingSection({ locale, tiers }: { locale: SiteLocale; tiers: HomeData["tiers"] }) {
  return (
    <section id="pricing" className={cx(SECTION, "mt-40 scroll-mt-14")} aria-label={homeString("Pricing", locale)}>
      <SectionHeading
        title={homeString("Buy once. Build forever.", locale)}
        blurb={homeString(
          "Keep the code forever and use it in unlimited projects. Choose Pro updates for one year or forever. No subscription or auto-renewal.",
          locale,
        )}
      />
      <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier, tierIndex) => {
          const TitleIcon = TIERS[tierIndex].titleIcon;
          return (
            <article
              key={tier.name}
              className={cx(
                "flex flex-col gap-4 rounded-3xl border p-5 text-start",
                tier.featured
                  ? "border-accent-500 bg-background-secondary-default"
                  : "border-border-button-default bg-background-primary-default",
              )}
            >
              <div className="flex flex-col gap-1.5">
                <TitleIcon className="mb-1.5 size-6 text-foreground-icon-primary" aria-hidden />
                <h3 className="text-title-3-semibold text-text-primary">{tier.name}</h3>
                {tier.badge ? (
                  <p className="w-fit rounded-full bg-accent-500 px-2.5 py-0.5 text-caption-1-semibold text-white">
                    {tier.badge}
                  </p>
                ) : null}
                <p className="text-body-regular text-text-secondary">{tier.blurb}</p>
              </div>
              {/* Price row, as on the original: struck-through launch price,
                  current price, and the two qualifier lines beside it. */}
              <div className="flex items-center gap-3">
                <span
                  dir="ltr"
                  className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-text-primary"
                >
                  {tier.priceWas ? (
                    <span className="text-[24px] font-medium opacity-30 line-through">{tier.priceWas}</span>
                  ) : null}
                  <span className="text-[36px] font-semibold">{tier.price}</span>
                </span>
                <span className="flex min-w-0 flex-col text-[14px] leading-[20px] font-medium text-text-primary">
                  <span className="opacity-60">{tier.priceNote}</span>
                  <span className="opacity-35">{tier.priceSubnote}</span>
                </span>
              </div>
              <ul className="flex flex-1 flex-col gap-2">
                {tier.features.map((feature, featureIndex) => {
                  const englishFeature = TIERS[tierIndex].features[featureIndex];
                  const FeatureIcon = FEATURE_ICONS[englishFeature];
                  return (
                    <li key={feature} className="flex items-start gap-2 text-body-regular text-text-secondary">
                      {FeatureIcon === "pro-mark" ? (
                        <ProLogoMark scale={22 / 56} animated={false} className="mt-0.5" />
                      ) : FeatureIcon ? (
                        <FeatureIcon className="mt-0.5 size-4 shrink-0 text-foreground-icon-primary" aria-hidden />
                      ) : (
                        <RiCheckLine className="mt-0.5 size-4 shrink-0 text-foreground-icon-primary" aria-hidden />
                      )}
                      {englishFeature === "Discord access" ? (
                        <span>
                          {feature}{" "}
                          <a
                            href={DISCORD_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="text-text-tertiary underline"
                          >
                            {homeString("Join now", locale)}
                          </a>
                        </span>
                      ) : (
                        <span>{feature}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <ButtonLink
                href={tier.href}
                variant={tier.featured ? "primary" : "secondary"}
                size="medium"
                leadingIcon={TIERS[tierIndex].ctaIcon}
              >
                {tier.cta}
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function McpSection({ locale }: { locale: SiteLocale }) {
  return (
    <section className="mx-auto mt-20 flex w-full max-w-[860px] flex-col items-center px-6 text-center sm:mt-28">
      <h2 className={H2}>{homeString("Install BoardUI with your agent through MCP", locale)}</h2>
      <p className="mt-4 max-w-[570px] text-headline-medium text-text-secondary">
        {homeString(
          "BoardUI speaks MCP. Connect your agent once and it browses all 105 components with real usage examples, sets up your project, and writes the source files in. Pro unlocks in the same chat with your license key.",
          locale,
        )}
      </p>
      <blockquote className="mt-6 rounded-2xl bg-background-primary-default px-4 py-3 text-body-medium text-text-primary">
        &ldquo;
        {homeString(
          "Set up BoardUI and build a revenue dashboard with stat cards and an area chart.",
          locale,
        )}
        &rdquo;
      </blockquote>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href={MCP_CURSOR_LINK} variant="primary" size="medium">
          {homeString("Add to Cursor", locale)}
        </ButtonLink>
        <ButtonLink href={MCP_VSCODE_LINK} variant="secondary" size="medium">
          {homeString("Add to VS Code", locale)}
        </ButtonLink>
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label={homeString("Also supported", locale)}>
        {["Claude Code", "Codex"].map((name) => (
          <li
            key={name}
            className="rounded-full bg-background-primary-default px-3 py-1 text-caption-1-medium text-text-secondary"
          >
            {name}
          </li>
        ))}
      </ul>
      <Link href="/mcp" className="mt-4 text-body-medium text-text-secondary underline hover:text-text-primary">
        {homeString("Full setup guide and example prompts", locale)}
      </Link>
    </section>
  );
}

function GithubSection({ locale }: { locale: SiteLocale }) {
  return (
    <section className={cx(SECTION, "mt-40")}>
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 className={H2}>{homeString("The free tier lives on GitHub", locale)}</h2>
        <p className="max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "Every free component, the chat starter included, is one public repo under the MIT license. Clone it, deploy it with your own model key, and star it if it saves you an afternoon.",
            locale,
          )}
        </p>
      </div>
    </section>
  );
}

function FaqSection({ locale, faqItems }: { locale: SiteLocale; faqItems: HomeData["faqItems"] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className={cx(SECTION, "mt-40")}>
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 className={H2}>{homeString("Frequently asked questions", locale)}</h2>
        <p className="max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "Everything about licensing, installing and building with BoardUI. Anything else, ask us on Discord.",
            locale,
          )}
        </p>
      </div>
      <div className="mt-8 flex w-full flex-col divide-y divide-separator-border rounded-3xl border border-border-button-default bg-background-primary-default px-5">
        {faqItems.map((item, i) => {
          const expanded = open === i;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`home-faq-panel-${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                <span className="text-[17px] leading-[24px] font-medium text-text-primary">{item.question}</span>
                <RiArrowDownSLine
                  className={cx(
                    "size-5 shrink-0 text-foreground-icon-secondary transition-transform duration-200",
                    expanded ? "rotate-180" : "",
                  )}
                  aria-hidden
                />
              </button>
              {expanded ? (
                <div id={`home-faq-panel-${i}`} className="pb-5">
                  <p className="text-body-regular text-text-secondary">{item.answer}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-body-medium text-text-primary">
        {homeString("Still have a question? We answer in the open, usually the same day.", locale)}
      </p>
      <a
        href={DISCORD_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-2 w-fit text-body-regular text-text-secondary underline hover:text-text-primary"
      >
        {homeString("Ask on Discord", locale)}
      </a>
    </section>
  );
}

function SubscribeForm({ locale }: { locale: SiteLocale }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  // This replica has no newsletter backend (the original's 49 JS chunks
  // contain no subscribe endpoint either — only /api/geo), so the form
  // never claims a signup happened: the post-submit note says so plainly.
  return done ? (
    <p className="text-body-medium text-text-primary">
      {homeString("Demo form — no newsletter backend here, so nothing was subscribed.", locale)}
    </p>
  ) : (
    <form
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        if (email.trim()) setDone(true);
      }}
    >
      <Input
        type="email"
        isRequired
        value={email}
        onChange={(value) => setEmail(value)}
        placeholder="you@example.com"
        aria-label={homeString("Email address", locale)}
        className="min-w-0 flex-1"
      />
      <button
        type="submit"
        className="h-11 shrink-0 cursor-pointer rounded-full bg-accent-500 px-5 text-body-medium text-white transition-colors hover:bg-accent-600"
      >
        {homeString("Subscribe", locale)}
      </button>
    </form>
  );
}

function NewsletterSection({ locale }: { locale: SiteLocale }) {
  return (
    <section className={cx(SECTION, "pt-16 pb-4 sm:pt-20")}>
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 className="text-title-2-medium text-text-primary">
          {homeString("Get new components in your inbox", locale)}
        </h2>
        <p className="max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "An occasional email about new components, templates and offers. Unsubscribe anytime.",
            locale,
          )}
        </p>
        <SubscribeForm locale={locale} />
        <Link href="/blog" className="text-body-medium text-text-secondary underline hover:text-text-primary">
          {homeString("See all five", locale)}
        </Link>
      </div>
    </section>
  );
}

function FinalCtaSection({ locale }: { locale: SiteLocale }) {
  return (
    <section className={cx(SECTION, "mt-16 mb-16 sm:mt-24 sm:mb-20")}>
      <div className="flex max-w-[640px] flex-col items-center gap-4 text-center">
        <h2 className={H2}>{homeString("Start building agentic interfaces with BoardUI", locale)}</h2>
        <p className="max-w-[570px] text-headline-medium text-text-secondary">
          {homeString(
            "Five agent blocks, a full AI chat template, and the dashboard furniture around them. Install what you need with one command and own the code.",
            locale,
          )}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/components" variant="primary" size="medium" trailingIcon={RiArrowRightLine}>
            {homeString("Browse components", locale)}
          </ButtonLink>
          <ButtonLink href="/templates/ai-chat" variant="secondary" size="medium">
            {homeString("See the AI Chat template", locale)}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function HomeSections({
  locale = "en",
  data = localizeHomeData("en"),
}: {
  locale?: SiteLocale;
  data?: HomeData;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1276px] flex-col px-3 sm:px-6 xl:px-0">
      <ShowcaseSection locale={locale} showcase={data.showcase} />
      <MultiAgentSection locale={locale} />
      <LoaderSection locale={locale} />
      <TemplatesSection locale={locale} templateCards={data.templateCards} />
      <ChartsSection locale={locale} charts={data.charts} />
      <PricingSection locale={locale} tiers={data.tiers} />
      <TestimonialsSection />
      <McpSection locale={locale} />
      <GithubSection locale={locale} />
      <FaqSection locale={locale} faqItems={data.faqItems} />
      <NewsletterSection locale={locale} />
      <FinalCtaSection locale={locale} />
    </div>
  );
}
