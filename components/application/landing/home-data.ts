/**
 * Home landing data — copy captured from boardui.com/ (SSR HTML,
 * 2026-11-08, saved in verify/orig-home.html) unless noted.
 *
 * Showcase blurbs, chart blurbs and pricing tiers match the copy already
 * verified on this repo's /pricing page (same sections, same words).
 * FAQ answers are NOT in the SSR HTML (accordion panels render empty
 * until opened); the answers below were captured from the live site
 * (verify/faq-answers.json, 2026-11-08).
 */

import type { RemixiconComponentType } from "@remixicon/react";
import {
  RiArrowDownCircleLine,
  RiArrowRightDownBoxFill,
  RiBox3Line,
  RiCalendar2Line,
  RiContrastLine,
  RiDiscordLine,
  RiGroupLine,
  RiInfinityLine,
  RiLayoutGridLine,
  RiPaletteLine,
  RiPlugLine,
  RiPoliceBadgeLine,
  RiRefreshLine,
  RiRocketLine,
  RiSeedlingLine,
  RiShapesLine,
  RiShieldUserLine,
  RiStackLine,
  RiTerminalBoxLine,
  RiTodoLine,
} from "@remixicon/react";

export type TechBadge = { name: string; version: string; mark: "react" | "tailwind" | "react-aria" | "tanstack" };

/**
 * The tech row under the hero CTAs, verbatim from boardui.com's homepage
 * (2026-12-09): React v19.2, Tailwind CSS v4, React Aria v1.17, TanStack
 * Table v8.21, joined by 3px dot separators. Each item is its brand mark
 * + name (text-body-medium, secondary) + version (caption-1-medium,
 * tertiary). On mobile only React and Tailwind show; React Aria and
 * TanStack hide behind a "Show 2 more" expander.
 */
export const TECH_BADGES: TechBadge[] = [
  { name: "React", version: "v19.2", mark: "react" },
  { name: "Tailwind CSS", version: "v4", mark: "tailwind" },
  { name: "React Aria", version: "v1.17", mark: "react-aria" },
  { name: "TanStack Table", version: "v8.21", mark: "tanstack" },
];

export type ShowcaseItem = { name: string; blurb: string; href: string };

export const SHOWCASE: ShowcaseItem[] = [
  { name: "Composer attachments", blurb: "File tiles landing one by one above the prompt, each with its upload ring.", href: "/components/composer-attachments" },
  { name: "Web search", blurb: "The searches an agent ran and the sources it opened, streaming in.", href: "/components/web-search" },
  { name: "Agent limits", blurb: "Context window usage with a token breakdown and plan limits.", href: "/components/agent-limits-card" },
  { name: "Data table", blurb: "Filter, sort and paginate complex data in a responsive table.", href: "/components/data-table" },
  { name: "Playful widgets", blurb: "Health widgets with live charts, activity rings and alerts.", href: "/components/activity-rings-card" },
  { name: "Sidebar", blurb: "Navigation with search, badges and account controls.", href: "/components/sidebar" },
  { name: "Contributor profile", blurb: "Contributor activity, token stats and streak insights at a glance.", href: "/components/ai-profile" },
  { name: "Agent progress", blurb: "Live multi-step progress and completion states.", href: "/components/agent-progress" },
  { name: "Composer loader", blurb: "An iridescent light orbiting the composer while the agent works.", href: "/components/composer-loader" },
  { name: "Agent thinking", blurb: "Thinking, searching and writing indicators for a working agent.", href: "/components/agent-thinking" },
  { name: "Image generation loader", blurb: "Image generation with an animated countdown and reveal.", href: "/components/ai-image-generation" },
  { name: "Calendar", blurb: "Month calendar with events and scheduling controls.", href: "/components/calendar" },
  { name: "Auth card", blurb: "Sign in, sign up and verification with provider buttons.", href: "/components/auth-card" },
  { name: "Meeting schedule", blurb: "Booking flow for dates, times, language and meeting details.", href: "/components/date-picker#meeting-scheduler" },
  { name: "Charts", blurb: "Bar, line and stacked charts with live data.", href: "/components/earnings-chart-card" },
  { name: "File upload", blurb: "Drag-and-drop uploads with validation and progress states.", href: "/components/file-upload" },
];

