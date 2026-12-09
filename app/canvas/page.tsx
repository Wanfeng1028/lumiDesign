import type { Metadata } from "next";

import { CanvasNav } from "@/components/application/canvas/canvas-nav";
import { CanvasHero } from "@/components/application/canvas/canvas-hero";
import { EditorMockup } from "@/components/application/canvas/editor-mockup";
import { CanvasFeatures } from "@/components/application/canvas/canvas-features";
import { CanvasBreakpoints } from "@/components/application/canvas/canvas-breakpoints";
import { CanvasDesignSystem } from "@/components/application/canvas/canvas-design-system";
import { CanvasCta } from "@/components/application/canvas/canvas-cta";
import { CanvasFaq } from "@/components/application/canvas/canvas-faq";
import { CanvasFooter } from "@/components/application/canvas/canvas-footer";

/**
 * Canvas — 1:1 replica of boardui.com/canvas (captured 2026-12-10).
 * A waitlist landing page for BoardUI Canvas with its own nav and footer,
 * distinct from the main site chrome: hero + waitlist form, the editor
 * mockup ("a design canvas should act like one"), the five creativity
 * features, breakpoints, the design-system blocks, the final CTA, FAQ,
 * and the Canvas footer. Copy, order and links follow the original.
 *
 * Waitlist forms (hero + CTA) use the original's own state machine
 * (server action + localStorage-joined state shared across both forms).
 * This replica has no waitlist backend: valid addresses return success
 * without being stored anywhere.
 */
export const metadata: Metadata = {
  title: { absolute: "Canvas by BoardUI" },
  alternates: { canonical: "https://ui.gemmae.dev/canvas" },
  description:
    "A design canvas where your favorite agents design with you. Pull your components from GitHub, design together, and push to production. Join the waitlist for early access.",
  openGraph: {
    title: "Canvas by BoardUI",
    description:
      "A design canvas where your favorite agents design with you. Pull your components from GitHub, design together, and push to production. Join the waitlist for early access.",
    type: "website",
    url: "https://ui.gemmae.dev/canvas",
    images: [
      {
        url: "/canvas/og.png",
        width: 1200,
        height: 630,
        alt: "Canvas by BoardUI: design and ship to production in the same canvas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Canvas by BoardUI",
    description:
      "A design canvas where your favorite agents design with you. Pull your components from GitHub, design together, and push to production. Join the waitlist for early access.",
    images: ["/canvas/og.png"],
  },
};

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col bg-background-full">
      <CanvasNav />
      <main className="flex flex-1 flex-col">
        <CanvasHero />
        <EditorMockup />
        <CanvasFeatures />
        <CanvasBreakpoints />
        <CanvasDesignSystem />
        <CanvasCta />
        <CanvasFaq />
      </main>
      <CanvasFooter />
    </div>
  );
}
