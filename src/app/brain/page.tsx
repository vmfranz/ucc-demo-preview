"use client";

import { useMemo, useState } from "react";
import { Lock, Users2 } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { BRAIN_SOURCES } from "@/lib/data";

type Filter = "all" | "shared" | "private";

export default function BrainPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const sources = useMemo(
    () => BRAIN_SOURCES.filter((s) => filter === "all" || s.visibility === filter),
    [filter]
  );

  return (
    <AppShell
      title="Company brain"
      subtitle="One shared memory, built from every connected source — with clear private vs. shared boundaries."
    >
      <BrainDiagram />

      <div className="mt-8 mb-4 flex items-center gap-2">
        {(
          [
            ["all", "All sources"],
            ["shared", "Shared with team"],
            ["private", "Private"],
          ] as [Filter, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={clsx(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              filter === key ? "border-navy bg-navy text-white" : "border-navy/15 text-navy/55 hover:border-uc-blue hover:text-uc-blue"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sources.map((s) => (
          <Card key={s.id} className="p-5">
            <div className="mb-2 flex items-start justify-between gap-2">
              <Badge tone="mist">{s.type}</Badge>
              {s.visibility === "shared" ? (
                <Badge tone="green">
                  <Users2 className="h-2.5 w-2.5" /> Shared
                </Badge>
              ) : (
                <Badge tone="amber">
                  <Lock className="h-2.5 w-2.5" /> Private &middot; {s.owner}
                </Badge>
              )}
            </div>
            <p className="font-heading text-sm font-bold text-navy">{s.name}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-navy/55">{s.description}</p>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

const DIAGRAM_WIDTH = 760;
const DIAGRAM_HEIGHT = 420;

function BrainDiagram() {
  const nodes = BRAIN_SOURCES;
  const radius = 300;
  const centerX = DIAGRAM_WIDTH / 2;
  const centerY = DIAGRAM_HEIGHT / 2;

  const positions = nodes.map((n, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return {
      node: n,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * 0.78 * Math.sin(angle),
    };
  });

  return (
    <Card
      className="relative mx-auto overflow-hidden p-0"
      style={{ width: DIAGRAM_WIDTH, height: DIAGRAM_HEIGHT, maxWidth: "100%" }}
    >
      <svg
        viewBox={`0 0 ${DIAGRAM_WIDTH} ${DIAGRAM_HEIGHT}`}
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {positions.map(({ node, x, y }) => (
          <line
            key={node.id}
            x1={centerX}
            y1={centerY}
            x2={x}
            y2={y}
            stroke={node.visibility === "shared" ? "#2A7FC2" : "#BC9B69"}
            strokeWidth={1.5}
            strokeDasharray={node.visibility === "private" ? "4 3" : undefined}
            opacity={0.35}
          />
        ))}
      </svg>

      <div
        className="absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-navy text-center text-white shadow-lg"
        style={{ left: centerX, top: centerY }}
      >
        <span className="font-heading text-sm font-bold">Atlas</span>
        <span className="text-[9px] text-white/60">shared brain</span>
      </div>

      {positions.map(({ node, x, y }) => (
        <div
          key={node.id}
          className="absolute w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-navy/10 bg-white px-2.5 py-2 text-center shadow-sm"
          style={{ left: x, top: y }}
        >
          <p className="line-clamp-2 text-[11px] font-bold leading-tight text-navy">{node.name}</p>
          <p
            className={clsx(
              "mt-0.5 text-[9px] font-semibold uppercase tracking-wide",
              node.visibility === "shared" ? "text-uc-blue" : "text-uc-gold"
            )}
          >
            {node.visibility === "shared" ? "Shared" : `Private · ${node.owner}`}
          </p>
        </div>
      ))}
    </Card>
  );
}
