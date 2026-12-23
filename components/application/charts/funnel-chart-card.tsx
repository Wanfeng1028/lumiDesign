"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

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
 * Funnel Chart Card (replica) — rebuilt from the original chunk
 * (boardui.com FunnelChartCard): horizontal stage columns whose heights
 * taper into the next stage (curved or sharp), a percent pill centred on
 * each column, stat tiles underneath, headline follows the hovered stage.
 * Mono drops the per-stage hues for layered neutral pads.
 */

export type FunnelStage = {
  label: string;
  value: number;
  color?: string;
  activeColor?: string;
};

export type FunnelChartRange = {
  id: string;
  label: string;
  stages?: FunnelStage[];
  headline?: number;
  delta?: number;
};

export type FunnelChartCardProps = {
  shape?: "curved" | "sharp";
  mono?: boolean;
  title?: string;
  stages?: FunnelStage[];
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: FunnelChartRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  format?: (value: number) => string;
  className?: string;
};

const DEFAULT_STAGES: FunnelStage[] = [
  { label: "Link opened", value: 197 },
  { label: "Started", value: 110 },
  { label: "Completed", value: 77 },
  { label: "Converted", value: 38 },
];

const withValues = (values: number[]): FunnelStage[] =>
  DEFAULT_STAGES.map((stage, i) => ({ ...stage, value: values[i] }));

const DEFAULT_RANGES: FunnelChartRange[] = [
  { id: "7d", label: "Last 7 days", stages: DEFAULT_STAGES, delta: 0.052 },
  { id: "30d", label: "Last 30 days", stages: withValues([842, 463, 301, 152]), delta: 0.034 },
  { id: "90d", label: "Last 90 days", stages: withValues([2510, 1380, 902, 455]), delta: -0.018 },
];

const MONO_PADS = [
  { pad: 12, opacity: 0.1 },
  { pad: 6, opacity: 0.22 },
];

/** One stage column: height h0 at the left edge tapering to h1 at the right. */
function segmentPath(
  x0: number,
  x1: number,
  centerY: number,
  h0: number,
  h1: number,
  shape: "curved" | "sharp",
): string {
  const top0 = centerY - h0 / 2;
  const bottom0 = centerY + h0 / 2;
  const top1 = centerY - h1 / 2;
  const bottom1 = centerY + h1 / 2;
  if (shape === "sharp") {
    return `M${x0},${top0} L${x1},${top1} L${x1},${bottom1} L${x0},${bottom0} Z`;
  }
  const flat = x0 + (x1 - x0) * 0.42;
  const control = (flat + x1) / 2;
  return `M${x0},${top0} L${flat},${top0} C${control},${top0} ${control},${top1} ${x1},${top1} L${x1},${bottom1} C${control},${bottom1} ${control},${bottom0} ${flat},${bottom0} L${x0},${bottom0} Z`;
}

function useMeasuredSize() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, ...size };
}

export function FunnelChartCard(props: FunnelChartCardProps) {
  const {
    shape = "curved",
    mono = false,
    title = "Sign-up funnel",
    stages,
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
  const { ref, width, height } = useMeasuredSize();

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

  const count = chartStages.length;
  const columnWidth = count > 0 ? (width - 3 * (count - 1)) / count : 0;
  const centerY = height / 2;
  const maxHeight = Math.max(2, height - 24);
  const heightOf = (stageValue: number) => Math.max(2, (stageValue / topValue) * maxHeight);
  const columnX = (i: number) => {
    const x0 = i * (columnWidth + 3);
    return { x0, x1: x0 + columnWidth };
  };
  const opacityOf = (i: number) => (hovering && activeIndex !== i ? 0.3 : 1);

  return (
    <OriginalChartShell className={className}>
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
      <div ref={ref} className="relative min-h-0 w-full flex-1">
        {width > 0 && height > 0 && (
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="absolute inset-0 overflow-visible"
            onMouseLeave={() => setActiveIndex(null)}
          >
            {!mono &&
              chartStages.map((stage, i) => {
                const { x0, x1 } = columnX(i);
                return (
                  <rect
                    key={`backing-${stage.label}`}
                    x={x0}
                    y={centerY - 18}
                    width={x1 - x0}
                    height={36}
                    fill={tones[i].color}
                    fillOpacity={0.14}
                    opacity={opacityOf(i)}
                    className="cursor-default transition-opacity duration-200 ease-out"
                    onMouseEnter={() => setActiveIndex(i)}
                  />
                );
              })}
            {mono &&
              MONO_PADS.map(({ pad, opacity }) =>
                chartStages.map((stage, i) => {
                  const { x0, x1 } = columnX(i);
                  const h0 = heightOf(stage.value) + pad * 2;
                  const h1 = heightOf(chartStages[i + 1]?.value ?? stage.value) + pad * 2;
                  return (
                    <path
                      key={`pad-${pad}-${stage.label}`}
                      d={segmentPath(x0, x1, centerY, h0, h1, shape)}
                      fill={tones[i].color}
                      fillOpacity={opacity}
                      opacity={opacityOf(i)}
                      className="cursor-default transition-opacity duration-200 ease-out"
                      onMouseEnter={() => setActiveIndex(i)}
                    />
                  );
                }),
              )}
            {chartStages.map((stage, i) => {
              const { x0, x1 } = columnX(i);
              const h0 = heightOf(stage.value);
              const h1 = heightOf(chartStages[i + 1]?.value ?? stage.value);
              return (
                <path
                  key={stage.label}
                  d={segmentPath(x0, x1, centerY, h0, h1, shape)}
                  fill={activeIndex === i ? tones[i].activeColor : tones[i].color}
                  opacity={opacityOf(i)}
                  className="cursor-default transition-[fill,opacity] duration-200 ease-out"
                  onMouseEnter={() => setActiveIndex(i)}
                />
              );
            })}
            {chartStages.map((stage, i) => {
              const { x0, x1 } = columnX(i);
              const text = `${Math.round((stage.value / topValue) * 100)}%`;
              const pillWidth = 7.2 * text.length + 16;
              if (pillWidth > columnWidth + 3) return null;
              const centerX = (x0 + x1) / 2;
              return (
                <g
                  key={`pill-${stage.label}`}
                  opacity={opacityOf(i)}
                  className="cursor-default transition-opacity duration-200 ease-out"
                  onMouseEnter={() => setActiveIndex(i)}
                >
                  <rect
                    x={centerX - pillWidth / 2}
                    y={centerY - 10}
                    width={pillWidth}
                    height={20}
                    rx={10}
                    fill="var(--color-background-secondary-default)"
                  />
                  <text
                    x={centerX}
                    y={centerY}
                    dy={4}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={500}
                    fill="var(--color-text-primary)"
                    className="pointer-events-none tabular-nums"
                  >
                    {text}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>
      <div
        className="-mx-2 -mb-1 grid grid-cols-2 gap-2 sm:[grid-template-columns:repeat(var(--funnel-tiles),minmax(0,1fr))]"
        style={{ "--funnel-tiles": count } as CSSProperties}
      >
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
