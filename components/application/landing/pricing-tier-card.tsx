"use client";

import { useState } from "react";
import { RiCheckLine } from "@remixicon/react";

import { ButtonLink } from "@/components/base/buttons/button";
import { DISCORD_URL, FEATURE_ICONS, type Tier } from "./home-data";
import { homeString } from "./home-locale";
import type { SiteLocale } from "@/components/application/docs/site-language-config";
import { ProLogoMark } from "./pro-logo-mark";
import { cx } from "@/utils/cx";

/**
 * One pricing tier card, shared by the homepage pricing section and the
 * /pricing page (both render the same four tiers; the original's pricing
 * component is one component on both pages too).
 *
 * `tier` is the English source (icons, href, seat-selector flag);
 * `display` is the localized copy (names, blurbs, prices, features).
 * On /pricing both are the same object.
 *
 * Unlimited for Startups carries the original's interactive seat selector
 * (boardui.com, js/2756jfgs1neif.js): a 5–100 range slider plus a
 * click-to-type "N users" control. The price follows the original's
 * stepped table with linear interpolation between breakpoints, and above
 * 5 seats the card shows the per-user price, a volume-discount badge and
 * the "up to N developers" blurb — all verbatim from that chunk.
 */

export const SEAT_MIN = 5;
export const SEAT_MAX = 100;

/** The original's stepped seat price table (seats → total price in EUR). */
export const SEAT_PRICE_POINTS = [
  { seats: 5, price: 349 },
  { seats: 10, price: 649 },
  { seats: 15, price: 899 },
  { seats: 25, price: 1349 },
  { seats: 50, price: 2349 },
  { seats: 100, price: 4199 },
] as const;

/** Total price for any seat count: exact on a breakpoint, linear between.
 * Clamped to the table's ends — the UI only ever passes 5–100, but the
 * helper is exported, so out-of-range input returns the nearest end
 * instead of indexing past the table. */
export function priceForSeats(seats: number): number {
  const idx = SEAT_PRICE_POINTS.findIndex((point) => point.seats >= seats);
  if (idx === -1) return SEAT_PRICE_POINTS[SEAT_PRICE_POINTS.length - 1].price;
  const cur = SEAT_PRICE_POINTS[idx];
  if (idx === 0 || cur.seats === seats) return cur.price;
  const prev = SEAT_PRICE_POINTS[idx - 1];
  return Math.round(prev.price + ((cur.price - prev.price) / (cur.seats - prev.seats)) * (seats - prev.seats));
}

/** "€64.90" — the per-user price, two decimals, as on the original. */
export function perUserPrice(price: number, seats: number): string {
  return `€${(Math.round((price / seats) * 100) / 100).toFixed(2)}`;
}

/** Volume discount vs the 5-seat per-user price (€69.80): 40% at 100 seats. */
export function volumeDiscountPercent(price: number, seats: number): number {
  const basePerSeat = SEAT_PRICE_POINTS[0].price / SEAT_PRICE_POINTS[0].seats;
  return Math.round((1 - price / seats / basePerSeat) * 100);
}

export type PricingTierDisplay = {
  name: string;
  badge?: string;
  blurb: string;
  price: string;
  priceWas?: string;
  priceNote: string;
  priceSubnote: string;
  cta: string;
  features: string[];
};

/** The seats control: editable "N users" + the 5–100 slider, verbatim from
 * the original's Unlimited card (home.html). The invisible "10 / 99 /
 * 100 users" spans reserve the width of the widest value so the row never
 * shifts as the number changes. */
function SeatSelector({
  seats,
  onSeatsChange,
  locale,
}: {
  seats: number;
  onSeatsChange: (seats: number) => void;
  locale: SiteLocale;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const fraction = (seats - SEAT_MIN) / (SEAT_MAX - SEAT_MIN);
  const valueText = homeString("up to {0} developers", locale).replace("{0}", String(seats));

  const commit = (raw: string) => {
    setEditing(false);
    const parsed = parseInt(raw, 10);
    if (Number.isInteger(parsed)) onSeatsChange(Math.min(SEAT_MAX, Math.max(SEAT_MIN, parsed)));
  };

  return (
    <>
      <span data-site-locale-skip="true" className="grid shrink-0 text-[16px] leading-[22px] font-medium text-text-secondary tabular-nums">
        {[10, 99, 100].map((n) => (
          <span key={n} aria-hidden className="invisible col-start-1 row-start-1">
            {`${n} users`}
          </span>
        ))}
        <span className="relative -mx-[6px] -my-[3px] inline-flex h-[28px] items-center self-center justify-self-start rounded-[8px] px-[6px] whitespace-pre ring-2 ring-transparent ring-inset transition-[background-color,box-shadow,color] duration-150 ease-out motion-reduce:transition-none hover:bg-background-tertiary-default hover:text-text-primary has-[:focus-visible]:ring-border-focus-ring col-start-1 row-start-1">
          {editing ? (
            <input
              type="text"
              inputMode="numeric"
              aria-label={homeString("Seats", locale)}
              value={draft}
              autoFocus
              onFocus={(event) => event.currentTarget.select()}
              onChange={(event) => setDraft(event.currentTarget.value)}
              onBlur={() => commit(draft)}
              onKeyDown={(event) => {
                if (event.key === "Enter") commit(draft);
                if (event.key === "Escape") setEditing(false);
              }}
              className="m-0 w-full appearance-none border-0 bg-transparent p-0 text-inherit whitespace-pre outline-none [font:inherit]"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft(String(seats));
                setEditing(true);
              }}
              className="m-0 cursor-text appearance-none border-0 bg-transparent p-0 text-inherit whitespace-pre outline-none [font:inherit] after:absolute after:inset-0 after:rounded-[8px] after:content-['']"
            >
              {`${seats} users`}
              <span className="sr-only">{`, ${homeString("Type the number of seats", locale)}`}</span>
            </button>
          )}
        </span>
      </span>
      <span className="relative h-[22px] min-w-0 flex-1">
        <input
          type="range"
          min={SEAT_MIN}
          max={SEAT_MAX}
          step={1}
          aria-label={homeString("Seats", locale)}
          aria-valuetext={valueText}
          value={seats}
          onChange={(event) => onSeatsChange(Number(event.currentTarget.value))}
          className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none bg-transparent opacity-0 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:border-0"
        />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-background-tertiary-default" />
        <span
          aria-hidden
          className="pointer-events-none absolute start-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-linear-to-r from-accent-500 to-accent-600 rtl:bg-linear-to-l"
          style={{ width: `calc(8px + (100% - 16px) * ${fraction})` }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border-button-default bg-control-indicator-background shadow-[0_2px_4px_rgb(0_0_0/0.10),inset_0_1px_0_rgb(255_255_255/0.8)] transition-[scale,border-color] duration-150 ease-out motion-reduce:transition-none peer-hover:scale-110 peer-hover:border-border-button-hover peer-active:scale-110 peer-active:border-accent-500 peer-focus-visible:ring-2 peer-focus-visible:ring-border-focus-ring peer-focus-visible:ring-offset-2 rtl:translate-x-1/2"
          style={{ insetInlineStart: `calc(8px + (100% - 16px) * ${fraction})` }}
        />
      </span>
    </>
  );
}

