"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { RiArrowDownCircleLine, RiArrowDownSLine } from "@remixicon/react";
import Link from "next/link";

import { ButtonLink } from "@/components/base/buttons/button";
import { HeroRays } from "@/components/application/landing/hero-rays/hero-rays";
import { HERO_RAYS_DEFAULTS } from "@/components/application/landing/hero-rays/hero-rays-config";
import { useThemeMode } from "@/components/application/theme/theme-toggle";
import { HeroRotatingHeadline } from "./hero-rotating-headline";
import { Glass } from "@/components/application/marketing/marketing-nav";
import { TECH_BADGES, type TechBadge } from "./home-data";
import { homeString } from "./home-locale";
import { chromeString } from "@/components/application/docs/locale-chrome";
import type { SiteLocale } from "@/components/application/docs/site-language-config";
import { cx } from "@/utils/cx";
import { HomeMarquee } from "./home-marquee";
import { HomeCollage } from "./home-collage";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** React atom mark, as on boardui.com's homepage tech row. */
function ReactMark() {
  return (
    <svg
      viewBox="-11.5 -10.23174 23 20.46348"
      width={18}
      height={18}
      aria-hidden
      className="size-[18px] shrink-0"
    >
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

/** Tailwind wave mark, as on boardui.com's homepage tech row. */
function TailwindMark() {
  return (
    <svg viewBox="0 0 54 33" width={18} height={12} aria-hidden className="h-3 w-[18px] shrink-0">
      <path
        fill="#38bdf8"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
      />
    </svg>
  );
}

/** React Aria "Aa" mini-badge, as on boardui.com's homepage tech row. */
function ReactAriaMark() {
  return (
    <span
      aria-hidden
      className="flex size-[18px] shrink-0 items-center justify-center rounded bg-background-tertiary-default text-[8px] font-semibold text-text-primary"
    >
      Aa
    </span>
  );
}

/** TanStack logo, as on boardui.com's homepage tech row (their /brand/tanstack.png, copied to public/brand). */
function TanStackMark() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/tanstack.png"
      alt=""
      width={26}
      height={26}
      className="tanstack-logo size-[18px] shrink-0 transition-[filter] duration-200 ease-out"
    />
  );
}

const TECH_MARKS: Record<TechBadge["mark"], () => React.JSX.Element> = {
  react: ReactMark,
  tailwind: TailwindMark,
  "react-aria": ReactAriaMark,
  tanstack: TanStackMark,
};

function TechRowItem({ badge }: { badge: TechBadge }) {
  const Mark = TECH_MARKS[badge.mark];
  return (
    <span className="flex items-center gap-2">
      <Mark />
      <span className="flex items-baseline gap-1">
        <span className="text-body-medium text-text-secondary">{badge.name}</span>
        <span className="translate-y-px text-caption-1-medium text-text-tertiary">{badge.version}</span>
      </span>
    </span>
  );
}

/**
 * Home hero, as on boardui.com (2026-12-09): ray field behind a centred
 * headline, a glass "BoardUI Pro is out" badge to #pricing, "Get Pro" /
 * "Start for free" CTAs, the tech row (brand marks + versions, dots
 * between), then the two showcase rows — the widgets marquee and the
 * 1828×944 collage — in place of the old template-preview iframe card.
 * The title carousel is the original's own rotating headline; it is not
 * a difference and is left alone.
 */
