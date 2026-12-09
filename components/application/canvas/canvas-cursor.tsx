/**
 * The "You" cursor the original draws over its mockups
 * (boardui.com/canvas): a cursor arrow with a "You" label, marking where
 * you are pointing in the canvas. Decorative only.
 */
export function YouCursor({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute z-10 flex items-start gap-1 ${className ?? ""}`}>
      <svg width="22" height="25" viewBox="0 0 22 25" className="shrink-0 text-text-primary">
        <path
          d="M3 3L18.5 12.5L10.4 14L5 20.5Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="4.6"
          strokeLinejoin="round"
        />
        <path
          d="M3 3L18.5 12.5L10.4 14L5 20.5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <span className="rounded-full border border-border-button-default bg-background-primary-default px-2 py-0.5 text-[11px] font-medium text-text-primary shadow-xs">
        You
      </span>
    </span>
  );
}
