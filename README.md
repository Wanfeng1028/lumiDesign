<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/lumen-wordmark-dark.svg">
  <img src=".github/lumen-wordmark-light.svg" alt="Lumen Design" width="320">
</picture>

# Lumen Design

> All ten BoardUI Pro templates and all thirty Pro components — recreated in the open, free forever.

[![Live demo](https://img.shields.io/badge/demo-ui.gemmae.dev-FFAA00)](https://ui.gemmae.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

**Lumen Design** is a complete open-source recreation of BoardUI's Pro template collection: **10 full-page templates** and **30 Pro components**, rebuilt from BoardUI's free, MIT-licensed component library with mock data standing in for the paid originals. No paywall, no license key, no account — clone it, run it, take the pages apart.

🔗 **Live demo: [ui.gemmae.dev](https://ui.gemmae.dev)**

## Templates

| Template | What you get | Route |
| --- | --- | --- |
| Home Dashboard | KPI stat cards, revenue & orders charts, contributions heatmap, customers table | `/templates/dashboard` |
| Project Board | Kanban workspace — sortable tickets, detail panels, comments, token charts | `/templates/project-board` |
| Marketing Dashboard | Campaign KPIs, acquisition funnel, spend by channel, ROAS | `/templates/marketing` |
| Finance Dashboard | Balance KPIs, cash-flow Sankey, spending rings, portfolio bubbles, transactions | `/templates/finance` |
| HR Management | Headcount KPIs, hiring pipeline, engagement radar, employees table | `/templates/hr` |
| Medical Profile | Patient overview, steps, sleep score, activity rings | `/templates/medical-profile` |
| AI Chat | Full agentic chat — sidebar, composer, model & effort controls | `/templates/ai-chat` |
| AI Image Generation | Prompt thread, live generation frame, gallery of past generations | `/templates/ai-image-generation` |
| AI Profile | Contributions heatmap, agents chart, tokens trend | `/templates/ai-profile` |
| Multi-Agent Chat | Individual & group agent conversations, live agent creator | `/templates/multi-agent-chat` |
| Calendar *(bonus)* | Month view with events, inbox feed, event details | `/templates/calendar` |

Browse them all from [`/templates`](https://ui.gemmae.dev/templates).

## What's inside

- **10 Pro templates + Calendar demo** — every page interactive: navigation, filters, sorting, pagination, dialogs, drag-and-drop, live chat. Not screenshots.
- **30 Pro components** — 17 chart cards (`/pro-components/charts`) and 13 agent / composer components (`/pro-components`), each with a live demo.
- **100+ component pages** — every component documented with installation, live demo, and code (`/components`).
- **Free starter included** — AI chat (bring your own key), dashboard, sign-in / sign-up, built from the same components.
- **Responsive & dark** — desktop 1440, tablet 768, mobile 390; full dark mode throughout.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Serve the production build with any static server (`npx serve out`). No database, no backend — all data is local mock data.

## Tech stack

Next.js 16 · React 19 · Tailwind CSS v4 · React Aria Components · Recharts · TypeScript · Motion

## How it was built

- **Free parts, used as-is.** BoardUI's free components are MIT-licensed; they are used directly from the public repository, unmodified wherever possible.
- **Pro parts, recreated 1:1.** The Pro templates and components are paywalled, so they were rebuilt from BoardUI's public demo pages — layout, copy, and interactions matched to the live demos. No Pro source code was used.
- **Mock data throughout.** Every number, name, and chart is placeholder data transcribed from the public demos. Nothing here talks to a real backend.
- **Chat is a demo.** AI Chat and Multi-Agent Chat answer with labeled sample replies, exactly like the original previews. Connect your own service to make them live.

## Know the differences

A few honest notes, so nothing here is mistaken for the original:

- **HR Management has no official demo page** — BoardUI's own page for it is a 404, so this one was built from BoardUI's written description and is marked as such on the page.
- **Multi-Agent Chat avatars are redrawn** — the original's canvas "paper faces" are rebuilt as SVG/CSS: same 9 shapes, 9 gradients, and 16 expressions, but the in-between frames and paper texture are approximations.
- **Some avatars are initials** — where the original uses photography, a few templates use BoardUI's colored initial avatars instead.
- **Fonts are system stacks** — the build swaps Google Fonts (Inter / JetBrains Mono) for system fonts so it builds offline; swap them back if you deploy online.

## Project structure

```
app/
  templates/        11 template routes + overview
  components/       100+ component reference pages
  pro-components/   30 Pro component demos
  dashboard/        free starter dashboard
  page.tsx          AI chat home
components/
  base/             free BoardUI base components
  application/      free blocks + recreated Pro components
  foundations/      tokens, typography, direction
styles/             Tailwind v4 theme & typography
public/previews/    light/dark preview images
```

## Build log

The full build diary — every template's audit, the interaction checklists, and what is still approximate — lives in [`REPLICA-README.md`](REPLICA-README.md) (Chinese).

## Attribution

The designs in this repository are recreations of BoardUI's public demo pages ([boardui.com](https://www.boardui.com)). BoardUI's free component library is MIT-licensed and used here under that license. Lumen Design is an independent project — it is not affiliated with, sponsored, or endorsed by BoardUI.

## License

[MIT](LICENSE)