export type TemplateCard = { name: string; href: string; src: string };

/** Templates section list, as on the original ("Agentic chat", "Image generation", …). */
export const TEMPLATE_CARDS: TemplateCard[] = [
  { name: "Agentic chat", href: "/templates/ai-chat", src: "/templates/ai-chat" },
  { name: "Image generation", href: "/templates/ai-image-generation", src: "/templates/ai-image-generation" },
  { name: "Project board", href: "/templates/project-board", src: "/templates/project-board" },
  { name: "Marketing", href: "/templates/marketing", src: "/templates/marketing" },
  { name: "Contributor profile", href: "/templates/ai-profile", src: "/templates/ai-profile" },
  { name: "Healthcare", href: "/templates/medical-profile", src: "/templates/medical-profile" },
  { name: "Analytics dashboard", href: "/templates/dashboard", src: "/templates/dashboard" },
  { name: "Calendar", href: "/templates/calendar", src: "/templates/calendar" },
];

export type ChartItem = { name: string; blurb: string; href: string; height: number; mobileHeight?: number };

export const CHARTS: ChartItem[] = [
  { name: "Funnel chart", blurb: "Tapered stages with conversion pills, curved or sharp, and stat tiles under every column.", href: "/components/funnel-chart-card", height: 329 },
  { name: "Earnings chart", blurb: "Rounded bars over a track with a period switcher, count-up headline and hover outline.", href: "/components/earnings-chart-card", height: 329 },
  { name: "Radar chart", blurb: "Filled polygon on the chart tokens - the count-up headline follows the axis you hover, and a stat tile per axis sits below.", href: "/components/radar-chart-card", height: 465, mobileHeight: 530 },
  { name: "Radar comparison", blurb: "Outline-only series over the same grid with a live legend for side-by-side reads.", href: "/components/radar-chart-card#variants", height: 465, mobileHeight: 530 },
  { name: "Sankey chart", blurb: "Flows tinted by their source with share labels on the sinks and hover isolation.", href: "/components/sankey-chart-card", height: 430 },
  { name: "Stage bars", blurb: "The funnel as pill rows with name, value and share, plus a grid of stat tiles.", href: "/components/stage-bars-card", height: 430 },
  { name: "Radial chart", blurb: "Concentric rings over the chart track with each name set along its own arc - hover a ring and the rest fall back while the headline and its tile follow.", href: "/components/radial-chart-card", height: 465, mobileHeight: 530 },
  { name: "Speedometer", blurb: "Half gauge of stacked segments with the primary share in the centre and tiles below.", href: "/components/radial-chart-card#variants", height: 465, mobileHeight: 530 },
  { name: "Area chart", blurb: "Stacked series with gradient fills - hover a month and the headline, legend and tiles follow.", href: "/components/area-chart-card", height: 365, mobileHeight: 430 },
  { name: "Combo chart", blurb: "Bars on one axis, a cased line on the other - volume and rate read together on one canvas.", href: "/components/combo-chart-card", height: 365 },
];

export type Tier = {
  name: string;
  badge?: string;
  blurb: string;
  /** Title glyph above the tier name, as on the original. */
  titleIcon: RemixiconComponentType;
  /** Current price ("Free", "€149"). */
  price: string;
  /** Struck-through launch price, when the original shows one. */
  priceWas?: string;
  /** Price qualifier lines, as on the original ("all in Pro" / "paid once"). */
  priceNote: string;
  priceSubnote: string;
  cta: string;
  /** Glyph on the CTA, as on the original. */
  ctaIcon: RemixiconComponentType;
  href: string;
  featured?: boolean;
  /** The Unlimited tier's interactive seat selector (5–100 seats, dynamic price). */
  hasSeatSelector?: boolean;
  features: string[];
};

