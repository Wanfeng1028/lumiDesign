"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  RiBuildingLine,
  RiEyeLine,
  RiPulseLine,
  RiTeamLine,
  RiUserAddLine,
  RiVipCrownLine,
} from "@remixicon/react";

import { cx } from "@/utils/cx";

import {
  CHART_NEUTRAL_TONE,
  OriginalChartHeader,
  OriginalChartShell,
  describeChartDelta,
  formatChartNumber,
  resolveChartTone,
  useChartRangeSelection,
} from "./card-shell";

/**
 * Stage Bars Card (replica) — rebuilt from the original chunk
 * (boardui.com StageBarsCard): the funnel as a list, one rounded pill
 * per stage over the chart track, name left, value and share right,
 * widths animate in on mount, stat tiles underneath (three per row).
 */

export type StageBarStage = {
  label: string;
  value: number;
  color?: string;
  activeColor?: string;
  icon?: ReactNode;
};

export type StageBarsRange = {
  id: string;
  label: string;
  stages?: StageBarStage[];
  headline?: number;
  delta?: number;
};

export type StageBarsCardProps = {
  title?: string;
  stages?: StageBarStage[];
  mono?: boolean;
  showIcons?: boolean;
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: StageBarsRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  format?: (value: number) => string;
  className?: string;
};

const ICON_CLASS = "size-3.5 shrink-0 text-neutral-950";

const DEFAULT_STAGES: StageBarStage[] = [
  { label: "Visits", value: 4820, icon: <RiEyeLine className={ICON_CLASS} aria-hidden /> },
  { label: "Sign-up", value: 3260, icon: <RiUserAddLine className={ICON_CLASS} aria-hidden /> },
  { label: "Active", value: 2010, icon: <RiPulseLine className={ICON_CLASS} aria-hidden /> },
  { label: "Pro", value: 1160, icon: <RiVipCrownLine className={ICON_CLASS} aria-hidden /> },
  { label: "Team", value: 540, icon: <RiTeamLine className={ICON_CLASS} aria-hidden /> },
  { label: "Enterprise", value: 180, icon: <RiBuildingLine className={ICON_CLASS} aria-hidden /> },
];

const withValues = (values: number[]): StageBarStage[] =>
  DEFAULT_STAGES.map((stage, i) => ({ ...stage, value: values[i] }));

const DEFAULT_RANGES: StageBarsRange[] = [
  { id: "7d", label: "Last 7 days", stages: withValues([1180, 790, 460, 250, 120, 40]), delta: 0.024 },
  { id: "30d", label: "Last 30 days", stages: DEFAULT_STAGES, delta: 0.061 },
  {
    id: "90d",
    label: "Last 90 days",
    stages: withValues([13900, 9410, 5720, 3300, 1520, 510]),
    delta: -0.012,
  },
];

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, []);
  return mounted;
}

export function StageBarsCard(props: StageBarsCardProps) {
  const {
    title = "Pipeline",
    stages,
    mono = false,
    showIcons = true,
    headline,
    delta,
    range,
    ranges,
    defaultRange,
    onRangeChange,
    format = formatChartNumber,
    className,
  } = props;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const mounted = useMounted();

  const hasExplicitSource = ranges !== undefined || range !== undefined || stages !== undefined;
  const resolvedRanges = ranges ?? (hasExplicitSource ? undefined : DEFAULT_RANGES);
  const { selected, selectedId, select } = useChartRangeSelection(resolvedRanges, defaultRange, onRangeChange);
  const chartStages = selected?.stages ?? stages ?? DEFAULT_STAGES;
  const resolvedHeadline = selected?.headline ?? headline;
  const resolvedDelta = selected?.delta ?? delta;

  const tones = chartStages.map((stage, i) =>
    mono ? CHART_NEUTRAL_TONE : resolveChartTone(i, stage.color, stage.activeColor),
  );
  const topValue = Math.max(1, chartStages[0]?.value ?? 1);
  const hovering = activeIndex !== null && activeIndex < chartStages.length;
  const label = hovering ? chartStages[activeIndex].label : title;
  const value = hovering ? chartStages[activeIndex].value : (resolvedHeadline ?? chartStages[0]?.value ?? 0);
  const fade = "transition-opacity duration-200 ease-out";

  return (
    <OriginalChartShell className={cx("h-auto", className)}>
      <OriginalChartHeader
        label={label}
        value={value}
        format={format}
        delta={resolvedDelta !== undefined ? describeChartDelta(resolvedDelta) : undefined}
        hovering={hovering}
        range={range}
        ranges={resolvedRanges}
        rangeId={selectedId}
        onRangeChange={(id) => {
          setActiveIndex(null);
          select(id);
        }}
      />
      <div
        className="grid min-h-0 w-full flex-1 content-center items-center gap-x-3 gap-y-3 py-2"
        style={{
          gridTemplateColumns: "auto minmax(0, 1fr) auto",
          gridTemplateRows: `repeat(${Math.max(1, chartStages.length)}, auto)`,
        }}
      >
        {chartStages.map((stage, i) => {
          const active = activeIndex === i;
          const dimmed = hovering && !active;
          const share = Math.round((stage.value / topValue) * 100);
          return (
            <div
              key={stage.label}
              className="contents"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <span
                className={cx("text-end text-body-regular whitespace-nowrap text-text-secondary", fade)}
                style={{ opacity: dimmed ? 0.35 : 1 }}
              >
                {stage.label}
              </span>
              <div
                className={cx("relative h-5 min-w-0 overflow-hidden rounded-full bg-chart-track", fade)}
                style={{ opacity: dimmed ? 0.35 : 1 }}
              >
                <div
                  className="absolute inset-y-0 start-0 rounded-full transition-[width,background-color] duration-500 ease-out"
                  style={{
                    width: mounted ? `${Math.max(2, (stage.value / topValue) * 100)}%` : 0,
                    backgroundColor: active ? tones[i].activeColor : tones[i].color,
                  }}
                />
                {showIcons && stage.icon && (
                  <span className="pointer-events-none absolute inset-y-0 start-1 flex items-center">
                    {stage.icon}
                  </span>
                )}
              </div>
              <span
                className={cx("flex items-baseline justify-end gap-1.5 whitespace-nowrap", fade)}
                style={{ opacity: dimmed ? 0.35 : 1 }}
              >
                <span className="text-body-medium text-text-primary tabular-nums">{format(stage.value)}</span>
                <span className="text-caption-1-medium text-text-tertiary tabular-nums">{share}%</span>
              </span>
            </div>
          );
        })}
      </div>
      <div className="-mx-2 -mb-1 grid grid-cols-3 gap-2">
        {chartStages.map((stage, i) => {
          const active = activeIndex === i;
          return (
            <div
              key={stage.label}
              className="flex min-w-0 flex-col items-start gap-px rounded-2lg bg-background-inner-default px-2.5 py-2 transition-opacity duration-200 ease-out"
              style={{ opacity: hovering && !active ? 0.5 : 1 }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex min-w-0 max-w-full items-center gap-1.5">
                {!mono && (
                  <span
                    className="size-3 shrink-0 rounded-[4px] transition-colors duration-150 ease-out"
                    style={{ backgroundColor: active ? tones[i].activeColor : tones[i].color }}
                  />
                )}
                <span className="truncate text-body-regular text-text-secondary">{stage.label}</span>
              </div>
              <span className="text-body-medium whitespace-nowrap text-text-primary tabular-nums">
                {format(stage.value)}
              </span>
            </div>
          );
        })}
      </div>
    </OriginalChartShell>
  );
}
