"use client";

import { useState } from "react";
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cx } from "@/utils/cx";

import {
  OriginalChartHeader,
  OriginalChartShell,
  OriginalChartTiles,
  describeChartDelta,
  formatChartNumber,
  resolveChartTone,
  useChartRangeSelection,
} from "./card-shell";

/**
 * Combo Chart Card (replica) — rebuilt from the original homepage chunk
 * (boardui.com LandingChartPreview "combo"): Sessions bars + Conversion
 * line on independent axes, headline follows the hovered month, stat
 * tiles under the plot when `tiles` is set.
 */

export type ComboChartRow = { label: string; [key: string]: number | string };

export type ComboChartSeriesDef = {
  key: string;
  label: string;
  color?: string;
  activeColor?: string;
  format?: (value: number) => string;
  axisFormat?: (value: number) => string;
};

export type ComboChartRange = {
  id: string;
  label: string;
  data?: ComboChartRow[];
  headline?: number;
  delta?: number;
};

export type ComboChartCardProps = {
  title?: string;
  data?: ComboChartRow[];
  bar?: ComboChartSeriesDef;
  line?: ComboChartSeriesDef;
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: ComboChartRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  tiles?: boolean;
  headlineFrom?: "bar" | "line";
  caption?: (row: ComboChartRow | undefined) => string;
  className?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL: Record<string, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
};

const rows = (sessions: number[], rate: number[], offset = 0): ComboChartRow[] =>
  sessions.map((value, i) => ({ label: MONTHS[i + offset], sessions: value, rate: rate[i] }));

const YEAR = rows(
  [4200, 4800, 5600, 5200, 6400, 7100, 6800, 7600, 8400, 8100, 9200, 9800],
  [2.4, 2.6, 3.1, 2.9, 3.4, 3.8, 3.6, 4.1, 4.4, 4.2, 4.8, 5.2],
);

const DEFAULT_RANGES: ComboChartRange[] = [
  { id: "year", label: "This year", data: YEAR, delta: 0.094 },
  {
    id: "h2",
    label: "Last 6 months",
    data: rows([6800, 7600, 8400, 8100, 9200, 9800], [3.6, 4.1, 4.4, 4.2, 4.8, 5.2], 6),
    delta: 0.121,
  },
  {
    id: "prev",
    label: "Last year",
    data: rows(
      [3100, 3400, 3900, 3700, 4300, 4600, 4400, 5100, 5400, 5200, 5900, 6300],
      [1.9, 2.1, 2.4, 2.2, 2.7, 2.9, 2.8, 3.2, 3.3, 3.1, 3.6, 3.9],
    ),
    delta: -0.028,
  },
];

const compact = (value: number) =>
  value >= 1000 ? `${Math.round(value / 100) / 10}K`.replace(".0K", "K") : String(Math.round(value));
const percent = (value: number) => `${Math.round(10 * value) / 10}%`;

const DEFAULT_BAR: ComboChartSeriesDef = { key: "sessions", label: "Sessions", format: formatChartNumber };
const DEFAULT_LINE: ComboChartSeriesDef = {
  key: "rate",
  label: "Conversion",
  color: "var(--color-chart-6)",
  activeColor: "var(--color-chart-6-active)",
  format: percent,
};

function PulseDot({ cx, cy, color }: { cx?: number; cy?: number; color: string }) {
  if (cx === undefined || cy === undefined) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill={color} opacity={0.3}>
        <animate attributeName="r" values="5;13" dur="1.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.35;0" dur="1.4s" repeatCount="indefinite" />
      </circle>
      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill={color}
        stroke="var(--color-background-secondary-default)"
        strokeWidth={3}
      />
    </g>
  );
}

