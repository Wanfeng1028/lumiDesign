import Image from "next/image";
import {
  RiArrowGoBackLine,
  RiArrowGoForwardLine,
  RiArrowLeftSLine,
  RiCloudLine,
  RiFileTextLine,
  RiGitBranchLine,
  RiGitCommitLine,
} from "@remixicon/react";

import MultiAgentChatTemplatePage from "@/app/templates/multi-agent-chat/page";
import { Switch } from "@/components/base/switch/switch";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import {
  Dropdown,
  DropdownDivider,
  DropdownGroup,
  DropdownItem,
  DropdownPopover,
  DropdownTrigger,
} from "@/components/base/dropdown/dropdown";

const PAGES = ["agentic chat.tsx", "billing.tsx", "home.tsx", "settings.tsx"] as const;

const PROJECT_MENU = [
  "Project settings",
  "Version history",
  "Rename…",
  "Export project",
  "Import design…",
  "Start from example",
] as const;

const REPOS = ["crystal-ui", "firstview-ai", "vibl.me"] as const;

/**
 * "a design canvas should act like one" — the Canvas editor mockup from
 * boardui.com/canvas (captured 2026-12-10). Top bar (Back to projects
 * menu, Saved to cloud, v2-agent, Commit, Push, Switch branch,
 * +244/−39), left pages sidebar (Pages/Library/Assets, Layers/Style/
 * Agent/Motion, Canvas color wells, Export), the multi-agent chat
 * template scaled into the canvas, the agent settings panel on the
 * right, and the bottom bar (multi agent screen, Generating, 1212×948,
 * 48%, connected repos, Share, Create PR, Open #9). The embedded
 * template is a live preview (pointer-events-none), exactly the pattern
 * the homepage uses for its template showcases.
 *
 * The mockup is decorative (aria-hidden with a text summary): its chat
 * content is already the multi-agent template's own copy.
 */
