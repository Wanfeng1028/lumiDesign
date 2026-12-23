"use client";

import { useState } from "react";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";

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
 * Radar Chart Card (replica) — rebuilt from the original homepage
 * chunk (boardui.com LandingChartPreview "radar" / "radarComparison"):
 * "Visitors" headline over Jan–Jun desktop data with H1 / H2 / 2024
 * period ranges, stat tiles under the plot, and the comparison card's
 * outline-only Desktop + Mobile series with an overlay legend.
 */

export type RadarChartRow = { label: string; [key: string]: number | string };

export type RadarChartSeriesDef = {
  key: string;
  label: string;
  color?: string;
  activeColor?: string;
};

export type RadarChartRange = {
  id: string;
  label: string;
  data?: RadarChartRow[];
  series?: RadarChartSeriesDef[];
  max?: number;
  headline?: number;
  delta?: number;
};

export type RadarChartCardProps = {
  variant?: "filled" | "lines" | "dots" | "score";
  title?: string;
  data?: RadarChartRow[];
  series?: RadarChartSeriesDef[];
  max?: number;
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: RadarChartRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  format?: (value: number) => string;
  alertBelow?: number;
  scoreCaption?: string | ((average: number) => string);
  tiles?: boolean;
  legend?: "bottom" | "overlay" | "top";
  radiusScale?: number;
  plotOffsetY?: number;
  className?: string;
  /** @deprecated Homepage used to open the comparison card this way; pass `variant` instead. */
  initialVariant?: "filled" | "dashed" | "lines" | "score";
};

const H1_DATA: RadarChartRow[] = [
  { label: "January", desktop: 186, mobile: 80 },
  { label: "February", desktop: 305, mobile: 200 },
  { label: "March", desktop: 237, mobile: 120 },
  { label: "April", desktop: 273, mobile: 190 },
  { label: "May", desktop: 209, mobile: 130 },
  { label: "June", desktop: 214, mobile: 140 },
];

const H2_DATA: RadarChartRow[] = [
  { label: "July", desktop: 244, mobile: 160 },
  { label: "August", desktop: 198, mobile: 122 },
  { label: "September", desktop: 286, mobile: 190 },
  { label: "October", desktop: 312, mobile: 210 },
  { label: "November", desktop: 262, mobile: 175 },
  { label: "December", desktop: 331, mobile: 240 },
];

const SCORE_DATA: RadarChartRow[] = [
  { label: "Focus", score: 100 },
  { label: "Consistency", score: 9 },
  { label: "Target", score: 100 },
  { label: "Balance", score: 100 },
  { label: "Deep work", score: 97 },
];

const DEMO_RANGES: RadarChartRange[] = [
  { id: "h1", label: "H1 2024", data: H1_DATA, delta: 0.052 },
  { id: "h2", label: "H2 2024", data: H2_DATA, delta: 0.081 },
  {
    id: "year",
    label: "2024",
    data: [...H1_DATA, ...H2_DATA].map((row) => ({ ...row, label: String(row.label).slice(0, 3) })),
    delta: 0.067,
  },
];

const SCORE_RANGES: RadarChartRange[] = [
  { id: "this-week", label: "This week", data: SCORE_DATA },
  {
    id: "last-week",
    label: "Last week",
    data: [
      { label: "Focus", score: 82 },
      { label: "Consistency", score: 64 },
      { label: "Target", score: 90 },
      { label: "Balance", score: 71 },
      { label: "Deep work", score: 88 },
    ],
  },
  {
    id: "this-month",
    label: "This month",
    data: [
      { label: "Focus", score: 91 },
      { label: "Consistency", score: 48 },
      { label: "Target", score: 96 },
      { label: "Balance", score: 84 },
      { label: "Deep work", score: 93 },
    ],
  },
];

function ActiveDot({ cx: x, cy: y, color }: { cx?: number; cy?: number; color: string }) {
  if (x === undefined || y === undefined) return null;
  return (
    <g>
      <circle cx={x} cy={y} r={5} fill={color} opacity={0.3}>
        <animate attributeName="r" values="5;13" dur="1.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.35;0" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <circle cx={x} cy={y} r={5} fill={color} stroke="var(--color-background-secondary-default)" strokeWidth={3} />
    </g>
  );
}

