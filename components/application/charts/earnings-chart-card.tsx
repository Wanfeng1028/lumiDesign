"use client";

import { useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Chip } from "@/components/base/badges/chip";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { useCountUp } from "@/hooks/use-count-up";
import { cx } from "@/utils/cx";

/**
 * Earnings Chart Card (replica) — rebuilt from the original homepage
 * chunk (boardui.com LandingChartPreview "earnings"): opens on Weekly
 * with the "Earned so far" $7,462 +14.8% headline, Weekly / Monthly /
 * Yearly segmented switch, rounded bars over a full-height track with
 * a hover outline ring. Totals are the original's headline figures
 * (they intentionally do not equal the sum of the bars).
 */

type Period = "weekly" | "monthly" | "yearly";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES: Record<string, string> = {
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

const rows = (values: number[]) => values.map((value, i) => ({ label: MONTHS[i], value }));

const PERIODS: Record<
  Period,
  { total: number; delta: string; deltaColor: "lime" | "rose" | "neutral"; data: { label: string; value: number }[] }
> = {
  weekly: {
    total: 7462,
    delta: "+14.8%",
    deltaColor: "lime",
    data: rows([3240, 7420, 9650, 7130, 3670, 2300, 3820, 5040, 6840, 4540, 11520, 8210]),
  },
  monthly: {
    total: 32180,
    delta: "+8.2%",
    deltaColor: "lime",
    data: rows([5200, 6100, 7300, 8900, 9600, 10800, 11200, 9800, 8600, 7400, 6900, 8100]),
  },
  yearly: {
    total: 389204,
    delta: "+21.4%",
    deltaColor: "lime",
    data: rows([4200, 4800, 5600, 6100, 6800, 7500, 8200, 8900, 9600, 10300, 11000, 11600]),
  },
};

const Y_TICKS = [0, 3000, 5000, 10000];
const formatY = (value: number) => (value === 0 ? "$0" : `$${value / 1000}K`);

export function EarningsChartCard({ className }: { className?: string }) {
  const [period, setPeriod] = useState<Period>("weekly");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const current = PERIODS[period];
  const hovering = activeIndex !== null && activeIndex < current.data.length;
  const headline = hovering ? current.data[activeIndex].value : current.total;
  const label = hovering ? MONTH_NAMES[current.data[activeIndex].label] : "Earned so far";
  const display = useCountUp(headline);

  return (
    <section
      className={cx(
        "flex h-[329px] w-full min-w-0 flex-col gap-6 rounded-2xl bg-background-secondary-default px-4 pt-4 pb-3 xl:w-[673px] xl:shrink-0",
        className,
      )}
    >
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:gap-0.5">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="w-full text-body-medium text-text-secondary">{label}</p>
          <div className="flex w-full items-center gap-2">
            <p
              key={`${period}:${activeIndex}`}
              className="animate-number-fade text-title-1-medium whitespace-nowrap text-text-primary tabular-nums"
            >
              ${display.toLocaleString("en-US")}
            </p>
            <Chip variant="bold" color={current.deltaColor} className={hovering ? "invisible" : undefined}>
              {current.delta}
            </Chip>
          </div>
        </div>
        <SegmentedControl
          aria-label="Earnings period"
          className="p-0 sm:p-1"
          selectedKeys={new Set([period])}
          onSelectionChange={(keys) => {
            const next = [...(keys as Set<string>)][0];
            if (next === "weekly" || next === "monthly" || next === "yearly") setPeriod(next);
          }}
        >
          <SegmentedControlItem id="weekly">Weekly</SegmentedControlItem>
          <SegmentedControlItem id="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem id="yearly">Yearly</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="min-h-0 w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={current.data}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
            barCategoryGap="18%"
            onMouseMove={(state) => {
              const index = Number(state?.activeTooltipIndex);
              setActiveIndex(state?.isTooltipActive && Number.isInteger(index) ? index : null);
            }}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <YAxis
              width={44}
              domain={[0, 12000]}
              ticks={Y_TICKS}
              tickFormatter={formatY}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              tick={{ fontSize: 13, fill: "var(--color-text-tertiary)" }}
            />
            <Tooltip cursor={false} content={() => null} isAnimationActive={false} />
            <Bar
              dataKey="value"
              fill="var(--color-chart-2)"
              radius={[10, 10, 10, 10]}
              maxBarSize={40}
              activeBar={false}
              isAnimationActive
              animationDuration={450}
              background={(props: { x?: number; y?: number; width?: number; height?: number; index?: number }) => {
                const { x = 0, y = 0, width = 0, height = 0, index } = props;
                return (
                  <g>
                    <rect x={x} y={y} width={width} height={height} rx={10} ry={10} fill="var(--color-chart-track)" />
                    <rect
                      className="transition-opacity duration-150 ease-out"
                      x={x - 3}
                      y={y - 3}
                      width={width + 6}
                      height={height + 6}
                      rx={13}
                      ry={13}
                      fill="none"
                      stroke="var(--color-chart-cursor)"
                      strokeWidth={2}
                      opacity={index === activeIndex ? 1 : 0}
                    />
                  </g>
                );
              }}
            >
              {current.data.map((d, i) => (
                <Cell key={d.label} fill={i === activeIndex ? "var(--color-chart-2-active)" : "var(--color-chart-2)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
