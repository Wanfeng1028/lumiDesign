/**
 * Canvas page copy — verbatim from boardui.com/canvas (captured
 * 2026-12-10 from the live page's SSR HTML and JS chunks). Every string
 * below is the original's own copy, including the waitlist messages, the
 * skill descriptions, the FAQ answers and the motion values.
 */

export const DISCORD_URL = "https://discord.gg/azcHkw8T6F";
export const CAL_URL = "https://cal.com/boardui-admin-or92uc/15min";
export const PRIVACY_URL = "https://www.boardui.com/privacy";
export const TERMS_URL = "https://www.boardui.com/terms";
export const LICENSE_URL = "https://www.boardui.com/license";
export const MERTCAN_X_URL = "https://x.com/sitenley";
export const BERKANT_X_URL = "https://x.com/berkant_thedev";
export const BOARDUI_X_URL = "https://x.com/boardui";

/** localStorage key + custom event the original uses for the joined state. */
export const WAITLIST_JOINED_KEY = "boardui:canvas-waitlist-joined";
export const WAITLIST_JOINED_EVENT = "boardui:canvas-waitlist-joined";
export const GRAFFITI_SOUND_KEY = "boardui:canvas-graffiti-sound";

/** The original's waitlist status messages (module 641144). */
export const WAITLIST_MESSAGES = {
  invalid: "Please enter a valid email address.",
  failed: "Something went wrong. Please try again in a moment.",
  success: "You're on the list. We'll email you when Canvas is ready.",
  duplicate: "You're already on the list. We'll email you when Canvas is ready.",
  joined: "You're on the list.",
} as const;

/** The original's email validation (module 641144). */
export const WAITLIST_EMAIL_PATTERN =
  /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]+$/;

export type WaitlistStatus = "idle" | "success" | "duplicate" | "error";

export interface WaitlistState {
  status: WaitlistStatus;
  message: string;
}

export const WAITLIST_INITIAL_STATE: WaitlistState = { status: "idle", message: "" };

/** Split "First sentence. Rest." into its two sentences (the original renders the joined message in two parts). */
export function splitMessage(message: string): [string, string?] {
  const match = /^(.*?[.!?])\s+(.+)$/.exec(message);
  return match ? [match[1], match[2]] : [message];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "canvas-faq-q1",
    question: "Who is BoardUI Canvas for?",
    answer:
      "Builders who design and ship their own product: designers, developers and founders. You design on a real canvas with your agents beside you, then push what you made to your repo.",
  },
  {
    id: "canvas-faq-q2",
    question: "Can I use my own AI subscriptions or API?",
    answer:
      "Yes. Bring the agent subscription you already pay for into the chat, or connect it through the MCP and start designs from wherever you work.",
  },
  {
    id: "canvas-faq-q3",
    question: "Can I import designs from Figma or a website?",
    answer:
      "From Figma, yes. Copy a frame in Figma and paste it into Canvas: it arrives as layers you can edit, with its auto layout, components and fonts. Importing a live website is not available yet.",
  },
  {
    id: "canvas-faq-q4",
    question: "Can I export Figma into BoardUI Canvas?",
    answer:
      "Yes, both ways. Paste a Figma frame into Canvas to keep working on it here, and export a Canvas frame back to Figma as editable layers when your team needs it there.",
  },
  {
    id: "canvas-faq-q5",
    question: "Is my repo stored on BoardUI Canvas?",
    answer:
      "Your code stays in your GitHub repository. Canvas reads the components you connect so you can design with them, and pushes changes back only when you ask it to.",
  },
];

export const SKILL_CATEGORIES = [
  "Most popular",
  "UI design",
  "Interaction",
  "Animation",
  "Styles",
  "Layout",
  "Typography and color",
  "Accessibility",
  "UX writing",
  "Landing pages",
  "Frontend",
  "Custom",
] as const;

export interface Skill {
  name: string;
  author: string;
  avatar: string;
  description: string;
}