export function RadarChartCard(props: RadarChartCardProps) {
  const {
    title,
    data,
    series,
    max,
    headline,
    delta,
    range,
    ranges,
    defaultRange,
    onRangeChange,
    format = formatChartNumber,
    alertBelow,
    scoreCaption,
    tiles = false,
    legend = "bottom",
    radiusScale = 1,
    plotOffsetY = 0,
    className,
  } = props;
  const variant = props.variant ?? (props.initialVariant === "dashed" ? "filled" : props.initialVariant) ?? "filled";
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isScore = variant === "score";
  const hasExplicitSource = ranges !== undefined || range !== undefined || data !== undefined;
  const resolvedRanges = ranges ?? (hasExplicitSource ? undefined : isScore ? SCORE_RANGES : DEMO_RANGES);
  const { selected, selectedId, select } = useChartRangeSelection(resolvedRanges, defaultRange, onRangeChange);

  const rows = selected?.data ?? data ?? (isScore ? SCORE_DATA : H1_DATA);
  const resolvedSeries: RadarChartSeriesDef[] =
    selected?.series ?? series ?? (isScore ? [{ key: "score", label: "Score" }] : [{ key: "desktop", label: "Desktop" }]);
  const resolvedMax = selected?.max ?? max;
  const resolvedHeadline = selected?.headline ?? headline;
  const resolvedDelta = selected?.delta ?? delta;
  const tones = resolvedSeries.map((s, i) => resolveChartTone(i, s.color, s.activeColor));

  const valueAt = (key: string, index: number) => Number(rows[index]?.[key] ?? 0);
  const totalOf = (key: string) => rows.reduce((sum, row) => sum + Number(row[key] ?? 0), 0);
  const hovering = activeIndex !== null && activeIndex < rows.length;
  const primary = resolvedSeries[0];
  const domainMax =
    resolvedMax ??
    (isScore
      ? 100
      : Math.max(1, ...resolvedSeries.flatMap((s) => rows.map((row) => Number(row[s.key] ?? 0)))));
  const headlineValue = hovering ? valueAt(primary.key, activeIndex) : resolvedHeadline ?? totalOf(primary.key);
  const headlineLabel = hovering ? String(rows[activeIndex].label) : title ?? (isScore ? "Weekly score" : "Visitors");
  const average = Math.round(totalOf(primary.key) / Math.max(1, rows.length));
  const caption =
    typeof scoreCaption === "function"
      ? scoreCaption(average)
      : scoreCaption ??
        (average >= 90 ? "Excellent" : average >= 75 ? "Strong" : average >= 50 ? "Fair" : "Needs work");

  const legendItems =
    resolvedSeries.length > 1
      ? resolvedSeries.map((s, i) => ({
          label: s.label,
          color: tones[i].color,
          value: format(hovering ? valueAt(s.key, activeIndex) : totalOf(s.key)),
        }))
      : null;

  const outerRadius = `${Math.round((isScore ? 62 : legend === "overlay" && legendItems ? 66 : 74) * radiusScale)}%`;

  return (
    <OriginalChartShell className={cx(tiles && "h-auto", className)}>
      <OriginalChartHeader
        label={headlineLabel}
        value={isScore ? undefined : headlineValue}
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
        trailing={
          legendItems && legend === "top" ? (
            <OriginalChartLegend items={legendItems} className="h-8 w-auto shrink-0 justify-end gap-x-3" />
          ) : undefined
        }
      />
      <div className={cx("relative min-h-0 w-full flex-1", tiles && "h-[231px] flex-none")}>
        <div className="absolute inset-0" style={plotOffsetY ? { transform: `translateY(${plotOffsetY}px)` } : undefined}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              data={rows}
              cy={legend === "overlay" && legendItems ? "44%" : "50%"}
              outerRadius={outerRadius}
              margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
              className="[&_svg]:overflow-visible"
              onMouseMove={(state) => {
                const index = Number(state?.activeTooltipIndex);
                setActiveIndex(state?.isTooltipActive && Number.isInteger(index) ? index : null);
              }}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <PolarGrid stroke="var(--color-chart-cursor)" strokeWidth={1} />
              <PolarAngleAxis
                dataKey="label"
                tick={(props) => {
                  const tickProps = props as {
                    x?: number;
                    y?: number;
                    textAnchor?: string;
                    payload?: { value?: string; index?: number; coordinate?: number };
                    index?: number;
                  };
                  const x = Number(tickProps.x);
                  const y = Number(tickProps.y);
                  const index = tickProps.payload?.index ?? tickProps.index ?? 0;
                  const text = String(tickProps.payload?.value ?? "");
                  const isActive = index === activeIndex;
                  const anchor = (tickProps.textAnchor ?? "middle") as "start" | "middle" | "end";
                  if (!isScore) {
                    return (
                      <text
                        x={x}
                        y={y}
                        dy={4}
                        textAnchor={anchor}
                        fontSize={12}
                        fontWeight={500}
                        fill={isActive ? "var(--color-text-primary)" : "var(--color-text-tertiary)"}
                        className="transition-[fill] duration-150 ease-out"
                      >
                        {text}
                      </text>
                    );
                  }
                  const sin = Math.sin(((tickProps.payload?.coordinate ?? 90) * Math.PI) / 180);
                  const dy = sin > 0.3 ? -22 : sin < -0.3 ? 12 : -6;
                  const value = valueAt(primary.key, index);
                  const alert = alertBelow !== undefined && value < alertBelow;
                  return (
                    <g>
                      <text
                        x={x}
                        y={y}
                        dy={dy}
                        textAnchor={anchor}
                        fontSize={11}
                        fontWeight={500}
                        letterSpacing="0.02em"
                        fill={isActive ? "var(--color-text-primary)" : "var(--color-text-tertiary)"}
                        className="transition-[fill] duration-150 ease-out"
                      >
                        {text}
                      </text>
                      <text
                        x={x}
                        y={y}
                        dy={dy + 17}
                        textAnchor={anchor}
                        fontSize={16}
                        fontWeight={500}
                        fill={alert ? "var(--color-status-rose-text)" : "var(--color-text-primary)"}
                        className="tabular-nums"
                      >
                        {format(value)}
                      </text>
                    </g>
                  );
                }}
                tickLine={false}
              />
              <PolarRadiusAxis domain={[0, domainMax]} tick={false} axisLine={false} />
              <Tooltip content={() => null} cursor={false} isAnimationActive={false} />
              {resolvedSeries.map((s, i) => {
                const filled = variant !== "lines";
                const dotted = variant === "dots" || isScore;
                return (
                  <Radar
                    key={s.key}
                    name={s.label}
                    dataKey={s.key}
                    stroke={tones[i].activeColor}
                    strokeWidth={2}
                    strokeLinejoin="round"
                    fill={filled ? tones[i].color : "none"}
                    fillOpacity={filled ? 0.28 : 0}
                    dot={
                      dotted
                        ? {
                            r: 3.5,
                            fill: tones[i].activeColor,
                            fillOpacity: 1,
                            stroke: "var(--color-background-secondary-default)",
                            strokeWidth: 2,
                          }
                        : false
                    }
                    activeDot={<ActiveDot color={tones[i].activeColor} />}
                    isAnimationActive
                    animationDuration={450}
                  />
                );
              })}
            </RadarChart>
          </ResponsiveContainer>
        </div>
        {isScore && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex size-[84px] flex-col items-center justify-center rounded-full bg-background-inner-default shadow-card backdrop-blur-[2px]">
              <span className="text-title-1-medium leading-none text-text-primary tabular-nums">{format(average)}</span>
              <span className="mt-1 max-w-[72px] truncate text-caption-1-medium text-text-tertiary">{caption}</span>
            </div>
          </div>
        )}
        {legendItems && legend === "overlay" && (
          <OriginalChartLegend items={legendItems} className="absolute inset-x-0 bottom-0" />
        )}
      </div>
      {legendItems && legend === "bottom" && (
        <OriginalChartLegend items={legendItems} className={tiles ? undefined : "pb-1"} />
      )}
      {tiles && (
        <OriginalChartTiles
          items={rows.map((row, i) => ({ label: String(row.label), value: format(valueAt(primary.key, i)) }))}
          activeIndex={hovering ? activeIndex : null}
          onActiveChange={setActiveIndex}
        />
      )}
    </OriginalChartShell>
  );
}
