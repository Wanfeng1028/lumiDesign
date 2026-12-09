"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { PatientInfoCard } from "@/components/application/medical/patient-info-card";
import { ImportantAlertsCard, MARQUEE_ALERTS } from "@/components/application/medical/important-alerts-card";
import { WeekRangePill } from "@/components/application/medical/week-range-pill";
import { cx } from "@/utils/cx";
import {
  MINI_RINGS,
  MONTH_DAYS,
  MONTH_NAMES,
  MONTH_SHORT,
  SLEEP_ROWS,
  STEP_DAY_NAMES,
  STEP_WEEKS,
} from "./home-marquee-data";

/**
 * The widgets showcase marquee under the hero, verbatim from boardui.com's
 * homepage (2026-12-09): a 72s linear infinite track of 6 cards, duplicated
 * once (aria-hidden + inert) so the loop is seamless; reduced motion stops
 * it. Each card is 360×330 (desktop) inside a scaled wrapper (mobile shows
 * the same 330px card at 0.55 scale in a 198×182 frame).
 *
 * Cards 1 and 6 reuse the library's PatientInfoCard and
 * ImportantAlertsCard (the alerts card takes the July feed here). Cards
 * 2–5 are the template-style sections from the medical profile template —
 * no subtitles or footers, unlike the standalone library cards — with the
 * template's own data (see home-marquee-data.ts).
 */

function MarqueeCard({ delay, children }: { delay: string; children: ReactNode }) {
  return (
    <div
      className="landing-reveal mr-[11px] h-[182px] w-[198px] shrink-0 overflow-hidden [contain:layout_style_paint] sm:mr-5 sm:h-[330px] sm:w-[360px]"
      style={{ "--landing-reveal-delay": delay } as CSSProperties}
    >
      <div className="h-[330px] w-[360px] origin-top-left scale-[0.55] rtl:origin-top-right sm:scale-100">
        {children}
      </div>
    </div>
  );
}

const MARQUEE_SECTION =
  "flex h-full w-full min-w-0 flex-col gap-4 rounded-[20px] bg-background-secondary-default p-2.5";

