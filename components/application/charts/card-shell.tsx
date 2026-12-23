"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { RiArrowDownSLine, RiCalendarLine, RiCheckLine } from "@remixicon/react";

import { Chip } from "@/components/base/badges/chip";
import {
  Dropdown,
  DropdownItem,
  DropdownPopover,
  DropdownTrigger,
} from "@/components/base/dropdown/dropdown";
import { useCountUp } from "@/hooks/use-count-up";
import { cx } from "@/utils/cx";

/**
 * Shared shell for the 17 Pro chart cards (replica).
 *
 * Every card is a rounded panel on the secondary surface with a title row
 * (title + subtitle on the left, controls on the right) and a body. Cards
 * are built only from free BoardUI components + Recharts / SVG + mock data.
 */

export function ChartCardShell({
  title,
  subtitle,
  actions,
  children,
  className,
  bodyClassName,
}: {
  /** Card title, shown in the header. */
  title: string;
  /** One-line description under the title. */
  subtitle?: string;
  /** Header controls (period switch, variant switch, ...). */
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cx(
        "flex min-w-0 flex-col gap-4 rounded-2xl bg-background-secondary-default p-4 sm:p-5",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-title-3-semibold text-text-primary">{title}</h3>
          {subtitle ? <p className="mt-0.5 text-body-2-regular text-text-secondary">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      <div className={cx("min-w-0", bodyClassName)}>{children}</div>
    </section>
  );
}

/** Headline row used by cards whose headline follows the hovered point. */
export function ChartHeadline({
  label,
  value,
  sub,
  right,
}: {
  label: string;
  value: string;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <p className="text-body-medium text-text-secondary">{label}</p>
        <p className="animate-number-fade text-title-1-medium whitespace-nowrap text-text-primary tabular-nums">
          {value}
        </p>
        {sub ? <p className="text-body-2-medium text-text-tertiary tabular-nums">{sub}</p> : null}
      </div>
      {right ? <div className="flex shrink-0 items-center gap-2 pb-1">{right}</div> : null}
    </div>
  );
}

/**
 * Original-site chart primitives (boardui.com shared chart module):
 * the h-[329px] secondary-surface shell, the headline header with the
 * period pill / dropdown, the centred legend and the stat tiles.
 * Radar / Radial / Area cards on the homepage render through these so
 * the "Visitors" cards match the original exactly.
 */

export const CHART_TONE_ORDER = [2, 6, 5, 3, 8, 7, 4, 1];

export const formatChartNumber = (value: number) => value.toLocaleString("en-US");

export function resolveChartTone(index: number, color?: string, activeColor?: string) {
  if (color) return { color, activeColor: activeColor ?? `color-mix(in srgb, ${color} 82%, black)` };
  const n = CHART_TONE_ORDER[index % CHART_TONE_ORDER.length];
  return { color: `var(--color-chart-${n})`, activeColor: `var(--color-chart-${n}-active)` };
}

/** Original mono / neutral ink: mid grey on light, near-white on dark. */
export const CHART_NEUTRAL_TONE = {
  color: "var(--color-chart-neutral)",
  activeColor: "color-mix(in srgb, var(--color-chart-neutral) 78%, black)",
};

export function describeChartDelta(delta: number): { label: string; color: "lime" | "rose" | "neutral" } {
  const pct = Math.round(1000 * Math.abs(delta)) / 10;
  if (pct === 0) return { label: "0.0%", color: "neutral" };
  return { label: `${delta > 0 ? "+" : "-"}${pct}%`, color: delta > 0 ? "lime" : "rose" };
}

export type ChartRangeOption = { id: string; label: string };

export function useChartRangeSelection<T extends ChartRangeOption>(
  ranges: T[] | undefined,
  defaultRange: string | undefined,
  onRangeChange: ((id: string) => void) | undefined,
) {
  const [selectedId, setSelectedId] = useState<string | undefined>(defaultRange);
  const selected = ranges?.find((range) => range.id === selectedId) ?? ranges?.[0];
  return {
    selected,
    selectedId: selected?.id,
    select: (id: string) => {
      setSelectedId(id);
      onRangeChange?.(id);
    },
  };
}

const RANGE_PILL_CLASS =
  "flex h-8 shrink-0 items-center gap-1.5 rounded-2lg border border-border-button-default bg-background-primary-default pe-2.5 ps-2 shadow-xs";

function RangeDropdown({
  ranges,
  value,
  onChange,
}: {
  ranges: ChartRangeOption[];
  value: string | undefined;
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = ranges.find((range) => range.id === value) ?? ranges[0];
  return (
    <Dropdown isOpen={open} onOpenChange={setOpen}>
      <DropdownTrigger
        aria-label="Change period"
        className={cx(
          RANGE_PILL_CLASS,
          "pe-1.5 transition-colors duration-150 ease-out hover:bg-background-primary-hover",
        )}
      >
        <RiCalendarLine className="size-4 shrink-0 text-text-secondary" aria-hidden />
        <span className="text-body-medium whitespace-nowrap text-text-primary">{current?.label}</span>
        <RiArrowDownSLine
          className={cx(
            "size-4 shrink-0 text-text-secondary transition-transform duration-200 ease-out",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </DropdownTrigger>
      <DropdownPopover aria-label="Period" placement="bottom end" className="w-[188px] p-2" dialogClassName="gap-1">
        {ranges.map((range) => {
          const selected = range.id === current?.id;
          return (
            <DropdownItem
              key={range.id}
              selected={selected}
              className="px-2 py-1.5"
              onSelect={() => {
                onChange(range.id);
                setOpen(false);
              }}
            >
              <span className="flex-1 text-body-medium">{range.label}</span>
              {selected && <RiCheckLine className="size-4 shrink-0 text-text-secondary" aria-hidden />}
            </DropdownItem>
          );
        })}
      </DropdownPopover>
    </Dropdown>
  );
}

/** Original chart-card shell: h-[329px], gap-4, px-4 pt-4 pb-3. */
export function OriginalChartShell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cx(
        "flex h-[329px] w-full min-w-0 flex-col gap-4 rounded-2xl bg-background-secondary-default px-4 pt-4 pb-3",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Original headline header: label, count-up value, delta chip, period control. */
export function OriginalChartHeader({
  label,
  value,
  format = formatChartNumber,
  delta,
  hovering = false,
  range,
  ranges,
  rangeId,
  onRangeChange,
  trailing,
}: {
  label: string;
  value?: number;
  format?: (value: number) => string;
  delta?: { label: string; color: "lime" | "rose" | "neutral" };
  hovering?: boolean;
  range?: string;
  ranges?: ChartRangeOption[];
  rangeId?: string;
  onRangeChange?: (id: string) => void;
  trailing?: ReactNode;
}) {
  const display = useCountUp(value ?? 0);
  return (
    <div className="flex w-full items-start justify-between gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="w-full truncate text-body-medium text-text-secondary">{label}</p>
        {value !== undefined && (
          <div className="flex w-full items-center gap-2">
            <p className="animate-number-fade text-title-1-medium whitespace-nowrap text-text-primary tabular-nums">
              {format(display)}
            </p>
            {delta && (
              <Chip variant="bold" color={delta.color} className={hovering ? "invisible" : undefined}>
                {delta.label}
              </Chip>
            )}
          </div>
        )}
      </div>
      {trailing}
      {ranges && ranges.length > 0 ? (
        <RangeDropdown ranges={ranges} value={rangeId} onChange={(id) => onRangeChange?.(id)} />
      ) : range ? (
        <div className={RANGE_PILL_CLASS}>
          <RiCalendarLine className="size-4 shrink-0 text-text-secondary" aria-hidden />
          <span className="text-body-medium whitespace-nowrap text-text-primary">{range}</span>
        </div>
      ) : null}
    </div>
  );
}

export type ChartLegendItem = { label: string; color: string; value?: string };

export function OriginalChartLegend({
  items,
  activeIndex = null,
  onActiveChange,
  className,
}: {
  items: ChartLegendItem[];
  activeIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
  className?: string;
}) {
  return (
    <div className={cx("flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1", className)}>
      {items.map((item, index) => (
        <div
          key={item.label}
          className={cx(
            "flex items-center gap-1.5 transition-opacity duration-200 ease-out",
            activeIndex !== null && activeIndex !== index && "opacity-50",
          )}
          onMouseEnter={onActiveChange ? () => onActiveChange(index) : undefined}
          onMouseLeave={onActiveChange ? () => onActiveChange(null) : undefined}
        >
          <span className="size-3 shrink-0 rounded-[4px]" style={{ backgroundColor: item.color }} />
          <span className="text-body-regular whitespace-nowrap text-text-secondary">{item.label}</span>
          {item.value !== undefined && (
            <span className="text-body-medium whitespace-nowrap text-text-primary tabular-nums">{item.value}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export type ChartTileItem = { label: string; color?: string; activeColor?: string; value: string };

export function OriginalChartTiles({
  items,
  activeIndex = null,
  onActiveChange,
  className,
}: {
  items: ChartTileItem[];
  activeIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
  className?: string;
}) {
  const remainder = items.length % 3;
  const odd = items.length % 2 === 1;
  const spanClass = (index: number) => {
    const lastRow = remainder > 0 && index >= items.length - remainder;
    const span = lastRow ? 6 / remainder : 2;
    return span === 2 ? "sm:col-span-2" : span === 3 ? "sm:col-span-3" : "sm:col-span-6";
  };
  return (
    <div className={cx("-mx-2 -mb-1 grid grid-cols-2 gap-2 sm:grid-cols-6", className)}>
      {items.map((item, index) => {
        const active = activeIndex === index;
        return (
          <div
            key={`${item.label}-${index}`}
            className={cx(
              "flex min-w-0 flex-col items-start gap-px rounded-2lg bg-background-inner-default px-2.5 py-2 transition-opacity duration-200 ease-out",
              odd && index === items.length - 1 ? "col-span-2" : "col-span-1",
              spanClass(index),
            )}
            style={{ opacity: activeIndex !== null && !active ? 0.4 : 1 }}
            onMouseEnter={onActiveChange ? () => onActiveChange(index) : undefined}
            onMouseLeave={onActiveChange ? () => onActiveChange(null) : undefined}
          >
            <div className="flex min-w-0 max-w-full items-center gap-1.5">
              {item.color && (
                <span
                  className="size-3 shrink-0 rounded-[4px] transition-colors duration-150 ease-out"
                  style={{ backgroundColor: active && item.activeColor ? item.activeColor : item.color }}
                />
              )}
              <span className="truncate text-body-regular text-text-secondary">{item.label}</span>
            </div>
            <span className="text-body-medium whitespace-nowrap text-text-primary tabular-nums">{item.value}</span>
          </div>
        );
      })}
    </div>
  );
}