/**
 * One icon per pricing feature, as on the original homepage (verified
 * 2026-11-08 from the original's JS chunk: RiStackLine for unlimited
 * projects, RiInfinityLine for keeping the code, RiTerminalBoxLine for
 * the CLI, RiPlugLine for MCP, RiPaletteLine/RiContrastLine for tokens
 * and dark mode, RiDiscordLine for Discord, RiShapesLine for icons,
 * RiRefreshLine for updates). "pro-mark" renders the vector Pro mark
 * for the two "Every Pro ..." rows.
 */
export const FEATURE_ICONS: Record<string, RemixiconComponentType | "pro-mark"> = {
  "Free user license": RiTodoLine,
  "Single-user license": RiShieldUserLine,
  "5-user license": RiGroupLine,
  "Use it in unlimited projects": RiStackLine,
  "Keep the code forever": RiInfinityLine,
  "Free component updates": RiRefreshLine,
  "Pro updates for 1 year": RiRefreshLine,
  "Pro updates forever": RiRefreshLine,
  "Installation via CLI": RiTerminalBoxLine,
  "MCP support for AI agents": RiPlugLine,
  "Fundamental components": RiBox3Line,
  "Basic blocks and templates": RiLayoutGridLine,
  "Every Pro component": "pro-mark",
  "Every Pro block & template": "pro-mark",
  "Design tokens based on Tailwind CSS": RiPaletteLine,
  "Dark mode variables": RiContrastLine,
  "Discord access": RiDiscordLine,
  "3,000+ icon library": RiShapesLine,
};

/**
 * Pricing tiers, same copy as /pricing. Prices are the original's own
 * (homepage SSR HTML, 2026-11-08): Starter Free, 1 Year €179 struck
 * through to €149, Lifetime €249 to €199 with the "€49
 * launch discount" badge, Unlimited €349 at 5 seats. One in-site adaptation,
 * reported: the original's Pro CTAs go to /api/checkout/* (no checkout
 * exists in this replica), so they point at /pro-components like the
 * /pricing page does; Starter's "Install now" keeps the original's
 * /installation target. Feature order follows the original.
 */
export const TIERS: Tier[] = [
  {
    name: "Starter",
    blurb: "The fundamentals of BoardUI, free. Perfect for indie developers.",
    titleIcon: RiSeedlingLine,
    price: "Free",
    priceNote: "all the basics",
    priceSubnote: "no card required",
    cta: "Install now for free",
    ctaIcon: RiArrowDownCircleLine,
    href: "/installation",
    features: [
      "Free user license",
      "Use it in unlimited projects",
      "Keep the code forever",
      "Free component updates",
      "Installation via CLI",
      "MCP support for AI agents",
      "Fundamental components",
      "Basic blocks and templates",
      "Design tokens based on Tailwind CSS",
      "Dark mode variables",
      "Discord access",
      "3,000+ icon library",
    ],
  },
  {
    name: "1 Year of Updates",
    blurb: "Every BoardUI Pro component, block, token and template.",
    titleIcon: RiCalendar2Line,
    price: "€149",
    priceWas: "€179",
    priceNote: "all in Pro",
    priceSubnote: "paid once",
    cta: "Buy and install now",
    ctaIcon: RiArrowRightDownBoxFill,
    href: "/pro-components",
    features: [
      "Single-user license",
      "Use it in unlimited projects",
      "Keep the code forever",
      "Pro updates for 1 year",
      "Installation via CLI",
      "MCP support for AI agents",
      "Every Pro component",
      "Every Pro block & template",
      "Design tokens based on Tailwind CSS",
      "Dark mode variables",
      "Discord access",
      "3,000+ icon library",
    ],
  },
  {
    name: "Lifetime Access",
    badge: "€49 launch discount",
    blurb: "Every BoardUI Pro component, block, token and template.",
    titleIcon: RiPoliceBadgeLine,
    price: "€199",
    priceWas: "€249",
    priceNote: "all in Pro",
    priceSubnote: "paid once",
    cta: "Buy and install now",
    ctaIcon: RiArrowRightDownBoxFill,
    href: "/pro-components",
    featured: true,
    features: [
      "Single-user license",
      "Use it in unlimited projects",
      "Keep the code forever",
      "Pro updates forever",
      "Installation via CLI",
      "MCP support for AI agents",
      "Every Pro component",
      "Every Pro block & template",
      "Design tokens based on Tailwind CSS",
      "Dark mode variables",
      "Discord access",
      "3,000+ icon library",
    ],
  },
  {
    name: "Unlimited for Startups",
    blurb: "Everything in Pro, licensed for up to 5 developers.",
    titleIcon: RiRocketLine,
    price: "€349",
    priceNote: "all in Pro",
    priceSubnote: "paid once",
    cta: "Buy and install now",
    ctaIcon: RiArrowRightDownBoxFill,
    href: "/pro-components",
    hasSeatSelector: true,
    features: [
      "5-user license",
      "Use it in unlimited projects",
      "Keep the code forever",
      "Pro updates forever",
      "Installation via CLI",
      "MCP support for AI agents",
      "Every Pro component",
      "Every Pro block & template",
      "Design tokens based on Tailwind CSS",
      "Dark mode variables",
      "Discord access",
      "3,000+ icon library",
    ],
  },
];

