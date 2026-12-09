"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { parseDate } from "@internationalized/date";
import { cx } from "@/utils/cx";

import { Button } from "@/components/base/buttons/button";
import { ButtonGroup, ButtonGroupItem } from "@/components/base/buttons/button-group";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Switch } from "@/components/base/switch/switch";
import { Avatar } from "@/components/base/avatar/avatar";
import { Chip } from "@/components/base/badges/chip";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { DateRangeCalendar } from "@/components/base/date-picker/date-calendar";
import { FileUpload } from "@/components/base/file-upload/file-upload";
import { DataTableExample } from "@/components/application/data-table/data-table";
import { DashboardSidebar } from "@/components/application/dashboard/dashboard-sidebar";
import { AuthCard } from "@/components/application/auth/auth-card";
import { ModelMenu } from "@/components/application/pro/model-menu";
import { DASHBOARD_HEATMAP } from "./home-collage-data";

/**
 * The second showcase row under the hero, verbatim from boardui.com's
 * homepage (2026-12-09): a 1828×944 stage, centred and scaled to 50%
 * below sm (500px tall) and 100% at sm+ (944px tall). Three absolute
 * columns: calendar + buttons + file upload (left), data table +
 * contributions (middle), sidebar + a 626×944 stack of seven small cards
 * (right). Each piece fades in with its --landing-reveal-delay.
 *
 * The "1 step left" checklist shows the settled state: the original's
 * SSR HTML says "5 steps left", but the four items check themselves on
 * mount and the visible state is "1 step left". The contributions
 * heatmap is the dashboard template's own 958-total data (see
 * home-collage-data.ts), not the ContributionsCard's 773-total mock.
 */

function Reveal({ delay, className, children }: { delay: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cx("landing-reveal", className)} style={{ "--landing-reveal-delay": delay } as CSSProperties}>
      {children}
    </div>
  );
}

/** Booking calendar: a single-month range calendar + Cancel/Apply. */
function CollageCalendar() {
  return (
    <div className="w-[342px] rounded-3xl bg-background-secondary-default p-2">
      <DateRangeCalendar
        visibleMonths={1}
        aria-label="Booking dates, August 2026"
        defaultValue={{ start: parseDate("2026-08-10"), end: parseDate("2026-08-16") }}
      />
      <div className="flex items-center justify-end gap-2.5 px-2 pt-3 pb-2">
        <Button variant="secondary" size="medium">
          Cancel
        </Button>
        <Button variant="primary" size="medium">
          Apply
        </Button>
      </div>
    </div>
  );
}

/** "1 step left" checklist — the settled state (4 of 5 checked). */
function CollageChecklist() {
  const [checked, setChecked] = useState<boolean[]>([true, true, true, true, false]);
  const items = [
    "Read project files",
    "Update and install light mode tokens",
    "Implement dark mode tokens",
    "Add reusable registered theme toggle",
    "Run registry, lint and production build",
  ];
  const left = items.length - checked.filter(Boolean).length;
  return (
    <div className="relative w-[341px] max-w-full overflow-hidden rounded-2xl border border-border-button-default bg-background-primary-default p-4 shadow-xs">
      <p className="text-body-medium text-text-primary">
        {left} step{left === 1 ? "" : "s"} left
      </p>
      <div className="mt-3 flex flex-col gap-2.5">
        {items.map((item, i) => (
          <Checkbox
            key={item}
            isSelected={checked[i]}
            onChange={(v) => setChecked((c) => c.map((x, j) => (j === i ? v : x)))}
          >
            <span className="text-body-regular text-text-primary">{item}</span>
          </Checkbox>
        ))}
      </div>
    </div>
  );
}