export function HomeHero({ locale = "en" }: { locale?: SiteLocale }) {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showMoreTech, setShowMoreTech] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const theme = useThemeMode();
  const rays = useMemo(
    () =>
      theme === "dark"
        ? {
            ...HERO_RAYS_DEFAULTS,
            background: HERO_RAYS_DEFAULTS.backgroundDark,
            grain: HERO_RAYS_DEFAULTS.grainDark,
          }
        : HERO_RAYS_DEFAULTS,
    [theme],
  );

  const [reactBadge, tailwindBadge, reactAriaBadge, tanStackBadge] = TECH_BADGES;

  return (
    <section aria-label={homeString("BoardUI introduction", locale)} className="relative overflow-clip">
      <div
        aria-hidden
        style={{ "--hero-shader-height": "1060px" } as CSSProperties}
        className="HVC83G_field pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px] overflow-hidden select-none sm:h-[620px] lg:h-[var(--hero-shader-height)]"
      >
        <HeroRays config={rays} paused={reduceMotion} priority className="absolute inset-0 size-full" />
        <div aria-hidden className="HVC83G_poster" />
      </div>

      <div className="relative z-10 flex flex-col">
      <div className="relative mx-auto flex max-w-[820px] flex-col items-start px-6 pt-12 text-start sm:items-center sm:pt-16 sm:text-center">
        <Glass rounded="rounded-full">
          <Link
            href="#pricing"
            className="relative z-10 flex items-center gap-2 rounded-full px-3 py-[5px] text-body-2-medium text-black/70 outline-none transition-colors hover:text-black focus-visible:ring-2 focus-visible:ring-border-focus-ring dark:text-white/80 dark:hover:text-white"
          >
            {homeString("BoardUI Pro is out", locale)}
          </Link>
        </Glass>
        <h1 className="mt-5 text-[36px] leading-[43px] font-medium tracking-[-0.02em] text-text-primary sm:text-[72px] sm:leading-[84px]">
          <span className="block">{homeString("React Design System", locale)}</span>
          {locale === "en" ? (
            <span className="flex w-full justify-start sm:justify-center">
              <span className="flex max-w-full items-baseline justify-start sm:inline-flex sm:justify-center">
                <span className="shrink-0">for&nbsp;</span>
                <span className="flex min-w-0 flex-1 flex-wrap gap-x-[0.25em] sm:inline-flex sm:flex-none sm:flex-nowrap">
                  <span className="contents sm:hidden">
                    <HeroRotatingHeadline locale={locale} mobile active={!reduceMotion} />
                  </span>
                  <span className="contents hidden sm:contents">
                    <HeroRotatingHeadline locale={locale} active={!reduceMotion} />
                  </span>
                </span>
              </span>
            </span>
          ) : (
            <HeroRotatingHeadline locale={locale} active={!reduceMotion} />
          )}
        </h1>
        <p className="mt-4 max-w-[612px] text-[15px] leading-[21px] font-medium text-pretty text-text-secondary sm:mt-[25px] sm:text-headline-medium">
          {homeString(
            "BoardUI is a React design system with 105 unique components, including 19 data charts, plus 18 Pro templates and 400+ design tokens, designed in Figma.",
            locale,
          )}
        </p>
        <div className="mt-4 flex w-full flex-row items-center justify-center gap-2.5 px-1 sm:mt-[25px] sm:px-0">
          <ButtonLink href="#pricing" variant="primary" size="medium" className="flex-1 sm:flex-none">
            {chromeString("Get Pro", locale)}
          </ButtonLink>
          <ButtonLink
            href="/installation"
            variant="secondary"
            size="medium"
            leadingIcon={RiArrowDownCircleLine}
            className="flex-1 sm:flex-none"
          >
            {homeString("Start for free", locale)}
          </ButtonLink>
        </div>
      </div>

      <section className="mx-auto mt-6 w-full max-w-[1200px] px-6 sm:mt-14" aria-label={homeString("Supported versions", locale)}>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
          <TechRowItem badge={reactBadge} />
          <span aria-hidden className="size-[3px] rounded-full bg-foreground-icon-tertiary" />
          <TechRowItem badge={tailwindBadge} />
          <span aria-hidden className="hidden size-[3px] rounded-full bg-foreground-icon-tertiary sm:block" />
          <span className={cx("flex items-center gap-2", showMoreTech ? "flex" : "hidden sm:flex")}>
            <TechRowItem badge={reactAriaBadge} />
          </span>
          <span aria-hidden className="hidden size-[3px] rounded-full bg-foreground-icon-tertiary sm:block" />
          <span className={cx("flex items-center gap-2", showMoreTech ? "flex" : "hidden sm:flex")}>
            <TechRowItem badge={tanStackBadge} />
          </span>
          <button
            type="button"
            aria-expanded={showMoreTech}
            aria-label={homeString("Show 2 more", locale)}
            onClick={() => setShowMoreTech((v) => !v)}
            className="flex size-5 cursor-pointer items-center justify-center rounded-full text-foreground-icon-tertiary transition-colors duration-150 ease outline-none hover:text-foreground-icon-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring sm:hidden"
          >
            <RiArrowDownSLine
              className={cx(
                "size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                showMoreTech ? "rotate-180" : "",
              )}
              aria-hidden
            />
          </button>
        </div>
      </section>

      <div className="mt-4 sm:mt-8">
        <HomeMarquee />
      </div>
      <HomeCollage />
      </div>
    </section>
  );
}
