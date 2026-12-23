"use client";

import { useState } from "react";
import { ResponsiveContainer, Sankey, Tooltip } from "recharts";

import { cx } from "@/utils/cx";

import {
  OriginalChartHeader,
  OriginalChartShell,
  describeChartDelta,
  resolveChartTone,
  useChartRangeSelection,
} from "./card-shell";

/**
 * Sankey Chart Card (replica) — rebuilt from the original chunk
 * (boardui.com SankeyChartCard): sources carry the colour, sinks stay
 * neutral so the ribbons paint them; source labels (name + hours) sit
 * left of the nodes inside an 88px margin, sink labels (name · share)
 * right inside 150px, hovering a node or link isolates it and the
 * headline follows.
 */

export type SankeyNodeDef = { name: string; color?: string; activeColor?: string };
export type SankeyLinkDef = { source: string | number; target: string | number; value: number };

export type SankeyChartRange = {
  id: string;
  label: string;
  nodes?: SankeyNodeDef[];
  links?: SankeyLinkDef[];
  headline?: number;
  delta?: number;
};

export type SankeyChartCardProps = {
  title?: string;
  nodes?: SankeyNodeDef[];
  links?: SankeyLinkDef[];
  headline?: number;
  delta?: number;
  range?: string;
  ranges?: SankeyChartRange[];
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  format?: (value: number) => string;
  axisLabels?: [string, string];
  linkColor?: "source" | "target";
  className?: string;
};

const DEFAULT_NODES: SankeyNodeDef[] = [
  { name: "Focus", color: "var(--color-chart-7)" },
  { name: "Meetings", color: "var(--color-chart-5)" },
  { name: "Breaks", color: "var(--color-chart-8)" },
  { name: "Admin", color: "var(--color-chart-6)" },
  { name: "Learning", color: "var(--color-chart-3)" },
  { name: "Browsing", color: "neutral" },
  { name: "Writing", color: "neutral" },
  { name: "Messaging", color: "neutral" },
  { name: "Productivity", color: "neutral" },
  { name: "Email", color: "neutral" },
  { name: "Video calls", color: "neutral" },
  { name: "Everything else", color: "neutral" },
];

const LINK_PAIRS: Array<[string, string]> = [
  ["Focus", "Browsing"],
  ["Focus", "Writing"],
  ["Focus", "Messaging"],
  ["Focus", "Productivity"],
  ["Focus", "Email"],
  ["Meetings", "Video calls"],
  ["Meetings", "Everything else"],
  ["Meetings", "Writing"],
  ["Meetings", "Email"],
  ["Breaks", "Everything else"],
  ["Breaks", "Browsing"],
  ["Breaks", "Video calls"],
  ["Admin", "Productivity"],
  ["Admin", "Writing"],
  ["Admin", "Messaging"],
  ["Admin", "Everything else"],
  ["Learning", "Browsing"],
  ["Learning", "Email"],
  ["Learning", "Messaging"],
];

const linksWith = (values: number[]): SankeyLinkDef[] =>
  LINK_PAIRS.map(([source, target], i) => ({ source, target, value: values[i] }));

const DEFAULT_LINKS = linksWith([
  10.4, 8.2, 6.1, 5, 2.3, 9.6, 3.8, 3, 1.6, 5.6, 3.6, 2.8, 5.2, 4, 3.2, 1.6, 4.6, 3.4, 2,
]);

const DEFAULT_RANGES: SankeyChartRange[] = [
  { id: "this-week", label: "This week", links: DEFAULT_LINKS },
  {
    id: "last-week",
    label: "Last week",
    links: linksWith([
      8.6, 9.4, 4.8, 6.2, 3.1, 7.2, 4.4, 2.6, 1.8, 5.1, 4.9, 2.2, 4.8, 3.6, 3.3, 2.5, 3.9, 4.6, 1.5,
    ]),
  },
  {
    id: "this-month",
    label: "This month",
    links: linksWith([
      44.8, 36.2, 24.5, 22.6, 9.9, 38.4, 14.2, 12.6, 7.4, 28.8, 15.7, 10.9, 27.2, 17.6, 12.1, 6.5,
      19.4, 14.8, 8.3,
    ]),
  },
];

const formatHours = (value: number) => `${Math.round(10 * value) / 10}h`;

