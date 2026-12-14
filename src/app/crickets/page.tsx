"use client";

import { useState } from "react";
import Link from "next/link";
import { Bug, Building2, PlusCircle, Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Mascot } from "@/components/cricket/Mascot";
import { useSession } from "@/lib/session";

export default function CricketsPage() {
  const { clinicAgents, plan } = useSession();
  const [query, setQuery] = useState("");

  const filtered = clinicAgents.filter((a) => a.clinicName.toLowerCase().includes(query.toLowerCase()));

  return (
    <AppShell title="Crickets" subtitle="Atlas and every clinic cricket it has spun up, each with its own knowledge space.">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-navy/12 bg-white px-3.5 py-2 max-w-sm">
          <Search className="h-3.5 w-3.5 text-navy/35" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crickets"
            className="flex-1 bg-transparent text-sm text-navy placeholder:text-navy/35 focus:outline-none"
          />
        </div>
        <Link href="/crickets/new">
          <Button size="sm">
            <PlusCircle className="h-3.5 w-3.5" /> Add a cricket
          </Button>
        </Link>
      </div>

      <Link href="/crickets/team-room">
        <Card className="mb-5 flex items-center gap-3 border-uc-blue/30 bg-uc-blue-light/30 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy">
            <Mascot size={20} className="text-uc-gold" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-bold text-navy">Team room</p>
            <p className="truncate text-xs text-navy/55">
              Your crickets hand work to each other here. Type @name to ask one.
            </p>
          </div>
          {!plan.approved ? <Badge tone="amber">Needs your yes</Badge> : <Badge tone="green">All caught up</Badge>}
        </Card>
      </Link>

      <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-navy/35">Clinic crickets</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((agent) => (
          <Link key={agent.id} href={`/crickets/${agent.id}`}>
            <Card className="h-full p-5 transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md">
              <div className="mb-3 flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist">
                  <Building2 className="h-5 w-5 text-uc-blue" />
                </span>
                <Badge tone="green">Active</Badge>
              </div>
              <p className="font-heading text-sm font-bold text-navy">{agent.clinicName}</p>
              <p className="text-[11px] text-navy/45">
                {agent.doctorName} &middot; {agent.city}, {agent.state}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-navy/55">{agent.summary}</p>
              <div className="mt-3 flex items-center gap-3 border-t border-navy/8 pt-3 text-[11px] text-navy/45">
                <span>{agent.pagesIndexed} pages indexed</span>
                <span>&middot;</span>
                <span>{agent.faqsLearned} FAQs learned</span>
              </div>
            </Card>
          </Link>
        ))}
        {filtered.length === 0 ? (
          <Card className="col-span-full flex flex-col items-center gap-2 p-10 text-center">
            <Bug className="h-6 w-6 text-navy/20" />
            <p className="text-sm font-semibold text-navy/50">No crickets match &ldquo;{query}&rdquo;</p>
          </Card>
        ) : null}
      </div>
    </AppShell>
  );
}