export type Testimonial = {
  name: string;
  handle: string;
  /** "linkedin" renders "LinkedIn"; anything else renders "@handle" on X. */
  platform: "linkedin" | "x";
  avatar: string;
  quote: string;
  sourceUrl: string;
  role: string;
  company: { label: string; href: string };
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Pedro Olivares",
    handle: "pedrolivares",
    platform: "linkedin",
    avatar: "/avatars/pedro-olivares.png",
    quote:
      "BoardUI makes building agentic UIs incredibly simple. Between the high-quality templates, the seamless component consistency, and how easily our coding agents can interact with the library, it perfectly adapts to our workflow at Timbal AI. Using BoardUI has directly helped us reduce project creation costs and accelerate project delivery",
    sourceUrl: "https://www.linkedin.com/in/pedrolivares/",
    role: "Head of Product at",
    company: { label: "Timbal AI", href: "https://www.timbal.ai/" },
  },
  {
    name: "Samy Sam",
    handle: "IamSamySam",
    platform: "x",
    avatar: "/avatars/samy-sam.png",
    quote: "Super cool and beautiful components. I used them and can only recommend.",
    sourceUrl: "https://x.com/IamSamySam/status/2090473686780219839",
    role: "Co-Founder at",
    company: { label: "getlucie.ai", href: "https://getlucie.ai" },
  },
  {
    name: "Rowan Stanley",
    handle: "rowan_stanley",
    platform: "x",
    avatar: "/avatars/rowan-stanley.jpg",
    quote:
      "BoardUI is so sweet! I\u2019ve used these components to refresh our internal reports \u2013 the team love how clean and snappy everything is. I can\u2019t wait to build more with this!",
    sourceUrl: "https://x.com/rowan_stanley",
    role: "Business Analyst at",
    company: { label: "Wrkr", href: "https://www.wrkr.com.au/" },
  },
  {
    name: "Abhishek Gahlot",
    handle: "bhowconda",
    platform: "x",
    avatar: "/avatars/abhishek-gahlot.jpg",
    quote:
      "Most component libraries stop right where agent interfaces start. BoardUI is the first one where I didn't have to build the hard parts myself.",
    sourceUrl: "https://x.com/bhowconda",
    role: "Founding Engineer at",
    company: { label: "UseAgent", href: "https://useagent.org" },
  },
  {
    name: "Tarkan Eken",
    handle: "tarkaneken1",
    platform: "x",
    avatar: "/avatars/tarkan-eken.jpg",
    quote:
      "I don't have a designer on the team, and with BoardUI nobody can tell. Shipped in a weekend what would have taken me a month.",
    sourceUrl: "https://x.com/tarkaneken1",
    role: "Founder at",
    company: { label: "muttefik.ai", href: "https://muttefik.ai" },
  },
];

export type FaqItem = { question: string; answer: string };

