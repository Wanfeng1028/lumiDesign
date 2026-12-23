"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Cell,
  LabelList,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useCountUp } from "@/hooks/use-count-up";
import { cx } from "@/utils/cx";

import {
  OriginalChartHeader,
  OriginalChartLegend,
  OriginalChartShell,
  OriginalChartTiles,
  describeChartDelta,
  formatChartNumber,
  resolveChartTone,
  useChartRangeSelection,
} from "./card-shell";

/**
 * Radial Chart Card (replica) — rebuilt from the original homepage
 * chunk (boardui.com LandingChartPreview "radial" / "speedometer"):
 * the "Visitors" labels card (browser rings with inside labels and
 * stat tiles) and the stacked half-gauge Speedometer (Desktop /
 * Mobile / Tablet / TV segments, centre share, stat tiles).
 */

export type RadialChartDatum = {
  label: string;
  value: number;
  color?: string;
  activeColor?: string;
};

export type RadialChartRange = {
  id: string;
  label: string;
  data?: RadialChartDatum[];
  max?: number;
  headline?: number;
  delta?: number;
};

export type RadialChartCardProps = {
  variant?: "rings" | "labels" | "grid" | "gauge" | "solid" | "stacked";
  title?: string;
  data?: RadialChartDatum[];
  max?: number;
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: RadialChartRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  format?: (value: number) => string;
  centerCaption?: string;
  tiles?: boolean;
  className?: string;
  /** @deprecated Homepage used to open the Speedometer this way; pass `variant` instead. */
  initialVariant?: "rings" | "labels" | "grid" | "gauge" | "half";
};

const BROWSERS: RadialChartDatum[] = [
  { label: "Other", value: 90 },
  { label: "Edge", value: 173 },
  { label: "Firefox", value: 187 },
  { label: "Safari", value: 200 },
  { label: "Chrome", value: 275 },
];

const browserRows = (values: number[]): RadialChartDatum[] =>
  BROWSERS.map((row, i) => ({ label: row.label, value: values[i] }));

const RING_RANGES: RadialChartRange[] = [
  { id: "7d", label: "Last 7 days", data: BROWSERS, delta: 0.052 },
  { id: "30d", label: "Last 30 days", data: browserRows([410, 520, 760, 690, 1120]), delta: 0.081 },
  { id: "90d", label: "Last 90 days", data: browserRows([1480, 1720, 1900, 2610, 3260]), delta: -0.024 },
];

const GAUGE_RANGES: RadialChartRange[] = [
  { id: "7d", label: "Last 7 days", data: [{ label: "Visitors", value: 1260 }], max: 2000, delta: 0.052 },
  { id: "30d", label: "Last 30 days", data: [{ label: "Visitors", value: 4820 }], max: 6000, delta: 0.081 },
  { id: "90d", label: "Last 90 days", data: [{ label: "Visitors", value: 12400 }], max: 15000, delta: -0.024 },
];

const STACKED_RANGES: RadialChartRange[] = [
  {
    id: "7d",
    label: "Last 7 days",
    data: [
      { label: "Desktop", value: 1260 },
      { label: "Mobile", value: 570 },
    ],
    delta: 0.052,
  },
  {
    id: "30d",
    label: "Last 30 days",
    data: [
      { label: "Desktop", value: 4820 },
      { label: "Mobile", value: 2410 },
    ],
    delta: 0.081,
  },
  {
    id: "90d",
    label: "Last 90 days",
    data: [
      { label: "Desktop", value: 12400 },
      { label: "Mobile", value: 7900 },
    ],
    delta: -0.024,
  },
];

function CenterShare({ percent, caption, stacked }: { percent: number; caption: string; stacked?: boolean }) {
  const display = useCountUp(percent);
  return (
    <div
      className={cx(
        "pointer-events-none absolute flex flex-col items-center justify-center",
        stacked ? "inset-x-0 top-0 h-[78%] justify-end pb-3" : "inset-0",
      )}
    >
      <span className="animate-number-fade text-display-4-medium text-text-primary tabular-nums">{display}%</span>
      <span className="animate-number-fade -mt-1 max-w-[120px] truncate text-caption-1-medium text-text-tertiary">
        {caption}
      </span>
    </div>
  );
}