export const SKILLS: Skill[] = [
  {
    name: "frontend-design",
    author: "anthropics",
    avatar: "/canvas/skills/anthropics.webp",
    description:
      "Create distinctive, production-grade frontend interfaces with high design quality. Generates creative, polished code and UI design that avoids generic AI aesthetics.",
  },
  {
    name: "web-design-guidelines",
    author: "vercel-labs",
    avatar: "/canvas/skills/vercel-labs.webp",
    description:
      "Review UI code for Web Interface Guidelines compliance. Audit design, accessibility, and UX against Vercel's best practices.",
  },
  {
    name: "ui-ux-pro-max",
    author: "nextlevelbuilder",
    avatar: "/canvas/skills/nextlevelbuilder.webp",
    description:
      "A prioritized UI/UX rule checklist in 10 categories, from accessibility and touch targets through layout, typography and color, animation, forms, navigation and charts.",
  },
  {
    name: "gpt-tasteskill",
    author: "Leonxlnx",
    avatar: "/canvas/skills/leonxlnx.webp",
    description:
      "High-agency UX/UI skill with strict layout variance, typography, and GSAP motion engineering constraints.",
  },
  {
    name: "emil-design-eng",
    author: "emilkowalski",
    avatar: "/canvas/skills/emilkowalski.webp",
    description:
      "Emil Kowalski's design-engineering philosophy for UI polish, components, animation, and production-ready frontend craft.",
  },
  {
    name: "impeccable",
    author: "pbakaus",
    avatar: "/canvas/skills/pbakaus.webp",
    description:
      "Flagship design skill for production-grade, anti-generic frontend interfaces with strong craft and consistency.",
  },
  {
    name: "taste-skill-v1",
    author: "Leonxlnx",
    avatar: "/canvas/skills/leonxlnx.webp",
    description:
      "The original v1 taste-skill, preserved for projects depending on its exact behavior. The current default is `design-taste-frontend` (v2 experimental), which is a substantial rewrite. Use this v1 install name only if you need exact backward compatibility.",
  },
  {
    name: "make-interfaces-feel-better",
    author: "jakubkrehel",
    avatar: "/canvas/skills/jakubkrehel.webp",
    description:
      "Design engineering principles for making interfaces feel polished, with focus on micro-interactions, typography, and visual details.",
  },
  {
    name: "interface-design",
    author: "Dammyjay93",
    avatar: "/canvas/skills/dammyjay93.webp",
    description:
      "Specialized skill for interface design: dashboards, admin panels, and SaaS apps. Focused on craft and consistency.",
  },
];

export interface MotionGroup {
  name: string;
  target: string;
  durationMs: number;
  easing: string;
  scale?: number;
}

/**
 * Motion groups from the original's "Dynamically create motion" mockup.
 * Each group is one animated property of the steps chart; the values are
 * the original's own (Duration / Easing / Scale rows).
 */
export const MOTION_GROUPS: MotionGroup[] = [
  { name: "Tab sliding", target: "day pill", durationMs: 250, easing: "Ease out" },
  { name: "Bars rising", target: "week bars", durationMs: 532, easing: "Bouncy overshoot", scale: 0.34 },
  { name: "Label swap", target: "day label", durationMs: 332, easing: "Ease in" },
];

/** Agent marks on the design-system canvas visual, at the original's own coordinates (409px-wide card, SSR HTML). */
export const AGENT_SLOTS = [
  { agent: "openai", logo: "/canvas/agent-ds/openai.svg", left: 49, top: 84, width: 139, height: 138 },
  { agent: "claude", logo: "/canvas/agent-ds/claude.svg", left: 220, top: 84, width: 139, height: 138 },
  { agent: "antigravity", logo: "/canvas/agent-ds/antigravity.svg", left: 49, top: 254, width: 139, height: 138 },
  { agent: "cursor", logo: "/canvas/agent-ds/cursor.svg", left: 220, top: 254, width: 139, height: 138 },
] as const;

export const LAYOUT_THUMBNAILS = [
  { name: "Table", src: "/canvas/layouts/1-table.webp", width: 600, height: 1071 },
  { name: "Rider", src: "/canvas/layouts/2-rider.webp", width: 600, height: 802 },
  { name: "Unicorn", src: "/canvas/layouts/3-unicorn.webp", width: 600, height: 1072 },
  { name: "Dancer", src: "/canvas/layouts/4-dancer.webp", width: 600, height: 752 },
  { name: "Letters", src: "/canvas/layouts/5-letters.webp", width: 600, height: 1072 },
] as const;

/** Breakpoint frame: the original shows one screenshot (1440w + srcSet) inside a frame whose width follows the tab. */
export const BREAKPOINT_IMAGE = {
  src: "/canvas/breakpoints/medical-desktop-1440.webp",
  srcLight: "/canvas/breakpoints/medical-desktop-light-1440.webp",
  srcSet: [1024, 1440, 2048].map((w) => `/canvas/breakpoints/medical-desktop-${w}.webp ${w}w`).join(", "),
  srcSetLight: [1024, 1440, 2048].map((w) => `/canvas/breakpoints/medical-desktop-light-${w}.webp ${w}w`).join(", "),
  sizes: "(max-width: 1179.98px) 75vw, 1019px",
  alt: "medical report dashboard",
} as const;

export const BREAKPOINT_TABS = [
  { id: "desktop", label: "Desktop", icon: "/canvas/breakpoints/bp-desktop.svg", frameWidth: 1019 },
  { id: "tablet", label: "Tablet", icon: "/canvas/breakpoints/bp-tablet.svg", frameWidth: 768 },
  { id: "mobile", label: "Mobile", icon: "/canvas/breakpoints/bp-mobile.svg", frameWidth: 390 },
  { id: "custom", label: "Custom", icon: "/canvas/breakpoints/bp-custom.svg", frameWidth: 900 },
] as const;