/** Steps — 31,600 total, week switcher, teal bar chart. */
function MarqueeSteps() {
  const [weekIdx, setWeekIdx] = useState(0);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const week = STEP_WEEKS[weekIdx];
  const stepData = week.days.map((steps, i) => ({ day: STEP_DAY_NAMES[i], steps }));

  return (
    <section className={MARQUEE_SECTION}>
      <div className="flex w-full items-start justify-between gap-2 px-1.5 pt-1.5">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-body-medium text-text-secondary">Steps</p>
          <div className="flex items-baseline gap-1">
            <p className="animate-number-fade text-title-1-medium whitespace-nowrap text-text-primary tabular-nums">
              {week.total.toLocaleString("en-US")}
            </p>
            <span className="text-caption-1-medium whitespace-nowrap text-text-secondary">total steps</span>
          </div>
        </div>
        <WeekRangePill
          label={week.label}
          onPrev={() => setWeekIdx((i) => (i + STEP_WEEKS.length - 1) % STEP_WEEKS.length)}
          onNext={() => setWeekIdx((i) => (i + 1) % STEP_WEEKS.length)}
        />
      </div>
      <div className="-mx-[5.5px] min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stepData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barCategoryGap="30%">
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <YAxis
              width={36}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-text-tertiary)" }}
            />
            <Tooltip
              cursor={{ fill: "var(--color-background-tertiary-default)" }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <span className="rounded-lg bg-background-primary-default px-2.5 py-1.5 text-body-2-medium text-text-primary shadow-dropdown">
                    {payload[0].payload.day}: {(payload[0].value as number).toLocaleString("en-US")} steps
                  </span>
                ) : null
              }
            />
            <Bar
              dataKey="steps"
              radius={[4, 4, 0, 0]}
              onMouseEnter={(_, i) => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {stepData.map((_, i) => (
                <Cell
                  key={i}
                  fill={hoveredBar === i ? "var(--color-chart-2)" : "var(--color-chart-2-active)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

/** Sleep score — Excellent, 98, segmented ring + sub-scores. */
function MarqueeSleep() {
  const [weekIdx, setWeekIdx] = useState(0);
  const [sleepHover, setSleepHover] = useState<string | null>(null);
  const sleepWeeks = [STEP_WEEKS[0].label, STEP_WEEKS[1].label];

  return (
    <section className={MARQUEE_SECTION} style={{ "--sleep-in": "5px" } as CSSProperties}>
      <div className="flex w-full items-start justify-between gap-2 px-1.5 pt-1.5">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-body-medium text-text-secondary">Sleep score</p>
          <p className="text-title-1-medium whitespace-nowrap text-text-primary transition-[opacity,translate,filter] duration-300 ease-out starting:opacity-0 motion-safe:starting:translate-x-(--sleep-in) motion-safe:starting:blur-[2px]">
            Excellent
          </p>
        </div>
        <WeekRangePill
          label={sleepWeeks[weekIdx]}
          onPrev={() => setWeekIdx((i) => (i + sleepWeeks.length - 1) % sleepWeeks.length)}
          onNext={() => setWeekIdx((i) => (i + 1) % sleepWeeks.length)}
          nextDisabled={weekIdx === 0}
        />
      </div>
      <div className="relative -mt-2 h-[104px] w-full shrink-0">
        <svg viewBox="0 0 100 100" className="mx-auto h-[104px] w-[104px] -rotate-90" role="img" aria-label="Sleep score 98 out of 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-background-tertiary-default)" strokeWidth="9" />
          {SLEEP_ROWS.map((row, i) => {
            const before = SLEEP_ROWS.slice(0, i).reduce((s, r) => s + r.score, 0);
            const frac = row.score / 100;
            const offset = before / 100;
            return (
              <circle
                key={row.key}
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke={row.color}
                strokeWidth="9"
                strokeLinecap="butt"
                pathLength={100}
                strokeDasharray={`${frac * 100 - 1.5} ${100 - frac * 100 + 1.5}`}
                strokeDashoffset={-offset * 100}
                opacity={sleepHover === null || sleepHover === row.key ? 1 : 0.25}
                onMouseEnter={() => setSleepHover(row.key)}
                onMouseLeave={() => setSleepHover(null)}
                style={{ cursor: "pointer" }}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="animate-number-fade text-display-4-medium text-text-primary tabular-nums">98</span>
        </div>
      </div>
      <div className="flex w-full flex-1 flex-col rounded-2lg bg-background-inner-default ps-2.5">
        {SLEEP_ROWS.map((row, i) => (
          <div
            key={row.key}
            className={cx(
              "flex w-full flex-1 items-center justify-between py-2 pe-2.5",
              i < SLEEP_ROWS.length - 1 && "border-b border-separator-border-strong",
            )}
          >
            <div className="flex items-center gap-1.5">
              <span className="size-3 shrink-0 rounded-[4px]" style={{ backgroundColor: row.dot }} aria-hidden />
              <span className="text-body-regular whitespace-nowrap text-text-secondary transition-[opacity,translate,filter] duration-300 ease-out starting:opacity-0 motion-safe:starting:translate-x-(--sleep-in) motion-safe:starting:blur-[2px]">
                {row.label}: {row.value}
              </span>
            </div>
            <span className="text-body-medium whitespace-nowrap text-text-primary tabular-nums">
              {row.score}/{row.max}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function dayIndex(month: number, day: number) {
  let idx = 0;
  for (let m = 0; m < month; m++) idx += MONTH_DAYS[m];
  return idx + day - 1;
}

function MiniRing({ values, size = 28 }: { values: [number, number, number]; size?: number }) {
  const rings = [
    { r: 12, pct: values[0], stroke: "var(--color-chart-3-active)" },
    { r: 8.4, pct: values[1], stroke: "var(--color-chart-2)" },
    { r: 4.8, pct: values[2], stroke: "var(--color-chart-4)" },
  ];
  return (
    <svg viewBox="0 0 28 28" className="shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      {rings.map((ring) => {
        const c = 2 * Math.PI * ring.r;
        return (
          <g key={ring.r} transform="rotate(-90 14 14)">
            <circle cx="14" cy="14" r={ring.r} fill="none" stroke={ring.stroke} strokeWidth="2.2" opacity="0.16" />
            {ring.pct > 0 && (
              <circle
                cx="14"
                cy="14"
                r={ring.r}
                fill="none"
                stroke={ring.stroke}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={`${(ring.pct / 100) * c} ${c}`}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Most active days — 32,459 total steps, month switcher, 12 month rows of day rings. */
function MarqueeMostActiveDays() {
  const [focusMonth, setFocusMonth] = useState(0);
  const monthRowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToMonth = (m: number) => {
    setFocusMonth(m);
    monthRowRefs.current[m]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className={MARQUEE_SECTION}>
      <div className="flex w-full items-start justify-between gap-2 px-1.5 pt-1.5">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-body-medium text-text-secondary">Most active days</p>
          <div className="flex items-baseline gap-1">
            <p className="text-title-1-medium whitespace-nowrap text-text-primary tabular-nums">32,459</p>
            <span className="text-caption-1-medium whitespace-nowrap text-text-secondary">total steps</span>
          </div>
        </div>
        <WeekRangePill
          label={MONTH_NAMES[focusMonth]}
          onPrev={() => scrollToMonth((focusMonth + 11) % 12)}
          onNext={() => scrollToMonth((focusMonth + 1) % 12)}
          className="min-w-[128px]"
        />
      </div>
      <div className="min-h-0 w-full flex-1 overflow-hidden rounded-2lg bg-background-inner-default px-2.5">
        <div className="h-full w-full overflow-y-auto overscroll-contain">
          {MONTH_NAMES.map((name, m) => (
            <div
              key={name}
              ref={(el) => {
                monthRowRefs.current[m] = el;
              }}
              className="flex items-start gap-2 rounded-xl py-1"
            >
              <span className="w-9 shrink-0 ps-1 pt-2 text-title-3-medium text-text-primary">{MONTH_SHORT[m]}</span>
              <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto pb-1 [scrollbar-width:none]">
                {Array.from({ length: MONTH_DAYS[m] }, (_, d) => d + 1).map((day) => {
                  const idx = dayIndex(m, day);
                  const values = MINI_RINGS[idx] ?? [0, 0, 0];
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-label={`Activity for ${name} ${day}`}
                      className="flex h-[78px] w-[52px] shrink-0 cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2lg border-2 border-transparent p-2.5 outline-none transition-colors duration-150 ease hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus-ring"
                    >
                      <span className="text-body-medium whitespace-nowrap text-text-primary">{day}</span>
                      <MiniRing values={values} />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BigRing({ values }: { values: [number, number, number] }) {
  const rings = [
    { r: 82, pct: values[0], stroke: "var(--color-chart-3)", label: "Move" },
    { r: 58, pct: values[1], stroke: "var(--color-chart-2)", label: "Exercise" },
    { r: 34, pct: values[2], stroke: "var(--color-chart-4)", label: "Running" },
  ];
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-full max-h-[210px] w-full overflow-visible"
      role="img"
      aria-label="Move, exercise, and running activity progress"
    >
      {rings.map((ring) => (
        <g key={ring.r} transform="rotate(-90 100 100)">
          <circle cx="100" cy="100" r={ring.r} fill="none" stroke={ring.stroke} strokeWidth="18" opacity="0.16" />
          {ring.pct > 0 && (
            <circle
              cx="100"
              cy="100"
              r={ring.r}
              fill="none"
              stroke={ring.stroke}
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={`${ring.pct} ${100 - ring.pct}`}
              pathLength={100}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Activity — Move 1,592 kcal / Exercise 1h 45m / Running 5.2 km + the big ring. */
function MarqueeActivity() {
  const tiles = [
    { label: "Move", value: "1,592 kcal", color: "var(--color-chart-3)" },
    { label: "Exercise", value: "1h 45m", color: "var(--color-chart-2)" },
    { label: "Running", value: "5.2 km", color: "var(--color-chart-4)" },
  ];
  return (
    <section className={MARQUEE_SECTION}>
      <div className="flex w-full flex-col gap-[11px]">
        <p className="px-1.5 pt-1.5 text-body-medium text-text-secondary">Activity</p>
        <div className="flex h-[57px] w-full shrink-0 items-stretch gap-2">
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-1 flex-col items-start justify-end gap-px rounded-2lg bg-background-inner-default px-2.5 py-2 transition-opacity duration-200 ease-out"
            >
              <div className="flex items-center gap-1.5">
                <span className="size-3 shrink-0 rounded-[4px]" style={{ backgroundColor: tile.color }} aria-hidden />
                <span className="text-body-regular whitespace-nowrap text-text-secondary">{tile.label}</span>
              </div>
              <span className="text-body-medium whitespace-nowrap text-text-primary">{tile.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-h-0 w-full flex-1 items-center justify-center">
        <BigRing values={[82, 60, 75]} />
      </div>
    </section>
  );
}

const CARDS: { delay: string; node: ReactNode }[] = [
  { delay: "0.1s", node: <PatientInfoCard /> },
  { delay: "0.3s", node: <MarqueeSteps /> },
  { delay: "0.4s", node: <MarqueeSleep /> },
  { delay: "0.2s", node: <MarqueeMostActiveDays /> },
  { delay: "0.5s", node: <MarqueeActivity /> },
  { delay: "0s", node: <ImportantAlertsCard alerts={MARQUEE_ALERTS} /> },
];

export function HomeMarquee() {
  return (
    <div style={{ contentVisibility: "auto", containIntrinsicSize: "auto 340px" }}>
      <section aria-label="BoardUI widgets showcase" className="w-full overflow-x-clip">
        <div className="animate-landing-marquee flex w-max">
          <div className="flex">
            {CARDS.map((card, i) => (
              <MarqueeCard key={i} delay={card.delay}>
                {card.node}
              </MarqueeCard>
            ))}
          </div>
          <div aria-hidden="true" inert className="flex">
            {CARDS.map((card, i) => (
              <MarqueeCard key={i} delay={card.delay}>
                {card.node}
              </MarqueeCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
