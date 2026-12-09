import Link from "next/link";

/**
 * The blue Canvas strip above the nav, verbatim from boardui.com's
 * homepage (2026-12-09). Long copy at >=640px, short copy below it.
 * The link target is /canvas, exactly as on the original — this repo
 * has no /canvas route yet, so the link is a known leftover until the
 * user decides whether to replicate /canvas too. Styles live in
 * styles/globals.css (.canvas-banner, copied from the original's CSS
 * bundle).
 */
export function CanvasBanner() {
  return (
    <Link href="/canvas" className="canvas-banner" aria-label="Canvas by BoardUI: design with your agents, ship to production. Get early access">
      <span className="canvas-banner-row">
        <span className="canvas-banner-copy text-body-semibold">
          <span className="canvas-banner-long">
            <strong className="font-semibold">Canvas by BoardUI:</strong> design with your agents, ship to
            production.
          </span>
          <span className="canvas-banner-short">
            Canvas: design with your agents.
            <span className="canvas-banner-stop">.</span>
          </span>
        </span>
        <span className="canvas-banner-chip text-body-semibold">Get early access</span>
      </span>
      <span className="canvas-banner-sweep" aria-hidden="true">
        <span className="canvas-banner-band" />
      </span>
    </Link>
  );
}