/**
 * FAQ questions + answers, verbatim from the original homepage (live
 * probe 2026-11-08, verify/faq-answers.json — the answers only render
 * once an accordion item is opened, so SSR HTML alone does not carry
 * them). "How do I install a component?" says `npx boardui add button`
 * — quoted as the original says it, even though the install chip on the
 * page reads `npm boardui@latest add button-group`.
 */
export const FAQ_ITEMS: FaqItem[] = [
  { question: "Is BoardUI Pro a one-time payment?", answer: "Yes. Every plan is bought once and yours forever, with no subscription and no auto-renewal. Lifetime Access and Unlimited for Startups include every future update to the components, blocks and templates you have access to; 1 Year of Updates includes them for one year from purchase." },
  { question: "What is the difference between Starter and Pro?", answer: "Starter is free and covers the fundamentals: the base components, basic blocks and templates, design tokens and dark mode variables. Pro adds the full component set, every Pro block and template, and the complete icon library." },
  { question: "How do I install a component?", answer: "Through the CLI. Running npx boardui add button copies that component's source straight into your project, along with anything it depends on. There is no runtime package to install and nothing to keep in sync." },
  { question: "Do I own the code?", answer: "Yes. Because the CLI copies real source files into your repository rather than linking a dependency, the components are yours to read, edit and refactor. You are never blocked waiting on us to expose a prop." },
  { question: "Can I use it in client and commercial projects?", answer: "Yes, in unlimited projects. 1 Year of Updates and Lifetime Access cover a single developer; Unlimited for Startups covers your team, from 5 to 100 developers. What you build with it is yours, including the work you ship for clients." },
  /**
   * The sixth FAQ question on boardui.com's homepage, verbatim from the
   * original (js/118nn0v216lew.js, 2026-12-10). The order matches the
   * original's: one-time payment, Starter vs Pro, install, own the code,
   * client/commercial, team licenses, 1 Year vs Lifetime, refunds,
   * built on, dark mode.
   */
  { question: "How do team licenses work?", answer: "Unlimited for Startups covers 5 to 100 developers on one license key, and the more seats you choose, the less each one costs, down to 40% off at 100. Every developer who installs or edits BoardUI source needs a seat; designers, testers, managers and clients do not. Each seat can be signed in on three computers at once. When your team grows, we invoice only the difference, and a leaver's seat can pass to their replacement. To add seats, or for more than 100, write to us at hi@boardui.com." },
  { question: "What is the difference between 1 Year of Updates and Lifetime Access?", answer: "Both unlock every Pro component, block, token and template, and whatever you install is yours to keep forever. 1 Year of Updates includes new Pro components and updates for one year from purchase; Lifetime Access includes them for life. With the one-year plan, you can keep using and editing the code you installed in existing and new projects after that year ends. Only access to new Pro components and updates ends." },
  { question: "Do you offer refunds?", answer: "No. Buying Pro hands you the full source immediately, so there is nothing to return once it is on your machine, which is why source is normally sold final. Everything the paid tiers build on is free to try first, so you can see the code and the conventions before you pay. If something is broken or not as described, tell us on Discord and we will put it right." },
  { question: "What is BoardUI built on?", answer: "React and Tailwind CSS, with interactive components built on React Aria for keyboard and screen-reader behaviour. Everything is typed, and the design tokens are plain CSS variables you can retheme." },
  { question: "Does it support dark mode?", answer: "Out of the box. Components reference semantic tokens rather than fixed colours, so a single theme class flips the whole system, including anything you build on top of it with the same tokens." },
];

export const DISCORD_URL = "https://discord.gg/azcHkw8T6F";

/** MCP deeplinks, verbatim from the original homepage. */
export const MCP_CURSOR_LINK =
  "cursor://anysphere.cursor-deeplink/mcp/install?name=boardui&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJvYXJkdWlAbGF0ZXN0IiwibWNwIl19";
export const MCP_VSCODE_LINK =
  "vscode:mcp/install?%7B%22name%22%3A%22boardui%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22boardui%40latest%22%2C%22mcp%22%5D%7D";