export function ComboChartCard(props: ComboChartCardProps) {
  const {
    title = "Sessions",
    data,
    headline,
    delta,
    range,
    ranges,
    defaultRange,
    onRangeChange,
    tiles = false,
    headlineFrom = "bar",
    caption,
    className,
  } = props;
  const bar = props.bar ?? DEFAULT_BAR;
  const line = props.line ?? DEFAULT_LINE;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const hasExplicitSource = ranges !== undefined || range !== undefined || data !== undefined;
  const resolvedRanges = ranges ?? (hasExplicitSource ? undefined : DEFAULT_RANGES);
  const { selected, selectedId, select } = useChartRangeSelection(resolvedRanges, defaultRange, onRangeChange);
  const chartData = selected?.data ?? data ?? YEAR;
  const resolvedHeadline = selected?.headline ?? headline;
  const resolvedDelta = selected?.delta ?? delta;

  const barTone = resolveChartTone(0, bar.color, bar.activeColor);
  const lineTone = resolveChartTone(1, line.color, line.activeColor);
  const barFormat = bar.format ?? formatChartNumber;
  const lineFormat = line.format ?? percent;

  const valueAt = (series: ComboChartSeriesDef, index: number) => Number(chartData[index]?.[series.key] ?? 0);
  const totalOf = (series: ComboChartSeriesDef) =>
    chartData.reduce((sum, _row, i) => sum + valueAt(series, i), 0);
  const averageOf = (series: ComboChartSeriesDef) =>
    chartData.length ? totalOf(series) / chartData.length : 0;

  const hovering = activeIndex !== null && activeIndex < chartData.length;
  const headlineSeries = headlineFrom === "line" ? line : bar;
  const otherSeries = headlineFrom === "line" ? bar : line;
  const headlineFormat = headlineSeries === bar ? barFormat : lineFormat;
  const otherFormat = otherSeries === bar ? barFormat : lineFormat;
  const restingHeadline = resolvedHeadline ?? (headlineSeries === bar ? totalOf(bar) : averageOf(line));
  const restingOther = otherSeries === bar ? totalOf(bar) : averageOf(line);
  const headlineValue = hovering ? valueAt(headlineSeries, activeIndex) : restingHeadline;
  const otherValue = hovering ? valueAt(otherSeries, activeIndex) : restingOther;
  const monthName = hovering
    ? (MONTHS_FULL[String(chartData[activeIndex].label)] ?? String(chartData[activeIndex].label))
    : title;
  const label = caption
    ? `${monthName} · ${caption(hovering ? chartData[activeIndex] : undefined)}`
    : `${monthName} · ${otherSeries.label} ${otherFormat(otherValue)}`;

  return (
    <OriginalChartShell className={cx(tiles && "h-auto", className)}>
      <OriginalChartHeader
        label={label}
        value={headlineValue}
        format={headlineFormat}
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
      <div className={tiles ? "h-[196px] w-full flex-none" : "min-h-0 w-full flex-1"}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
            barCategoryGap="22%"
            onMouseMove={(state) => {
              const index = Number(state?.activeTooltipIndex);
              setActiveIndex(state?.isTooltipActive && Number.isInteger(index) ? index : null);
            }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <CartesianGrid vertical={false} stroke="var(--color-chart-track)" strokeDasharray="4 4" />
            <YAxis
              yAxisId="bars"
              width={44}
              tickCount={4}
              tickFormatter={bar.axisFormat ?? compact}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <YAxis
              yAxisId="line"
              orientation="right"
              width={40}
              tickCount={4}
              tickFormatter={line.axisFormat ?? lineFormat}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval="preserveStartEnd"
              tick={{ fontSize: 13, fill: "var(--color-text-tertiary)" }}
            />
            <Tooltip content={() => null} cursor={false} isAnimationActive={false} />
            <Bar
              yAxisId="bars"
              dataKey={bar.key}
              name={bar.label}
              radius={[8, 8, 8, 8]}
              maxBarSize={34}
              activeBar={false}
              isAnimationActive
              animationDuration={450}
            >
              {chartData.map((row, i) => (
                <Cell
                  key={String(row.label)}
                  fill={i === activeIndex ? barTone.activeColor : barTone.color}
                  opacity={hovering && i !== activeIndex ? 0.3 : 1}
                  className="transition-opacity duration-200 ease-out"
                />
              ))}
            </Bar>
            <Line
              yAxisId="line"
              type="monotone"
              dataKey={line.key}
              stroke="var(--color-background-secondary-default)"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              dot={false}
              activeDot={false}
              legendType="none"
              isAnimationActive
              animationDuration={450}
            />
            <Line
              yAxisId="line"
              type="monotone"
              dataKey={line.key}
              name={line.label}
              stroke={lineTone.activeColor}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              dot={{
                r: 3,
                fill: lineTone.activeColor,
                stroke: "var(--color-background-secondary-default)",
                strokeWidth: 2,
              }}
              activeDot={<PulseDot color={lineTone.activeColor} />}
              isAnimationActive
              animationDuration={450}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      {tiles && (
        <OriginalChartTiles
          items={[
            {
              label: `${bar.label} · total`,
              value: barFormat(hovering ? valueAt(bar, activeIndex) : totalOf(bar)),
              color: barTone.color,
              activeColor: barTone.activeColor,
            },
            {
              label: `${line.label} · ${hovering ? "this month" : "average"}`,
              value: lineFormat(hovering ? valueAt(line, activeIndex) : averageOf(line)),
              color: lineTone.color,
              activeColor: lineTone.activeColor,
            },
          ]}
        />
      )}
    </OriginalChartShell>
  );
}
