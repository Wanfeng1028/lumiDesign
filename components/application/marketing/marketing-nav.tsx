"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import {
  RiArrowDownLine,
  RiArrowUpLine,
  RiCloseLine,
  RiCornerDownLeftLine,
  RiGithubFill,
  RiSearchLine,
} from "@remixicon/react";

import { Kbd } from "@/components/base/kbd/kbd";
import { ProLogo } from "@/components/foundations/brand/logo";
import { ThemeToggle } from "@/components/application/theme/theme-toggle";
import { LIBRARY_NAV, MARKETING_LINKS } from "@/components/application/docs/docs-nav";
import {
  chromeString,
  localizeNavItem,
  localizedHrefFor,
  type SiteLocale,
} from "@/components/application/docs/locale-chrome";
import { SiteLanguageSwitch } from "@/components/application/docs/site-language-selector";



import { cx } from "@/utils/cx";

/**
 * Marketing header + Quick Search, as on boardui.com (homepage, verified
 * against the live site 2026-12-09 and the user's screenshot).
 *
 * Header: logo (32px) + BoardUI wordmark, nav Components / Templates / Docs /
 * Blog, Quick Search pill (xl and up), EN language switch, GitHub stars pill,
 * Get Pro, Sign in, theme control. Below lg the nav links hide, exactly as on
 * the original — at 390px the bar shows the logo, stars pill, Get Pro and
 * theme toggle, with no horizontal scroll.
 *
 * Deliberate in-site adaptations, all reported, not hidden:
 * - the original's Get Pro is a <button> opening a pricing dialog; this
 *   replica has a standalone /pricing page (kept by the user), so Get Pro
 *   links there instead.
 * - the original's Quick Search opens a search dialog; this one does too,
 *   over this site's own nav (106 library items + docs + blog + pricing).
 * - the original's Sign in goes to /sign-in; this replica's login page
 *   lives at /login, so Sign in links there.
 */

const GLASS_STYLE = {
  "--lg-ms": "220ms",
  "--lg-shadow": "0 -2px 13px rgb(0 0 0 / 0.045)",
  "--lg-shadow-hover": "0 2px 20px rgb(0 0 0 / 0.06)",
  "--lg-lift": "-2px",
  "--lg-scale": "1",
} as CSSProperties;

const GLASS_TINT_STYLE = {
  "--lg-ms": "220ms",
  "--lg-tint": "rgb(255 255 255 / 0.06)",
  "--lg-tint-hover": "rgb(255 255 255 / 0.28)",
  "--lg-sheen": "0.5",
  "--lg-sheen-hover": "0.68",
  "--lg-rim-width": "0.3px",
  "--lg-rim-angle": "134deg",
  "--lg-rim-o": "1",
  "--lg-rim-o-hover": "1",
  "--lg-rim-hi": "rgb(0 0 0 / 0.1)",
  "--lg-rim-sh": "rgb(186 186 186 / 0.38)",
  "--lg-rim-bounce": "rgb(255 255 255 / 0.48)",
  "--lg-rim-dim": "rgb(0 0 0 / 0.011000000000000001)",
} as CSSProperties;

/** Liquid-glass host span, as the original wraps its header controls. Exported for the hero badge, which uses the same wrap. */
export function Glass({ rounded, children, className }: { rounded: string; children: ReactNode; className?: string }) {
  return (
    <span className={cx("lg-host group relative", rounded, className)} style={GLASS_STYLE}>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={GLASS_TINT_STYLE}>
        <span
          aria-hidden
          className="absolute inset-0 rounded-[inherit]"
          style={{ backdropFilter: "blur(6px) saturate(160%)", WebkitBackdropFilter: "blur(6px) saturate(160%)" }}
        />
        <span aria-hidden className="lg-tint absolute inset-0 rounded-[inherit] lg-hover" />
        <span
          aria-hidden
          className="lg-sheen absolute inset-0 rounded-[inherit] lg-hover"
          style={{
            background:
              "linear-gradient(155deg, rgb(255 255 255 / 1) 0%, rgb(255 255 255 / 0) 30%, rgb(255 255 255 / 0) 68%, rgb(255 255 255 / 0.32) 100%)",
          }}
        />
        <span aria-hidden className="landing-glass-stroke lg-hover" />
      </span>
      {children}
    </span>
  );
}

