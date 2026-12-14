"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { COMPANY_SNAPSHOT, PROACTIVE_SUGGESTIONS } from "@/lib/data";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";

export function HomeClient() {
  const { userId } = useSession();
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];
  const progressPct = Math.min(100, Math.round((COMPANY_SNAPSHOT.currentMRR / COMPANY_SNAPSHOT.targetMRR) * 100));

  return (
    <AppShell title={`Welcome back, ${currentUser.name}`} subtitle="Your AI chief executive officer is online and caught up.">
      <div className="grid h-[calc(100vh-176px)] min-h-[520px] grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        <ChatPanel />

        <div className="flex min-h-0 flex-col gap-5 overflow-y-auto pr-1">
          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading text-sm font-bold text-navy">Company pulse</p>
              <TrendingUp className="h-4 w-4 text-uc-blue" />
            </div>
            <p className="text-2xl font-bold text-navy">
              ${COMPANY_SNAPSHOT.currentMRR.toLocaleString()}
              <span className="ml-1 text-xs font-semibold text-navy/40">MRR</span>
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-mist">
              <div className="h-full rounded-full bg-uc-blue" style={{ width: `${progressPct}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] text-navy/50">
              {progressPct}% of the ${COMPANY_SNAPSHOT.targetMRR.toLocaleString()} target &middot; {COMPANY_SNAPSHOT.timeframeMonths}-month horizon
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-navy/8 pt-4 text-center">
              <div>
                <p className="font-heading text-lg font-bold text-navy">{COMPANY_SNAPSHOT.listings.toLocaleString()}</p>
                <p className="text-[11px] text-navy/50">Directory listings</p>
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-navy">{COMPANY_SNAPSHOT.payingClinics}</p>
                <p className="text-[11px] text-navy/50">Paying clinics</p>
              </div>
            </div>
          </Card>

          <div>
            <p className="mb-3 font-heading text-sm font-bold text-navy">Today&apos;s suggestions from Atlas</p>
            <div className="space-y-3">
              {PROACTIVE_SUGGESTIONS.map((s) => (
                <Link key={s.id} href={s.href}>
                  <Card className="group p-4 transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md">
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <Badge tone="blue">{s.impact}</Badge>
                    </div>
                    <p className="font-heading text-[13px] font-bold leading-snug text-navy">{s.title}</p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-navy/55">{s.body}</p>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-uc-blue">
                      {s.cta}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
