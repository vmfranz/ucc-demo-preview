"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Hammer, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const SUGGESTED = [
  {
    title: "Doctor retention",
    description: "Active, at-risk and churned clinics, with renewal rate and MRR trend.",
  },
  {
    title: "Profile Drive market performance",
    description: "Local-awareness spend and reach by market, this quarter.",
  },
  {
    title: "Webinar funnel conversion",
    description: "Registrations through attendance through upgrade, by topic.",
  },
];

export default function DashboardsPage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [drafting, setDrafting] = useState(false);

  function draftIt() {
    if (!prompt.trim() && !drafting) return;
    setDrafting(true);
    setTimeout(() => router.push("/dashboards/retention"), 700);
  }

  return (
    <AppShell title="Dashboards" subtitle="Ask for what you want to see — Cricket builds it from your company brain.">
      <Card className="border-uc-blue/25 p-7 sm:p-9">
        <h2 className="font-heading text-2xl font-bold text-navy">What do you want to see?</h2>
        <p className="mt-2 text-sm text-navy/55">Type what you wish you could see, in your own words. Cricket builds it from your brain.</p>
        <div className="mt-5 flex items-center gap-2 rounded-full border border-uc-blue/30 bg-white px-3 py-2.5">
          <Sparkles className="ml-2 h-4 w-4 shrink-0 text-uc-blue" />
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. doctor retention, by tier and market"
            className="flex-1 bg-transparent text-sm text-navy placeholder:text-navy/35 focus:outline-none"
            onKeyDown={(e) => e.key === "Enter" && draftIt()}
          />
          <Button size="sm" onClick={draftIt} disabled={drafting}>
            {drafting ? "Drafting…" : "Draft it"} <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-uc-blue">Ask your brain</p>
          <p className="font-heading text-lg font-bold text-navy">Not sure what to build?</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-navy/55">
            Cricket reads what is in your brain right now and suggests one dashboard worth having.
          </p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => router.push("/dashboards/retention")}>
            <Hammer className="h-3.5 w-3.5" /> Suggest one
          </Button>
        </Card>

        <Card className="p-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-uc-blue">Suggested dashboards</p>
          <p className="font-heading mb-3 text-lg font-bold text-navy">For your productivity</p>
          <div className="space-y-2.5">
            {SUGGESTED.map((s) => (
              <div
                key={s.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-navy/8 bg-cream/60 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-navy">{s.title}</p>
                  <p className="truncate text-[11px] text-navy/50">{s.description}</p>
                </div>
                <Button size="sm" className="shrink-0" onClick={() => router.push("/dashboards/retention")}>
                  Make <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