export function RadialChartCard(props: RadialChartCardProps) {
  const {
    title = "Visitors",
    data,
    max,
    headline,
    delta,
    range,
    ranges,
    defaultRange,
    onRangeChange,
    format = formatChartNumber,
    centerCaption,
    tiles = false,
    className,
  } = props;
  const variant =
    props.variant ?? (props.initialVariant === "half" ? "stacked" : props.initialVariant) ?? "rings";
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isRings = variant === "rings" || variant === "labels" || variant === "grid";
  const isGauge = variant === "gauge" || variant === "solid";
  const isStacked = variant === "stacked";

  const plotRef = useRef<HTMLDivElement>(null);
  const [outerRadius, setOuterRadius] = useState(128);
  useEffect(() => {
    if (!isStacked) return;
    const el = plotRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setOuterRadius(Math.min(128, Math.max(48, Math.round(0.78 * entry.contentRect.height) - 6)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isStacked]);
  const innerRadius = Math.round((96 * outerRadius) / 128);

  const hasExplicitSource = ranges !== undefined || range !== undefined || data !== undefined;
  const resolvedRanges =
    ranges ?? (hasExplicitSource ? undefined : isRings ? RING_RANGES : isStacked ? STACKED_RANGES : GAUGE_RANGES);
  const { selected, selectedId, select } = useChartRangeSelection(resolvedRanges, defaultRange, onRangeChange);

  const rows: RadialChartDatum[] =
    selected?.data ?? data ?? (isRings ? BROWSERS : isStacked ? STACKED_RANGES[0].data! : GAUGE_RANGES[0].data!);
  const resolvedHeadline = selected?.headline ?? headline;
  const resolvedDelta = selected?.delta ?? delta;
  const tones = useMemo(
    () => rows.map((row, i) => resolveChartTone(i, row.color, row.activeColor)),
    [rows],
  );

  const values = rows.map((row) => row.value);
  const total = values.reduce((sum, value) => sum + value, 0);
  const largest = Math.max(1, ...values);
  const domainMax =
    selected?.max ?? max ?? (isRings ? Math.ceil(1.1 * largest) : isGauge && data === undefined ? 2000 : Math.max(1, total));

  const hovering = activeIndex !== null && activeIndex < rows.length;
  const headlineLabel = hovering ? rows[activeIndex].label : title;
  const headlineValue = hovering ? rows[activeIndex].value : resolvedHeadline ?? total;
  const shareOf = (value: number) => Math.round((value / Math.max(1, domainMax)) * 100);

  const chartRows = rows.map((row, i) => ({ ...row, fill: tones[i].color, index: i }));
  const stackedRows = useMemo(() => {
    const remainder = Math.max(0, domainMax - total);
    return [
      ...chartRows.map((row) => ({ label: row.label, value: row.value, fill: row.fill })),
      ...(remainder > 0 ? [{ label: "Remainder", value: remainder, fill: "transparent" }] : []),
    ];
    // chartRows identity changes every render; key on its inputs instead.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, tones, domainMax, total]);

  const center = isGauge
    ? { percent: shareOf(rows[0]?.value ?? 0), caption: centerCaption ?? "of goal" }
    : isStacked
      ? {
          percent: shareOf(rows[hovering ? activeIndex : 0]?.value ?? 0),
          caption: centerCaption ?? rows[hovering ? activeIndex : 0]?.label ?? "",
        }
      : null;

  return (
    <OriginalChartShell
      className={cx(tiles && "h-auto", isStacked && !tiles && "max-sm:h-auto max-sm:min-h-[329px]", className)}
    >
      <OriginalChartHeader
        label={headlineLabel}
        value={headlineValue}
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
        ref={plotRef}
        className={cx(
          "relative min-h-0 w-full flex-1",
          tiles && "h-[231px] flex-none",
          isStacked && !tiles && "max-sm:min-h-[180px]",
        )}
      >
        {isStacked ? (
          <>
            {/* Track arc behind the segments. */}
            <div className="absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[{ value: 1 }]}
                    dataKey="value"
                    cx="50%"
                    cy="78%"
                    innerRadius={76}
                    outerRadius={106}
                    startAngle={180}
                    endAngle={0}
                    cornerRadius={99}
                    fill="var(--color-background-tertiary-default)"
                    stroke="none"
                    isAnimationActive={false}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stackedRows}
                    dataKey="value"
                    nameKey="label"
                    cx="50%"
                    cy="78%"
                    innerRadius={76}
                    outerRadius={106}
                    startAngle={180}
                    endAngle={0}
                    paddingAngle={2}
                    cornerRadius={99}
                    stroke="none"
                    onMouseEnter={(_, index: number) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {stackedRows.map((row, index) => (
                      <Cell
                        key={row.label}
                        fill={row.fill}
                        fillOpacity={activeIndex === null || activeIndex === index ? 1 : 0.25}
                        className="cursor-pointer transition-opacity duration-200"
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={chartRows}
              innerRadius={variant === "labels" ? 26 : isGauge ? (variant === "solid" ? 72 : 88) : 44}
              outerRadius={isGauge ? 104 : 106}
              startAngle={90}
              endAngle={-270}
              barCategoryGap={variant === "labels" ? "14%" : "22%"}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              <PolarAngleAxis type="number" domain={[0, domainMax]} tick={false} axisLine={false} />
              {variant === "grid" && (
                <PolarGrid
                  gridType="circle"
                  stroke="var(--color-chart-cursor)"
                  strokeWidth={1}
                  polarAngles={[0, 45, 90, 135, 180, 225, 270, 315]}
                />
              )}
              {variant === "solid" && (
                <PolarGrid
                  gridType="circle"
                  radialLines={false}
                  stroke="none"
                  fill="var(--color-background-inner-default)"
                  polarRadius={[64]}
                />
              )}
              <RadialBar
                dataKey="value"
                cornerRadius={99}
                background={variant === "grid" ? false : { fill: "var(--color-chart-track)" }}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                isAnimationActive
                animationDuration={450}
              >
                {chartRows.map((row) => (
                  <Cell
                    key={row.label}
                    fill={activeIndex === row.index ? tones[row.index].activeColor : row.fill}
                    opacity={hovering && activeIndex !== row.index ? 0.25 : 1}
                    className="transition-[fill,opacity] duration-200 ease-out"
                  />
                ))}
                {variant === "labels" && (
                  <LabelList
                    dataKey="label"
                    position="insideStart"
                    fill="var(--color-background-secondary-default)"
                    fontSize={10}
                    fontWeight={500}
                    offset={10}
                    className="pointer-events-none"
                  />
                )}
              </RadialBar>
              <Tooltip content={() => null} cursor={false} isAnimationActive={false} />
            </RadialBarChart>
          </ResponsiveContainer>
        )}
        {center && <CenterShare percent={center.percent} caption={center.caption} stacked={isStacked} />}
      </div>
      {isStacked && !tiles && (
        <OriginalChartLegend
          items={chartRows.map((row, i) => ({ label: row.label, color: tones[i].color, value: format(row.value) }))}
          activeIndex={hovering ? activeIndex : null}
          onActiveChange={setActiveIndex}
          className="pb-1"
        />
      )}
      {tiles && (
        <OriginalChartTiles
          items={chartRows.map((row, i) => ({
            label: row.label,
            value: format(row.value),
            color: tones[i].color,
            activeColor: tones[i].activeColor,
          }))}
          activeIndex={hovering ? activeIndex : null}
          onActiveChange={setActiveIndex}
        />
      )}
    </OriginalChartShell>
  );
}
