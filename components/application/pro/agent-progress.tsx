"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RiCheckLine, RiArrowDownSLine, RiLoader4Line } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Agent Progress (Pro replica) — collapsible multi-step AI task progress.
 * Built only from free BoardUI components plus mock data.
 * Not the official Pro source.
 * Steps move pending -> active -> done on a timer; the whole card folds.
 */

type StepState = "pending" | "active" | "done";
type Step = { label: string; detail: string };

const STEPS: Step[] = [
  { label: "Understand the request", detail: "Parsed the prompt and picked the plan." },
  { label: "Search the web", detail: "3 queries · 6 sources opened." },
  { label: "Draft the answer", detail: "Writing with citations attached." },
  { label: "Verify the result", detail: "Checking facts against the sources." },
];

function stepState(index: number, current: number): StepState {
  if (index < current) return "done";
  if (index === current) return "active";
  return "pending";
}

export function AgentProgress({ className }: { className?: string }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (current >= STEPS.length) return;
    const id = window.setTimeout(() => setCurrent((c) => c + 1), current === 0 ? 600 : 1600);
    return () => window.clearTimeout(id);
  }, [current]);

  const done = current >= STEPS.length;
  const doneCount = Math.min(current, STEPS.length);

  return (
    <div className={cx("flex w-full flex-col rounded-3xl border border-border-button-default bg-background-secondary-default p-4", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center gap-2.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring rounded-xl"
      >
        <span
          className={cx(
            "flex size-6 shrink-0 items-center justify-center rounded-full",
            done ? "bg-chart-3/15 text-chart-3" : "bg-chart-2/15 text-chart-2",
          )}
        >
          {done ? <RiCheckLine className="size-4" /> : <RiLoader4Line className="size-4 animate-spin" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-medium text-text-primary">
            {done ? "Research complete" : STEPS[Math.min(current, STEPS.length - 1)].label}
          </span>
          <span className="block text-caption-1-regular text-text-tertiary tabular-nums">
            {doneCount} of {STEPS.length} steps done
          </span>
        </span>
        <span className="shrink-0 text-caption-1-medium text-text-secondary tabular-nums">
          {Math.round((doneCount / STEPS.length) * 100)}%
        </span>
        <RiArrowDownSLine className={cx("size-4 shrink-0 text-foreground-icon-tertiary transition-transform", open && "rotate-180")} />
      </button>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-background-tertiary-default" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={STEPS.length}>
        <div
          className="h-full rounded-full bg-chart-2 transition-[width] duration-500"
          style={{ width: `${(doneCount / STEPS.length) * 100}%` }}
        />
      </div>

      {open && (
        <ul className="mt-3 flex w-full flex-col">
          {STEPS.map((step, i) => {
            const state = stepState(i, current);
            return (
              <li key={step.label} className="relative flex gap-3 pb-4 last:pb-0">
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className={cx("absolute top-6 bottom-0 start-[11px] w-px", state === "done" ? "bg-chart-3" : "bg-border-separator-border")}
                  />
                )}
                <span
                  className={cx(
                    "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border",
                    state === "done" && "border-chart-3 bg-chart-3/15 text-chart-3",
                    state === "active" && "border-chart-2 bg-chart-2/15 text-chart-2",
                    state === "pending" && "border-border-button-default bg-background-primary-default text-foreground-icon-tertiary",
                  )}
                >
                  {state === "done" ? (
                    <RiCheckLine className="size-3.5" />
                  ) : state === "active" ? (
                    <RiLoader4Line className="size-3.5 animate-spin" />
                  ) : (
                    <span className="size-1.5 rounded-full bg-current" />
                  )}
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className={cx("text-body-medium", state === "pending" ? "text-text-tertiary" : "text-text-primary")}>{step.label}</p>
                  {state !== "pending" && (
                    <p className="text-body-2-regular text-text-secondary">{step.detail}</p>
                  )}
                </div>
                <span className="shrink-0 pt-1 text-caption-1-regular text-text-tertiary">
                  {state === "done" ? "Done" : state === "active" ? "Active" : "Pending"}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {done && (
        <button
          type="button"
          onClick={() => setCurrent(0)}
          className="mt-3 cursor-pointer self-start rounded-full bg-background-tertiary-default px-3 py-1.5 text-caption-1-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          Run again
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AgentProgressPanel — the original's expanded agent-progress panel, */
/* ported from boardui.com (chunk 1apmdf-kr--of.js, `AgentProgress`).  */
/*                                                                    */
/* The homepage collage shows this panel, not the collapsible card   */
/* above: a 341px panel whose five steps complete one at a time       */
/* (processing starts 1100ms after mount, one step per `stepDuration` */
/* ms), with a progress ring in the header, a ring on the active      */
/* step, a check + strikethrough on done steps and a dashed circle    */
/* on pending ones. The header counts down "5 steps left" to          */
/* "All steps completed". The minimize button folds it to the 44px    */
/* bar showing the current step.                                      */
/*                                                                    */
/* The `AgentProgress` export above is the showcase's collapsible     */
/* card design and stays as-is; this panel is the collage's piece.    */
/* ------------------------------------------------------------------ */

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AGENT_PROGRESS_STEPS = [
  "Read project files",
  "Update and install light mode tokens",
  "Implement dark mode tokens",
  "Add reusable registered theme toggle",
  "Run registry, lint and production build",
];

/** The ring that fills over `duration` seconds once `running`. */
function ProgressRing({ running, duration, size }: { running: boolean; duration: number; size: 16 | 14 }) {
  const radius = size === 16 ? 6.75 : 5.75;
  const strokeWidth = size === 16 ? 2.5 : 1.5;
  const center = size / 2;
  return (
    <svg aria-hidden viewBox={"0 0 " + size + " " + size} width={size} height={size} className="shrink-0 -rotate-90">
      <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--color-border-button-default)" strokeWidth={strokeWidth} />
      <motion.circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="var(--color-agent-progress-ring)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: running ? 1 : 0 }}
        transition={{ duration: running ? duration : 0, ease: "linear" }}
      />
    </svg>
  );
}

/** The minimize button's mark: a quaternary square with a minus line. */
function MinimizeStepsIcon() {
  return (
    <span aria-hidden className="relative block size-5 shrink-0">
      <span className="absolute top-px start-px size-[18px] rounded-sm bg-background-quaternary-default" />
      <span className="absolute top-[13px] start-1 h-0.5 w-3 rounded-[3px] bg-foreground-icon-secondary" />
    </span>
  );
}

/** Done step: quaternary disc with a check. */
function StepCompleteIcon() {
  return (
    <svg aria-hidden viewBox="0 0 14 14" className="size-[15px]">
      <circle cx="7" cy="7" r="7" fill="var(--color-background-quaternary-default)" />
      <path
        d="M4 7.5 5.646 9.146a.5.5 0 0 0 .708 0L10 5.5"
        fill="none"
        stroke="var(--color-foreground-icon-secondary)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Pending step: dashed circle. */
function StepPendingIcon() {
  return (
    <svg aria-hidden viewBox="0 0 15 15" className="size-[15px]">
      <circle cx="7.5" cy="7.5" r="7" fill="none" stroke="var(--color-background-quaternary-default)" strokeDasharray="2 2" />
    </svg>
  );
}

/** The header's "N steps left" label, crossfading with a blur on change. */
function AnimatedStepLabel({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cx("relative inline-flex min-w-0 overflow-hidden", className)}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={label}
          initial={{ opacity: 0, y: 4, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
          transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
          className="block whitespace-nowrap"
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function AgentProgressStep({
  label,
  index,
  completedCount,
  processingStarted,
  reopening,
  stepCount,
  stepDuration,
}: {
  label: string;
  index: number;
  completedCount: number;
  processingStarted: boolean;
  reopening: boolean;
  stepCount: number;
  stepDuration: number;
}) {
  const complete = index < completedCount;
  const active = index === completedCount && completedCount < stepCount;
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: -4, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        delay: reopening ? 0.035 * index : 0.65 + 0.16 * index,
        duration: reopening ? 0.24 : 0.45,
        ease: EASE_OUT_EXPO,
        layout: { duration: 0.3, ease: EASE_OUT_EXPO },
      }}
      className="h-8 w-full"
    >
      <motion.div
        animate={{ paddingInlineStart: active ? 9 : 4, paddingInlineEnd: active ? 13 : 4 }}
        transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
        className="relative flex h-full w-full items-center gap-2 rounded-full"
      >
        {active && (
          <motion.span
            layoutId="active-step-border"
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border border-border-button-default"
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          />
        )}
        <span className="relative z-10 flex size-3.5 shrink-0 items-center justify-center">
          <AnimatePresence initial={false} mode="popLayout">
            {complete ? (
              <motion.span
                key="complete"
                initial={{ opacity: 0, scale: 0.72, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="absolute inset-[-0.5px]"
              >
                <StepCompleteIcon />
              </motion.span>
            ) : active ? (
              <motion.span
                key={"active-" + index}
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.82 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <ProgressRing running={processingStarted} duration={stepDuration} size={14} />
              </motion.span>
            ) : (
              <motion.span key="pending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-[-0.5px]">
                <StepPendingIcon />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="relative z-10 flex min-w-0 flex-1 items-center truncate leading-5">
          <span
            className={cx(
              "relative block min-w-0 max-w-full truncate text-body-medium leading-5 transition-colors duration-300",
              complete || !active ? "text-text-secondary" : "text-text-primary",
            )}
          >
            {active ? (
              <span aria-label={label} className="agent-progress-loading-text inline-block">
                {label}
              </span>
            ) : (
              label
            )}
            <AnimatePresence>
              {complete && (
                <motion.span
                  aria-hidden
                  className="absolute top-1/2 end-0 start-0 h-px origin-left bg-current rtl:origin-right"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.8 }}
                  exit={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                />
              )}
            </AnimatePresence>
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}

export function AgentProgressPanel({
  steps = AGENT_PROGRESS_STEPS,
  stepDuration = 3000,
  paused = false,
  className,
}: {
  steps?: string[];
  /** Milliseconds per step; the original's default is 3000. */
  stepDuration?: number;
  paused?: boolean;
  className?: string;
}) {
  const stepSeconds = Math.max(0, stepDuration) / 1000;
  const totalSeconds = steps.length * stepSeconds;
  const expandedHeight = Math.max(44, 45 + 38 * steps.length);
  const [completedCount, setCompletedCount] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const [reopening, setReopening] = useState(false);
  const [processingStarted, setProcessingStarted] = useState(false);
  const done = completedCount >= steps.length;
  const remaining = steps.length - completedCount;
  const currentLabel = steps[Math.min(completedCount, steps.length - 1)];
  const headerLabel = done ? "All steps completed" : remaining === 1 ? "1 step left" : remaining + " steps left";

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setProcessingStarted(true), 1100);
    return () => window.clearTimeout(id);
  }, [paused]);

  useEffect(() => {
    if (!processingStarted || done || paused) return;
    const id = window.setTimeout(() => setCompletedCount((c) => Math.min(c + 1, steps.length)), stepDuration);
    return () => window.clearTimeout(id);
  }, [processingStarted, done, paused, steps.length, stepDuration]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, height: 0, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, height: minimized ? 44 : expandedHeight, filter: "blur(0px)" }}
      transition={{
        opacity: { duration: 0.35, ease: EASE_OUT_EXPO },
        y: { duration: 0.5, ease: EASE_OUT_EXPO },
        filter: { duration: 0.4, ease: EASE_OUT_EXPO },
        height: { duration: minimized ? 0.42 : reopening ? 0.24 : 0.65, ease: EASE_OUT_EXPO },
      }}
      onAnimationComplete={() => {
        if (!minimized) setReopening(false);
      }}
      aria-live="polite"
      data-testid="agent-progress"
      className={cx(
        "relative w-[341px] max-w-full overflow-hidden rounded-2xl border border-border-button-default bg-background-primary-default shadow-xs",
        className,
      )}
    >
      <AnimatePresence initial={false}>
        {!done && (
          <motion.span
            key="persistent-progress-ring"
            className="pointer-events-none absolute top-[14px] start-[14px] z-20 flex size-4 items-center justify-center"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            <ProgressRing running={processingStarted} duration={totalSeconds} size={16} />
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence mode="sync" initial={false}>
        {minimized ? (
          <motion.button
            key="minimized"
            type="button"
            data-testid="agent-progress-minimized"
            aria-label="Expand steps"
            onClick={() => {
              setReopening(true);
              setMinimized(false);
            }}
            initial={{ opacity: 0, filter: "blur(3px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(3px)" }}
            transition={{ duration: 0.2, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="group absolute inset-0 flex cursor-pointer items-center gap-2 px-2.5 py-1.5 text-start"
          >
            <span className="flex min-w-0 shrink-0 items-center ps-1">
              <AnimatePresence initial={false}>
                {!done && (
                  <motion.span
                    key="progress-ring"
                    className="flex h-4 w-6 shrink-0 items-center overflow-hidden"
                    initial={{ width: 24, opacity: 1 }}
                    animate={{ width: 24, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  />
                )}
              </AnimatePresence>
              <AnimatedStepLabel label={headerLabel} className="text-body-medium text-text-secondary" />
            </span>
            {!done && (
              <span className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden py-1.5 pe-6 [mask-image:linear-gradient(to_right,#000_0%,#000_100%)] transition-[mask-image] duration-300 group-hover:[mask-image:linear-gradient(to_right,#000_0%,#000_68%,transparent_94%)] rtl:group-hover:[mask-image:linear-gradient(to_left,#000_0%,#000_68%,transparent_94%)]">
                <svg aria-hidden viewBox="0 0 14 14" className="size-3.5 shrink-0">
                  <path
                    d="M7.47 2.47a.75.75 0 0 1 1.06 0l4.177 4.176a.5.5 0 0 1 0 .708L8.53 11.53a.75.75 0 0 1-1.06-1.06l2.72-2.72H2a.75.75 0 0 1 0-1.5h8.19L7.47 3.53a.75.75 0 0 1 0-1.06Z"
                    fill="var(--color-foreground-icon-secondary)"
                  />
                </svg>
                <span className="block min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-body-medium">
                  <span className="agent-progress-loading-text block max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                    {currentLabel}
                  </span>
                </span>
              </span>
            )}
            <span className="absolute top-1/2 end-2.5 size-5 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              <svg aria-hidden viewBox="0 0 20 20" className="size-5">
                <rect x="1" y="1" width="18" height="18" rx="4" fill="var(--color-background-quaternary-default)" />
                <path
                  d="M7.553 6.109a.75.75 0 0 1 .75-.75h5.907a.5.5 0 0 1 .5.5v5.906a.75.75 0 0 1-1.5 0V7.919l-5.79 5.791a.75.75 0 1 1-1.061-1.06l5.79-5.791H8.303a.75.75 0 0 1-.75-.75Z"
                  fill="var(--color-foreground-icon-secondary)"
                />
              </svg>
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            data-testid="agent-progress-expanded"
            initial={{ opacity: 0, filter: "blur(3px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
            transition={{ duration: reopening ? 0.16 : 0.22, ease: EASE_OUT_EXPO }}
            className="absolute inset-x-0 top-0 px-2.5 pt-2 pb-2.5"
            style={{ height: expandedHeight }}
          >
            <div className="pt-1">
              <div className="flex h-5 w-full items-center ps-1">
                <AnimatePresence initial={false}>
                  {!done && (
                    <motion.span
                      key="progress-ring"
                      className="flex h-4 w-6 shrink-0 items-center overflow-hidden"
                      initial={{ width: 24, opacity: 1 }}
                      animate={{ width: 24, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    />
                  )}
                </AnimatePresence>
                <AnimatedStepLabel label={headerLabel} className="flex-1 text-body-medium text-text-secondary" />
                <button
                  type="button"
                  aria-label="Minimize steps"
                  onClick={() => setMinimized(true)}
                  className="size-5 cursor-pointer rounded-sm transition-opacity duration-200 hover:opacity-80"
                >
                  <MinimizeStepsIcon />
                </button>
              </div>
              <div className="mt-[9px] flex flex-col gap-1.5">
                {steps.map((label, index) => (
                  <AgentProgressStep
                    key={label}
                    label={label}
                    index={index}
                    completedCount={completedCount}
                    processingStarted={processingStarted}
                    reopening={reopening}
                    stepCount={steps.length}
                    stepDuration={stepSeconds}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