type ResolvedNode = { name: string; color: string; activeColor: string; neutral: boolean };
type ResolvedLink = { source: number; target: number; value: number };

type NodeRenderProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  index?: number;
  payload?: { name?: string; value?: number; depth?: number };
};

type LinkRenderProps = {
  sourceX?: number;
  targetX?: number;
  sourceY?: number;
  targetY?: number;
  sourceControlX?: number;
  targetControlX?: number;
  linkWidth?: number;
  index?: number;
  payload?: { source?: { name?: string }; target?: { name?: string }; value?: number };
};

/** Node pill rounded on the outer side only (left for sources, right for sinks). */
function nodePath(x: number, y: number, width: number, height: number, roundLeft: boolean): string {
  const r = Math.min(5, width, height / 2);
  if (roundLeft) {
    return `M${x + width},${y} L${x + r},${y} Q${x},${y} ${x},${y + r} L${x},${y + height - r} Q${x},${y + height} ${x + r},${y + height} L${x + width},${y + height} Z`;
  }
  return `M${x},${y} L${x + width - r},${y} Q${x + width},${y} ${x + width},${y + r} L${x + width},${y + height - r} Q${x + width},${y + height} ${x + width - r},${y + height} L${x},${y + height} Z`;
}

export function SankeyChartCard(props: SankeyChartCardProps) {
  const {
    title = "Tracked time",
    nodes,
    links,
    headline,
    delta,
    range,
    ranges,
    defaultRange,
    onRangeChange,
    format = formatHours,
    axisLabels,
    linkColor = "source",
    className,
  } = props;
  const [hoverNode, setHoverNode] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState<number | null>(null);

  const hasExplicitSource =
    ranges !== undefined || range !== undefined || nodes !== undefined || links !== undefined;
  const resolvedRanges = ranges ?? (hasExplicitSource ? undefined : DEFAULT_RANGES);
  const { selected, selectedId, select } = useChartRangeSelection(resolvedRanges, defaultRange, onRangeChange);
  const nodeDefs = selected?.nodes ?? nodes ?? DEFAULT_NODES;
  const linkDefs = selected?.links ?? links ?? DEFAULT_LINKS;
  const resolvedHeadline = selected?.headline ?? headline;
  const resolvedDelta = selected?.delta ?? delta;

  const resolvedNodes: ResolvedNode[] = nodeDefs.map((node, i) => {
    if (node.color === "neutral") {
      return {
        name: node.name,
        color: "var(--color-chart-neutral)",
        activeColor: "var(--color-chart-neutral)",
        neutral: true,
      };
    }
    const tone = resolveChartTone(i, node.color, node.activeColor);
    return { name: node.name, ...tone, neutral: false };
  });
  const indexOf = (ref: string | number) =>
    typeof ref === "number" ? ref : resolvedNodes.findIndex((node) => node.name === ref);
  const resolvedLinks: ResolvedLink[] = linkDefs
    .map((link) => ({ source: indexOf(link.source), target: indexOf(link.target), value: link.value }))
    .filter((link) => link.source >= 0 && link.target >= 0);

  const sourceNames = new Set(resolvedLinks.map((link) => resolvedNodes[link.source].name));
  const nodeTotal = (name: string) =>
    resolvedLinks
      .filter(
        (link) => resolvedNodes[link.source].name === name || resolvedNodes[link.target].name === name,
      )
      .reduce((sum, link) => sum + link.value, 0);
  const sourceTotal = resolvedLinks.reduce((sum, link) => sum + link.value, 0);
  const sinkTotal = resolvedNodes
    .filter((node) => !sourceNames.has(node.name))
    .reduce((sum, node) => sum + nodeTotal(node.name), 0);

  const hoveredLink = hoverLink !== null ? resolvedLinks[hoverLink] : undefined;
  const hovering = hoverNode !== null || hoveredLink !== undefined;
  const label = hoveredLink
    ? `${resolvedNodes[hoveredLink.source].name} → ${resolvedNodes[hoveredLink.target].name}`
    : (hoverNode ?? title);
  const value = hoveredLink
    ? hoveredLink.value
    : hoverNode
      ? nodeTotal(hoverNode)
      : (resolvedHeadline ?? sourceTotal);

  const renderNode = (nodeProps: NodeRenderProps) => {
    const { x = 0, y = 0, width = 0, height = 0, payload } = nodeProps;
    const name = payload?.name ?? "";
    const node = resolvedNodes.find((candidate) => candidate.name === name);
    const isSource = sourceNames.has(name);
    const total = payload?.value ?? nodeTotal(name);
    const share = sinkTotal > 0 ? Math.round((total / sinkTotal) * 100) : 0;
    const dimmed = hoverNode !== null && hoverNode !== name;
    return (
      <g
        key={`node-${name}`}
        opacity={dimmed ? 0.35 : 1}
        className="cursor-default transition-opacity duration-200 ease-out"
        onMouseEnter={() => setHoverNode(name)}
        onMouseLeave={() => setHoverNode(null)}
      >
        <path
          d={nodePath(x, y, width, height, isSource)}
          fill={hoverNode === name && node ? node.activeColor : (node?.color ?? "var(--color-chart-neutral)")}
        />
        {isSource ? (
          <>
            <text
              x={x - 8}
              y={y + height / 2}
              dy={height >= 26 ? -2 : 4}
              textAnchor="end"
              fontSize={13}
              fontWeight={500}
              fill="var(--color-text-primary)"
              className="pointer-events-none"
            >
              {name}
            </text>
            {height >= 26 && (
              <text
                x={x - 8}
                y={y + height / 2}
                dy={13}
                textAnchor="end"
                fontSize={12}
                fill="var(--color-text-tertiary)"
                className="pointer-events-none tabular-nums"
              >
                {format(total)}
              </text>
            )}
          </>
        ) : (
          <text
            x={x + width + 8}
            y={y + height / 2}
            dy={4}
            textAnchor="start"
            fontSize={13}
            fontWeight={500}
            fill="var(--color-text-primary)"
            className="pointer-events-none"
          >
            {name}
            <tspan fill="var(--color-text-tertiary)" fontWeight={400}>
              {` · ${share}%`}
            </tspan>
          </text>
        )}
      </g>
    );
  };

  const renderLink = (linkProps: LinkRenderProps) => {
    const {
      sourceX = 0,
      targetX = 0,
      sourceY = 0,
      targetY = 0,
      sourceControlX = 0,
      targetControlX = 0,
      linkWidth = 0,
      index = 0,
      payload,
    } = linkProps;
    const sourceName = payload?.source?.name ?? "";
    const targetName = payload?.target?.name ?? "";
    const colorNode =
      resolvedNodes.find((node) => node.name === (linkColor === "target" ? targetName : sourceName)) ??
      resolvedNodes[0];
    const multiplier = colorNode?.neutral ? 1.6 : 1;
    const touches =
      !hovering || hoverLink === index || hoverNode === sourceName || hoverNode === targetName;
    const baseOpacity = hovering ? (touches ? 0.7 : 0.08) : 0.32;
    return (
      <path
        key={`link-${index}`}
        d={`M${sourceX},${sourceY} C${sourceControlX},${sourceY} ${targetControlX},${targetY} ${targetX},${targetY}`}
        fill="none"
        stroke={colorNode?.color ?? "var(--color-chart-neutral)"}
        strokeWidth={Math.max(linkWidth, 1)}
        strokeOpacity={Math.min(0.85, baseOpacity * multiplier)}
        className="cursor-default transition-[stroke-opacity] duration-200 ease-out"
        onMouseEnter={() => setHoverLink(index)}
        onMouseLeave={() => setHoverLink(null)}
      />
    );
  };

  return (
    <OriginalChartShell className={cx("h-[480px]", className)}>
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
          setHoverNode(null);
          setHoverLink(null);
          select(id);
        }}
      />
      <div className="min-h-0 w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <Sankey
            data={{
              nodes: resolvedNodes.map((node) => ({ name: node.name })),
              links: resolvedLinks,
            }}
            nodeWidth={12}
            nodePadding={14}
            linkCurvature={0.55}
            iterations={32}
            sort={false}
            node={renderNode}
            link={renderLink}
            margin={{ top: 2, right: 150, bottom: 2, left: 88 }}
          >
            <Tooltip content={() => null} />
          </Sankey>
        </ResponsiveContainer>
      </div>
      {axisLabels && (
        <div className="flex items-center justify-between pb-1 text-caption-1-medium text-text-tertiary">
          <span>{axisLabels[0]}</span>
          <span>{axisLabels[1]}</span>
        </div>
      )}
    </OriginalChartShell>
  );
}
