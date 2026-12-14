"use client";

import { useEffect, useMemo, useState } from "react";
import { BrainCircuit, Database, Lock, Upload, Users2 } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BRAIN_SOURCES, CONNECTIONS } from "@/lib/data";

type Tab = "brain" | "sources";
type Filter = "all" | "shared" | "private";

const CONNECTOR_CHIPS = CONNECTIONS.slice(0, 4);

export default function BrainPage() {
  const [tab, setTab] = useState<Tab>("brain");
  const [filter, setFilter] = useState<Filter>("all");
  const [siteInput, setSiteInput] = useState("");
  const [factCount, setFactCount] = useState(1284);

  useEffect(() => {
    const t = setInterval(() => setFactCount((c) => c + Math.floor(Math.random() * 3) + 1), 1800);
    return () => clearInterval(t);
  }, []);

  const sources = useMemo(
    () => BRAIN_SOURCES.filter((s) => filter === "all" || s.visibility === filter),
    [filter]
  );

  return (
    <AppShell title="Company brain" subtitle="One shared memory, built from every connected source.">
      <div className="mb-6 flex items-center gap-5 border-b border-navy/8">
        <TabButton active={tab === "brain"} onClick={() => setTab("brain")} icon={<BrainCircuit className="h-3.5 w-3.5" />}>
          Brain
        </TabButton>
        <TabButton active={tab === "sources"} onClick={() => setTab("sources")} icon={<Database className="h-3.5 w-3.5" />}>
          Sources
        </TabButton>
      </div>

      {tab === "brain" ? (
        <>
          <BrainDiagram />
          <p className="mx-auto mt-4 max-w-lg text-center text-xs text-navy/45">
            Clear private vs. shared boundaries — a dashed line means only one person can see that source until
            they share it.
          </p>
        </>
      ) : (
        <div className="space-y-6">
          <Card className="p-6 sm:p-7">
            <p className="font-heading mb-5 text-lg font-bold text-navy">Teach Cricket your company</p>
            <div className="space-y-5">
              <SetupStep n={1} label="Link your company site, or say what you do">
                <div className="flex items-center gap-2">
                  <input
                    value={siteInput}
                    onChange={(e) => setSiteInput(e.target.value)}
                    placeholder="Paste your website, or say what you do in a sentence or two"
                    className="flex-1 rounded-full border border-navy/15 bg-cream/60 px-4 py-2.5 text-sm text-navy placeholder:text-navy/35 focus:outline-none"
                  />
                  <Button size="sm">Save</Button>
                </div>
              </SetupStep>
              <SetupStep n={2} label="Connect where your knowledge lives">
                <div className="flex flex-wrap items-center gap-2">
                  {CONNECTOR_CHIPS.map((c) => (
                    <span
                      key={c.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-white px-3 py-1.5 text-xs font-semibold text-navy"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
                      {c.name}
                    </span>
                  ))}
                  <span className="text-xs font-semibold text-uc-blue">More apps</span>
                </div>
              </SetupStep>
              <SetupStep n={3} label="Drop in files">
                <div className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-navy/15 py-7 text-center">
                  <Upload className="h-4 w-4 text-navy/30" />
                  <p className="text-xs text-navy/45">Drop files or a folder here, or click to choose</p>
                </div>
              </SetupStep>
            </div>
          </Card>

          <Card className="flex items-center gap-3 border-uc-blue/20 bg-uc-blue-light/40 p-4">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-uc-blue opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-uc-blue" />
            </span>
            <p className="text-xs font-semibold text-navy">
              Learning live &middot; <span className="font-heading text-sm font-bold">{factCount.toLocaleString()}</span> facts
              learned and counting
            </p>
          </Card>

          <div className="flex items-center gap-2">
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
        </div>
      )}
    </AppShell>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex items-center gap-1.5 border-b-2 px-1 pb-3 text-sm font-bold transition-colors",
        active ? "border-navy text-navy" : "border-transparent text-navy/40 hover:text-navy/70"
      )}
    >
      {icon}
      {children}
    </button>
  );
}

function SetupStep({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
        {n}
      </span>
      <div className="flex-1">
        <p className="mb-2 text-sm font-semibold text-navy">{label}</p>
        {children}
      </div>
    </div>
  );
}

const DIAGRAM_WIDTH = 760;
const DIAGRAM_HEIGHT = 480;

function BrainDiagram() {
  const nodes = BRAIN_SOURCES;
  const radius = 260;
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