/** "Users with access" — three members + Add user + Manage. */
function CollageUsers() {
  const users = [
    { initials: "M", name: "Mertcan Esmergul" },
    { initials: "S", name: "Steven Raule" },
    { initials: "L", name: "Lauren Proso" },
  ];
  return (
    <div className="flex w-[265px] flex-col gap-3 rounded-2xl border border-border-button-default bg-background-primary-default p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-body-medium text-text-primary">Users with access</p>
        <button
          type="button"
          className="cursor-pointer text-body-medium text-text-secondary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          Manage
        </button>
      </div>
      <div className="flex flex-col gap-2.5">
        {users.map((user) => (
          <div key={user.name} className="flex items-center gap-2.5">
            <Avatar size="sm" initials={user.initials} />
            <span className="text-body-regular text-text-primary">{user.name}</span>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="small" className="w-fit">
        Add user
      </Button>
    </div>
  );
}

/** Contributions this year — 958, 4 stat tiles, period switcher, heatmap. */
function CollageContributions() {
  const [period, setPeriod] = useState<"weekly" | "monthly" | "yearly">("weekly");
  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const cells = useMemo(
    () =>
      DASHBOARD_HEATMAP.map(([label, value, tier]) => {
        const [mon, day] = label.split(" ");
        return { date: new Date(2026, MONTHS_SHORT.indexOf(mon), Number(day)), value, tier };
      }),
    [],
  );
  const monthMarks = useMemo(() => {
    const marks: { col: number; label: string }[] = [];
    let last = "";
    for (let col = 0; col < 37; col++) {
      const date = cells[col]?.date;
      if (!date) continue;
      const m = MONTHS_SHORT[date.getMonth()];
      if (m !== last) {
        const prev = marks[marks.length - 1];
        if (!prev || col - prev.col >= 2) marks.push({ col, label: m });
        last = m;
      }
    }
    return marks;
  }, [cells]);
  const tiles = [
    { value: "9B", label: "Lifetime tokens" },
    { value: "562.7M", label: "Peak tokens" },
    { value: "12h 54m", label: "Longest task" },
    { value: "62 days", label: "Top streak" },
  ];
  const readout = (cell: { date: Date; value: number }) =>
    cell.value === 0
      ? `No contributions on ${MONTHS_SHORT[cell.date.getMonth()]} ${cell.date.getDate()}`
      : `${cell.value} contribution${cell.value === 1 ? "" : "s"} on ${MONTHS_SHORT[cell.date.getMonth()]} ${cell.date.getDate()}`;

  return (
    <section className="flex h-auto min-w-0 flex-1 flex-col gap-4 overflow-hidden rounded-2xl bg-background-secondary-default p-4 sm:h-[337px]">
      <div className="flex w-full flex-col gap-0.5">
        <p className="w-full text-body-medium text-text-secondary">Contributions this year</p>
        <div className="flex w-full items-center gap-2">
          <p className="text-title-1-medium whitespace-nowrap text-text-primary tabular-nums">958</p>
          <Chip variant="bold" color="lime">
            +14.8%
          </Chip>
        </div>
      </div>
      <div className="-mx-2 grid grid-cols-2 gap-2 sm:flex sm:items-stretch">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="flex min-w-0 flex-col items-start rounded-2lg bg-background-inner-default p-2.5 shadow-card sm:flex-1"
          >
            <p className="w-full truncate text-body-medium text-text-primary">{tile.value}</p>
            <p className="w-full truncate text-body-medium text-text-secondary">{tile.label}</p>
          </div>
        ))}
      </div>
      <div className="-mt-2 flex min-h-0 w-full flex-1 flex-col gap-1">
        <div className="flex w-full items-center justify-between gap-2">
          <p className="text-body-medium text-text-secondary">Activity</p>
          <SegmentedControl
            aria-label="Activity period"
            selectedKeys={[period]}
            onSelectionChange={(keys) => {
              const [key] = keys;
              if (key === "weekly" || key === "monthly" || key === "yearly") setPeriod(key);
            }}
          >
            <SegmentedControlItem id="weekly">Weekly</SegmentedControlItem>
            <SegmentedControlItem id="monthly">Monthly</SegmentedControlItem>
            <SegmentedControlItem id="yearly">Yearly</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <div className="flex min-h-0 w-full flex-1 flex-col gap-1.5 overflow-x-auto sm:overflow-visible">
          <div className="contributions-grid flex w-max flex-col gap-1.5 sm:w-full sm:max-w-[500px]" data-accent="violet">
            <div className="relative h-4 w-full">
              {monthMarks.map((m) => (
                <span
                  key={m.label}
                  className="absolute text-caption-1-regular text-text-tertiary"
                  style={{ left: `${(m.col / 37) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>
            <div
              className="grid gap-1 grid-cols-[repeat(37,13px)] sm:grid-cols-[repeat(37,minmax(0,1fr))]"
              role="img"
              aria-label="Contributions heatmap, 958 contributions this year"
            >
              {cells.map((cell, i) => (
                <button
                  key={i}
                  type="button"
                  tabIndex={-1}
                  data-tier={cell.tier}
                  aria-label={readout(cell)}
                  className="contribution-cell aspect-square w-full cursor-default rounded-[3px] outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeCollage() {
  const [model, setModel] = useState("Composer 2.5");
  const [effort, setEffort] = useState(1); // Medium
  const [dayPeriod, setDayPeriod] = useState("Day");
  const [checked, setChecked] = useState(true);
  const [switched, setSwitched] = useState(true);

  return (
    <div style={{ contentVisibility: "auto", containIntrinsicSize: "auto 960px" }}>
      <section className="mt-2 w-full overflow-x-clip sm:mt-5">
        <div className="relative mx-auto h-[500px] sm:h-[944px]">
          <div
            className="absolute top-0 left-1/2 origin-top -translate-x-1/2 scale-50 [contain:layout] sm:scale-100"
            style={{ width: "1828px", height: "944px" }}
          >
            {/* Left column: calendar, buttons, file upload */}
            <div className="absolute flex w-[342px] flex-col gap-5" style={{ left: "-86px", top: 0 }}>
              <Reveal delay="0.7s">
                <CollageCalendar />
              </Reveal>
              <Reveal delay="0.4s">
                <div className="flex w-full items-center gap-3">
                  <Button variant="primary" size="medium">
                    Primary button
                  </Button>
                  <Button variant="secondary" size="medium">
                    Secondary button
                  </Button>
                </div>
              </Reveal>
              <Reveal delay="1s">
                <FileUpload />
              </Reveal>
            </div>

            {/* Middle column: data table, contributions */}
            <div className="absolute flex w-[790px] flex-col gap-5" style={{ left: "276px", top: 0 }}>
              <Reveal delay="0.5s">
                <DataTableExample pageSize={5} />
              </Reveal>
              <Reveal delay="0s" className="w-[657px] self-end sm:w-full">
                <CollageContributions />
              </Reveal>
            </div>

            {/* Right column: sidebar + the 626×944 stack */}
            <div className="absolute flex items-start gap-5" style={{ left: "1086px", top: 0 }}>
              <Reveal delay="0.9s" className="h-[732px] shrink-0">
                <DashboardSidebar showThemeToggle={false} className="h-full" />
              </Reveal>
              <div className="relative h-[944px] w-[626px] shrink-0">
                <Reveal delay="0.1s" className="absolute top-[752px] -left-[246px] w-[341px] sm:top-0 sm:left-0">
                  <CollageChecklist />
                </Reveal>
                <Reveal delay="1.2s" className="absolute top-0 left-[361px]">
                  <CollageUsers />
                </Reveal>
                <Reveal delay="0.8s" className="absolute top-[257px] left-[286px] w-[340px]">
                  <AuthCard mode="signin" />
                </Reveal>
                <Reveal delay="1.1s" className="absolute top-[255px] left-0">
                  <ModelMenu
                    models={["Composer 2.5", "GPT-5.6 Sol", "Fable 5", "Sonnet 5"]}
                    model={model}
                    onModelChange={setModel}
                    effort={effort}
                    onEffortChange={setEffort}
                  />
                </Reveal>
                <Reveal delay="0.3s" className="absolute top-[547px] left-0">
                  <ButtonGroup aria-label="Period">
                    {["Day", "Week", "Month", "Year"].map((label) => (
                      <ButtonGroupItem
                        key={label}
                        selected={dayPeriod === label}
                        onClick={() => setDayPeriod(label)}
                      >
                        {label}
                      </ButtonGroupItem>
                    ))}
                  </ButtonGroup>
                </Reveal>
                <Reveal delay="0.6s" className="absolute top-[603px] left-0 flex items-center gap-2">
                  <Checkbox isSelected={checked} onChange={setChecked} aria-label="Checkbox" />
                </Reveal>
                <Reveal delay="0.2s" className="absolute top-[632px] -left-0.5 flex items-center gap-[7px]">
                  <Switch isSelected={switched} onChange={setSwitched} aria-label="Switch" />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