export function PricingTierCard({
  tier,
  display,
  locale,
}: {
  tier: Tier;
  display: PricingTierDisplay;
  locale: SiteLocale;
}) {
  const [seats, setSeats] = useState(SEAT_MIN);
  const hasSeats = tier.hasSeatSelector === true;
  const price = hasSeats ? priceForSeats(seats) : null;
  const badge =
    hasSeats && seats > SEAT_MIN
      ? homeString("{0}% volume discount", locale).replace("{0}", String(volumeDiscountPercent(price as number, seats)))
      : display.badge;
  const priceText = hasSeats ? `€${(price as number).toLocaleString("en-US")}` : display.price;
  const priceNote =
    hasSeats && seats > SEAT_MIN
      ? homeString("{0} per user", locale).replace("{0}", perUserPrice(price as number, seats))
      : display.priceNote;
  const TitleIcon = tier.titleIcon;
  // The seat-count blurb keeps the original's template ("Everything in
  // Pro, licensed for {0}.") so the bold "up to N developers" span lands
  // exactly where the original puts it.
  const blurbTemplate = homeString("Everything in Pro, licensed for {0}.", locale).split("{0}");

  return (
    <article
      className={cx(
        "flex flex-col gap-4 rounded-3xl border p-5 text-start",
        tier.featured
          ? "border-accent-500 bg-background-secondary-default"
          : "border-border-button-default bg-background-primary-default",
      )}
    >
      <div className="flex flex-col gap-1.5">
        <TitleIcon className="mb-1.5 size-6 text-foreground-icon-primary" aria-hidden />
        <h3 className="text-title-3-semibold text-text-primary">{display.name}</h3>
        {badge ? (
          <p className="w-fit rounded-full bg-accent-500 px-2.5 py-0.5 text-caption-1-semibold text-white">{badge}</p>
        ) : null}
        <p className="text-body-regular text-text-secondary">
          {hasSeats && seats > SEAT_MIN ? (
            <>
              {blurbTemplate[0]}
              <span className="font-semibold text-text-primary">
                {homeString("up to {0} developers", locale).replace("{0}", String(seats))}
              </span>
              {blurbTemplate[1] ?? ""}
            </>
          ) : (
            display.blurb
          )}
        </p>
      </div>
      {/* Price row, as on the original: struck-through launch price,
          current price, and the two qualifier lines beside it. */}
      <div className="flex items-center gap-3">
        <span dir="ltr" className="flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-text-primary">
          {display.priceWas ? (
            <span className="text-[24px] font-medium opacity-30 line-through">{display.priceWas}</span>
          ) : null}
          <span className="text-[36px] font-semibold">{priceText}</span>
        </span>
        <span className="flex min-w-0 flex-col text-[14px] leading-[20px] font-medium text-text-primary">
          <span className="whitespace-nowrap opacity-60">{priceNote}</span>
          <span className="opacity-35">{display.priceSubnote}</span>
        </span>
      </div>
      <ul className="flex flex-1 flex-col gap-2">
        {display.features.map((feature, featureIndex) => {
          const englishFeature = tier.features[featureIndex];
          if (hasSeats && featureIndex === 0) {
            const SeatIcon = FEATURE_ICONS[englishFeature];
            return (
              <li key={feature} className="flex items-center gap-[10px]">
                {SeatIcon === "pro-mark" ? (
                  <ProLogoMark scale={22 / 56} animated={false} className="shrink-0" />
                ) : SeatIcon ? (
                  <SeatIcon className="size-[22px] shrink-0 text-foreground-icon-tertiary" aria-hidden />
                ) : (
                  <RiCheckLine className="size-[22px] shrink-0 text-foreground-icon-tertiary" aria-hidden />
                )}
                <SeatSelector seats={seats} onSeatsChange={setSeats} locale={locale} />
              </li>
            );
          }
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
        leadingIcon={tier.ctaIcon}
      >
        {display.cta}
      </ButtonLink>
    </article>
  );
}