type SearchItem = {
  href: string;
  label: string;
  section: string;
  isNew?: boolean;
  isPro?: boolean;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
};

const SEARCH_ITEMS: SearchItem[] = [
  ...LIBRARY_NAV.flatMap((section) =>
    section.items.map((item) => ({ ...item, section: section.title })),
  ),
  { href: "/docs/introduction", label: "Introduction", section: "Docs" },
  { href: "/docs/cli", label: "CLI", section: "Docs" },
  { href: "/blog", label: "Blog", section: "Pages" },
  { href: "/pricing", label: "Pricing", section: "Pages" },
];

/**
 * Quick Search: the trigger button (pill in the marketing header, full-width
 * row in the library sidebar) plus the search dialog it opens. ⌘K / Ctrl+K
 * opens it from anywhere; Esc closes; Enter goes to the highlighted hit.
 */
export function QuickSearch({ variant, locale = "en" }: { variant: "pill" | "sidebar"; locale?: SiteLocale }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_ITEMS;
    return SEARCH_ITEMS.filter(
      (item) => item.label.toLowerCase().includes(q) || item.href.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setActive(0);
    inputRef.current?.focus();
  }, [open ]);

  useEffect(() => {
    if (open) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      {variant === "pill" ? (
        <Glass rounded="rounded-full" className="hidden w-[220px] xl:flex">
          <button
            type="button"
            aria-label={chromeString("Quick Search", locale)}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="relative z-10 flex w-full cursor-pointer items-center gap-2 rounded-full p-2 outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2"
          >
            <span className="relative z-10 flex min-w-0 flex-1 items-center gap-2">
              <RiSearchLine className="size-5 shrink-0 text-black/35 dark:text-white/35" aria-hidden />
              <span className="truncate text-body-regular text-black/50 dark:text-white/50">{chromeString("Quick Search", locale)}</span>
            </span>
            <span className="relative z-10 -translate-x-[2px] -translate-y-px">
              <kbd className="inline-flex items-center justify-center rounded-full bg-black/10 px-1 py-0.5 font-sans text-caption-1-semibold tracking-normal whitespace-nowrap text-black/50 dark:bg-white/10 dark:text-white/50">
                ⌘K
              </kbd>
            </span>
          </button>
        </Glass>
      ) : (
        <button
          type="button"
          aria-label={chromeString("Quick Search", locale)}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex w-full cursor-pointer items-center gap-2 rounded-full bg-background-tertiary-default p-2 transition-colors duration-150 hover:bg-background-tertiary-hover/55"
        >
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <RiSearchLine className="size-5 shrink-0 text-foreground-icon-secondary" aria-hidden />
            <span className="text-body-medium whitespace-nowrap text-text-secondary">{chromeString("Quick Search", locale)}</span>
          </span>
          <Kbd>⌘K</Kbd>
        </button>
      )}

      {open ? (
        <div className="fixed inset-x-0 top-0 z-[100] flex h-dvh items-start justify-center px-4 pt-[12vh]">
          <div aria-hidden className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
          <div
            role="dialog"
            aria-label={chromeString("Quick Search", locale)}
            className="relative flex max-h-[min(520px,76vh)] w-full max-w-[520px] flex-col outline-none"
          >
            <div className="flex min-h-0 flex-1 flex-col overflow-clip rounded-2xl border border-border-button-default bg-background-primary-default shadow-sidebar outline-none [--color-kbd-background:var(--color-kbd-subtle-background)]">
              <div
                data-empty={query.trim() === "" || undefined}
                className="group/search flex h-10 shrink-0 items-center gap-2.5 border-b border-separator-border ps-3.5 pe-2.5"
              >
                <RiSearchLine
                  className="size-4 shrink-0 text-foreground-icon-secondary transition-colors duration-150 group-data-[empty]/search:text-foreground-icon-tertiary"
                  aria-hidden
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.preventDefault();
                      setOpen(false);
                    } else if (event.key === "ArrowDown") {
                      event.preventDefault();
                      setActive((a) => Math.min(a + 1, results.length - 1));
                    } else if (event.key === "ArrowUp") {
                      event.preventDefault();
                      setActive((a) => Math.max(a - 1, 0));
                    } else if (event.key === "Enter" && results[active]) {
                      event.preventDefault();
                      go(results[active].href);
                    }
                  }}
                  placeholder={chromeString("Search components…", locale)}
                  aria-label={chromeString("Search", locale)}
                  className="min-w-0 flex-1 bg-transparent text-body-medium text-text-primary outline-none placeholder:text-text-tertiary [&::-webkit-search-cancel-button]:hidden"
                />
                <button
                  type="button"
                  aria-label={chromeString("Clear search", locale)}
                  onClick={() => {
                    setQuery("");
                    setActive(0);
                    inputRef.current?.focus();
                  }}
                  className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground-icon-tertiary outline-none transition-[opacity,scale,color] duration-150 ease-out hover:text-foreground-icon-secondary focus-visible:ring-2 focus-visible:ring-border-focus-ring group-data-[empty]/search:pointer-events-none group-data-[empty]/search:opacity-0 motion-safe:group-data-[empty]/search:scale-50"
                >
                  <RiCloseLine className="size-4" aria-hidden />
                </button>
              </div>
              <ul className="relative flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain p-1.5 outline-none [scrollbar-width:thin]">
                {results.length === 0 ? (
                  <li className="flex min-h-28 flex-col items-center justify-center gap-1 px-4 text-center">
                    <p className="text-body-medium text-text-primary">No components found</p>
                    <p className="text-body-regular text-text-tertiary">Try a name, category, or use case like AI or chat.</p>
                  </li>
                ) : (
                  results.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          onMouseEnter={() => setActive(i)}
                          onClick={() => go(item.href)}
                          className={cx(
                            "flex w-full shrink-0 cursor-pointer items-center gap-2.5 rounded-2lg px-2 py-1.5 text-start outline-none",
                            i === active ? "bg-dropdown-item-hover-background" : "",
                          )}
                        >
                          <span className="flex min-w-0 flex-1 items-center gap-2.5">
                            {Icon ? <Icon className="size-4 shrink-0 text-foreground-icon-secondary" aria-hidden /> : null}
                            <span className="flex min-w-0 items-center gap-2 truncate text-body-medium text-text-primary">
                              <span className="truncate">{item.label}</span>
                              {item.isNew ? (
                                <span className="inline-flex shrink-0 items-center rounded-sm bg-badge-new-background px-1 py-px text-[10px] leading-4 font-semibold tracking-wide text-badge-new-text uppercase transition-colors duration-150 ease">
                                  New
                                </span>
                              ) : null}
                              {item.isPro ? (
                                <span className="inline-flex shrink-0 items-center rounded-sm bg-background-tertiary-default px-1 py-px text-[10px] leading-4 font-semibold tracking-wide text-text-secondary uppercase">
                                  Pro
                                </span>
                              ) : null}
                            </span>
                          </span>
                          <span className="shrink-0 text-body-2-regular text-text-tertiary">{item.section}</span>
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
              <div className="flex h-9 shrink-0 items-center justify-between gap-3 border-t border-separator-border px-3.5 text-body-2-regular text-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <Kbd aria-label="Arrow up">
                    <RiArrowUpLine className="size-3" aria-hidden />
                  </Kbd>
                  <Kbd aria-label="Arrow down">
                    <RiArrowDownLine className="size-3" aria-hidden />
                  </Kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <Kbd aria-label="Enter">
                    <RiCornerDownLeftLine className="size-3" aria-hidden />
                  </Kbd>
                  Select
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Get Pro — the original's button opens a pricing dialog; this replica links to its /pricing page. */
export function GetProLink({ className, locale = "en" }: { className?: string; locale?: SiteLocale }) {
  return (
    <Glass rounded="rounded-2lg" className={cx("inline-flex", className)}>
      <Link
        href={localizedHrefFor("/pricing", locale)}
        className="relative z-10 inline-flex h-8 shrink-0 items-center justify-center gap-0.5 rounded-2lg border border-transparent bg-transparent px-2 py-1 text-body-medium text-text-primary shadow-none transition-colors duration-150 ease outline-none select-none hover:border-transparent hover:bg-transparent focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2 sm:h-9 sm:py-2"
      >
        <ProLogo size={20} decorative />
        <span className="inline-flex shrink-0 items-center justify-center px-1">{chromeString("Get Pro", locale)}</span>
      </Link>
    </Glass>
  );
}

/** GitHub stars pill, as on boardui.com's header: a light-blue pill with
 * the GitHub mark and the live star count of BoardUI/boardui. Fetches the
 * count from the public GitHub API; while loading (or on failure) it
 * shows 1,524, the count observed on the original's homepage 2026-12-09. */
export function GitHubStars({ locale = "en" }: { locale?: SiteLocale }) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/repos/BoardUI/boardui")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {
        /* offline or rate-limited: keep the last observed count */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <a
      href="https://github.com/BoardUI/boardui"
      target="_blank"
      rel="noreferrer"
      aria-label={chromeString("BoardUI on GitHub", locale)}
      className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-accent-100 px-2.5 text-body-medium text-accent-700 transition-colors duration-150 ease outline-none select-none hover:bg-accent-200 focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-2"
    >
      <RiGithubFill className="size-5 shrink-0" aria-hidden />
      <span dir="ltr" className="tabular-nums">
        {(stars ?? 1524).toLocaleString("en-US")}
      </span>
    </a>
  );
}

/**
 * Marketing header, verbatim from boardui.com: max-w-[1276px], 68/72px,
 * logo 32px + wordmark, nav gap 26px, Quick Search pill, EN language
 * switch, GitHub stars pill, Get Pro, Sign in, theme control. The
 * original shows no X/Discord icons in the header (its SSR HTML contains
 * them, but the client nav replaces them) — they are gone here too.
 *
 * Two deliberate in-site adaptations, both reported, not hidden:
 * - the original's Get Pro is a <button> opening a pricing dialog; this
 *   replica has a standalone /pricing page (kept by the user), so Get Pro
 *   links there instead.
 * - the original's Quick Search opens a search dialog; this one does too,
 *   over this site's own nav (106 library items + docs + blog + pricing).
 * - the original's Sign in goes to /sign-in; this replica's login page
 *   lives at /login, so Sign in links there.
 */
export function MarketingNav({ locale = "en" }: { locale?: SiteLocale }) {
  return (
    <header className="w-full">
      <div className="mx-auto flex min-h-[68px] w-full max-w-[1276px] items-center justify-between gap-x-4 gap-y-2 px-3 py-3 sm:min-h-[72px] sm:flex-wrap sm:px-6 xl:flex-nowrap xl:px-0">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            aria-label="BoardUI"
            href={localizedHrefFor("/", locale)}
            className="flex shrink-0 items-center gap-[11px] outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/boardui_logo.png" alt="BoardUI" width={32} height={32} className="size-8 shrink-0" />
            <span className="hidden text-body-semibold text-text-primary sm:inline min-[360px]:inline">BoardUI</span>
          </Link>
          <nav className="hidden items-center gap-[26px] text-body-medium text-text-secondary lg:flex" aria-label="Site">
            {MARKETING_LINKS.map((link) => {
              const localized = localizeNavItem(link, locale);
              return (
                <Link
                  key={localized.href + localized.label}
                  href={localized.href}
                  className="transition-colors duration-150 ease outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                >
                  {localized.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <QuickSearch variant="pill" locale={locale} />
          <Glass rounded="rounded-full" className="hidden sm:inline-flex">
            <span className="relative z-10 block">
              <SiteLanguageSwitch compact showIcon className="text-body-medium text-text-primary" />
            </span>
          </Glass>
          <GitHubStars locale={locale} />
          <GetProLink locale={locale} />
          <Link
            href={localizedHrefFor("/login", locale)}
            className="hidden text-body-medium text-text-secondary transition-colors duration-150 ease outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring sm:inline"
          >
            {chromeString("Sign in", locale)}
          </Link>
          <Glass rounded="rounded-full" className="sm:hidden">
            <span className="relative z-10 block">
              <ThemeToggle collapsed />
            </span>
          </Glass>
          <Glass rounded="rounded-full" className="hidden sm:block">
            <span className="relative z-10 block">
              <ThemeToggle appearance="glass-segmented" size="small" />
            </span>
          </Glass>
        </div>
      </div>
    </header>
  );
}
