"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plug } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CONNECTIONS } from "@/lib/data";

export default function ConnectionsPage() {
  const [connected, setConnected] = useState<Record<string, boolean>>(
    Object.fromEntries(CONNECTIONS.map((c) => [c.id, c.connected]))
  );

  const connectedCount = Object.values(connected).filter(Boolean).length;

  return (
    <AppShell
      title="Connections"
      subtitle="One-click connections that feed Atlas's shared company brain."
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-navy/55">
          <span className="font-bold text-navy">{connectedCount}</span> of {CONNECTIONS.length} connected
        </p>
        <Link href="/brain">
          <Button variant="secondary" size="sm">
            View the company brain <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CONNECTIONS.map((c) => {
          const isConnected = connected[c.id];
          return (
            <Card key={c.id} className="flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${c.color}1a` }}
                >
                  <Plug className="h-5 w-5" style={{ color: c.color }} />
                </span>
                {isConnected ? (
                  <Badge tone="green">
                    <Check className="h-2.5 w-2.5" /> Connected
                  </Badge>
                ) : (
                  <Badge tone="neutral">Not connected</Badge>
                )}
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-navy">{c.name}</p>
                <p className="text-[11px] text-navy/40">
                  {c.vendor} &middot; {c.category}
                </p>
              </div>
              <p className="flex-1 text-[12px] leading-relaxed text-navy/55">{c.description}</p>
              <Button
                variant={isConnected ? "secondary" : "primary"}
                size="sm"
                className="w-full justify-center"
                onClick={() => setConnected((prev) => ({ ...prev, [c.id]: !prev[c.id] }))}
              >
                {isConnected ? "Manage" : "Connect in one click"}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className={clsx("mt-6 p-5 text-xs text-navy/50")}>
        This is a first look — real connections will ask for the usual authorized, read-only
        access under our governance guardrails before anything is wired up.
      </Card>
    </AppShell>
  );
}