export function EditorMockup() {
  return (
    <section aria-label="Canvas editor preview" className="mx-auto flex w-full max-w-[1276px] flex-col items-center px-3 sm:px-6 xl:px-0">
      <p className="text-headline-medium text-text-secondary">a design canvas should act like one</p>
      <div className="mt-8 w-full overflow-hidden rounded-3xl border border-border-button-default bg-background-primary-default shadow-xs">
        {/* Top bar */}
        <div className="flex h-12 items-center gap-2 border-b border-separator-border px-3">
          <Dropdown>
            <DropdownTrigger
              aria-label="Back to projects"
              className="flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-body-medium text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            >
              <RiArrowLeftSLine className="size-4" aria-hidden />
              Back to projects
            </DropdownTrigger>
            <DropdownPopover aria-label="Project" placement="bottom start" className="w-[220px] p-2">
              <DropdownGroup>
                {PROJECT_MENU.map((item) => (
                  <DropdownItem key={item} className="px-2 py-1.5">
                    <span className="truncate text-body-medium whitespace-nowrap text-text-primary">{item}</span>
                  </DropdownItem>
                ))}
                <DropdownDivider />
                <DropdownItem className="px-2 py-1.5">
                  <span className="text-body-medium text-text-primary">Undo</span>
                  <span className="ms-auto text-body-regular text-text-tertiary">⌘Z</span>
                </DropdownItem>
                <DropdownItem className="px-2 py-1.5">
                  <span className="text-body-medium text-text-primary">Redo</span>
                  <span className="ms-auto text-body-regular text-text-tertiary">⇧⌘Z</span>
                </DropdownItem>
                <DropdownDivider />
                <DropdownItem className="px-2 py-1.5">
                  <span className="text-body-medium text-text-primary">Canvas view</span>
                  <span className="ms-auto text-body-regular text-text-tertiary">›</span>
                </DropdownItem>
                <DropdownItem className="px-2 py-1.5">
                  <span className="text-body-medium text-text-primary">Appearance</span>
                  <span className="ms-auto text-body-regular text-text-tertiary">›</span>
                </DropdownItem>
                <DropdownItem className="px-2 py-1.5">
                  <span className="text-body-medium text-text-primary">Help &amp; shortcuts</span>
                </DropdownItem>
              </DropdownGroup>
            </DropdownPopover>
          </Dropdown>
          <span className="ms-2 hidden text-body-medium font-medium text-text-primary sm:inline">v2-agent</span>
          <span className="ms-auto hidden items-center gap-1 text-body-regular text-text-tertiary md:flex">
            <RiCloudLine className="size-4" aria-hidden />
            Saved to cloud
          </span>
          <span className="ms-auto flex items-center gap-1 md:ms-0">
            <span className="flex items-center justify-center rounded-md p-1.5 text-foreground-icon-secondary" aria-hidden>
              <RiArrowGoBackLine className="size-4" />
            </span>
            <span className="flex items-center justify-center rounded-md p-1.5 text-foreground-icon-secondary" aria-hidden>
              <RiArrowGoForwardLine className="size-4" />
            </span>
          </span>
          <span className="hidden items-center gap-1 rounded-lg border border-border-button-default px-2 py-1 text-body-medium text-text-primary sm:flex">
            <RiGitCommitLine className="size-4" aria-hidden />
            Commit
          </span>
          <span className="hidden items-center gap-1 rounded-lg bg-button-primary px-2 py-1 text-body-medium text-text-white sm:flex">
            Push
          </span>
          <span className="hidden items-center gap-1 text-body-regular text-text-secondary lg:flex">
            <RiGitBranchLine className="size-4" aria-hidden />
            <span className="text-text-primary">+244</span>
            <span>−39</span>
          </span>
        </div>
        {/* Body */}
        <div className="flex">
          {/* Left sidebar: pages */}
          <div className="hidden w-[220px] shrink-0 flex-col border-e border-separator-border xl:flex">
            <div className="flex gap-1 px-3 pt-3">
              {["Pages", "Library", "Assets"].map((tab, i) => (
                <span
                  key={tab}
                  className={
                    i === 0
                      ? "rounded-md bg-background-secondary-default px-2 py-1 text-body-medium font-medium text-text-primary"
                      : "rounded-md px-2 py-1 text-body-medium text-text-secondary"
                  }
                >
                  {tab}
                </span>
              ))}
            </div>
            <ul className="mt-2 flex flex-col gap-0.5 px-2 pb-3">
              {PAGES.map((page, i) => (
                <li
                  key={page}
                  className={
                    i === 0
                      ? "flex items-center gap-2 rounded-md bg-background-secondary-default px-2 py-1.5 text-body-medium text-text-primary"
                      : "flex items-center gap-2 rounded-md px-2 py-1.5 text-body-medium text-text-secondary"
                  }
                >
                  <RiFileTextLine className="size-4 shrink-0" aria-hidden />
                  <span className="truncate font-mono text-[13px]">{page}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-2 border-t border-separator-border px-3 py-2.5">
              <div className="flex gap-1">
                {["Layers", "Style", "Agent", "Motion"].map((tab, i) => (
                  <span
                    key={tab}
                    className={
                      i === 2
                        ? "rounded-md bg-background-secondary-default px-2 py-1 text-body-medium font-medium text-text-primary"
                        : "rounded-md px-2 py-1 text-body-medium text-text-secondary"
                    }
                  >
                    {tab}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-body-regular text-text-secondary">
                <span>Canvas</span>
                <span className="flex items-center gap-1">
                  <span className="size-3.5 rounded-sm border border-border-button-default" style={{ backgroundColor: "#121212" }} aria-hidden />
                  <span className="font-mono text-[12px]">121212</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-3.5 rounded-sm border border-border-button-default" style={{ backgroundColor: "#F5F5F5" }} aria-hidden />
                  <span className="font-mono text-[12px]">F5F5F5</span>
                </span>
                <span className="ms-auto">100%</span>
              </div>
              <span className="text-body-medium text-text-secondary">Export</span>
            </div>
          </div>
          {/* Center: live multi-agent template, scaled */}
          <div className="relative h-[560px] min-w-0 flex-1 overflow-hidden" aria-hidden="true">
            <div className="pointer-events-none absolute inset-x-0 top-0 w-[1280px] origin-top-left scale-[0.3] sm:scale-[0.45] lg:scale-[0.55] xl:scale-[0.6]">
              <MultiAgentChatTemplatePage />
            </div>
          </div>
          {/* Right panel: agent settings */}
          <div className="hidden w-[260px] shrink-0 flex-col gap-4 border-s border-separator-border p-4 xl:flex">
            <div>
              <p className="text-body-medium font-medium text-text-primary">customer success agent</p>
              <p className="mt-1 text-body-regular text-text-secondary">
                A careful second pair of eyes for permissions, privacy, and application security.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-caption-1-semibold text-text-tertiary">Language</span>
              <span className="text-body-regular text-text-primary">Turkish</span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-caption-1-semibold text-text-tertiary">Notifications</span>
                <p className="text-body-regular text-text-secondary">Show a notice when a reply is ready.</p>
              </div>
              <Switch defaultSelected aria-label="Show a notice when a reply is ready" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-caption-1-semibold text-text-tertiary">Voice</span>
              <span className="text-body-regular text-text-primary">Alice</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-caption-1-semibold text-text-tertiary">Playback speed</span>
              <SegmentedControl defaultSelectedKeys={["1"]} aria-label="Playback speed">
                <SegmentedControlItem id="0.75">0.75×</SegmentedControlItem>
                <SegmentedControlItem id="1">1×</SegmentedControlItem>
                <SegmentedControlItem id="1.25">1.25×</SegmentedControlItem>
                <SegmentedControlItem id="1.5">1.5×</SegmentedControlItem>
              </SegmentedControl>
            </div>
          </div>
        </div>
        {/* Bottom bar */}
        <div className="hidden items-center gap-3 border-t border-separator-border px-3 py-2 md:flex">
          <span className="flex items-center -space-x-1.5">
            <Image src="/canvas/editor/avatar-1.webp" alt="" width={28} height={28} className="size-7 rounded-full" />
            <Image src="/canvas/editor/avatar-2.webp" alt="" width={28} height={28} className="size-7 rounded-full" />
          </span>
          <span className="text-body-medium text-text-primary">multi agent screen</span>
          <span className="text-body-regular text-text-tertiary">Generating: multi agent screen</span>
          <span className="text-body-regular text-text-tertiary">1212 × 948</span>
          <span className="text-body-regular text-text-tertiary">48%</span>
          <span className="ms-auto hidden items-center gap-2 lg:flex">
            {REPOS.map((repo) => (
              <span key={repo} className="rounded-md border border-border-button-default px-2 py-1 font-mono text-[12px] text-text-secondary">
                {repo}
              </span>
            ))}
          </span>
          <span className="text-body-medium text-text-secondary">Share</span>
          <span className="rounded-lg bg-button-primary px-2 py-1 text-body-medium text-text-white">Create PR</span>
          <span className="text-body-regular text-text-secondary">
            Open <span className="text-text-primary">#9</span>
          </span>
        </div>
      </div>
      <p className="sr-only">
        A preview of the Canvas editor: project pages on the left, a multi-agent chat in the centre, and
        agent settings on the right.
      </p>
    </section>
  );
}
