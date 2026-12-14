"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, Bug, ClipboardCheck, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Mascot } from "@/components/cricket/Mascot";
import { BRAIN_SOURCES, PROACTIVE_SUGGESTIONS, TEAM_MEMBERS } from "@/lib/data";
import { useSession } from "@/lib/session";
import { useAgent } from "@/lib/agent";

const QUICK_START = [
  { label: "Build a dashboard", href: "/dashboards", icon: BarChart3 },
  { label: "Check in on a clinic cricket", href: "/crickets", icon: Bug },
  { label: "Teach Cricket more", href: "/brain", icon: BrainCircuit },
  { label: "Review what needs your yes", href: "/crickets/team-room", icon: ClipboardCheck },
];

export function HomeClient() {
  const { userId } = useSession();
  const { send, setOpen } = useAgent();
  const [prompt, setPrompt] = useState("");
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];
  const whatChanged = PROACTIVE_SUGGESTIONS[0];

  function submitPrompt(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim()) return;
    send(prompt);
    setOpen(true);
    setPrompt("");
  }

  return (
    <AppShell title="Home">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-center text-3xl font-bold text-navy">Welcome, {currentUser.name}.</h1>

        <form
          onSubmit={submitPrompt}
          className="mx-auto mt-7 flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3 py-2.5 shadow-sm"
        >
          <Sparkles className="ml-2 h-4 w-4 shrink-0 text-uc-blue" />
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Atlas anything, or tell it what to do next…"
            className="flex-1 bg-transparent text-sm text-navy placeholder:text-navy/35 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!prompt.trim()}
            className="flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-opacity disabled:opacity-40"
          >
            Ask Atlas <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        <Link href={whatChanged.href}>
          <Card className="group mt-8 p-5 transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-navy/35">
                  What changed this week
                </p>
                <p className="font-heading text-base font-bold text-navy">{whatChanged.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-navy/55">{whatChanged.body}</p>
              </div>
              <Badge tone="blue" className="shrink-0">
                {whatChanged.impact}
              </Badge>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-uc-blue">
              {whatChanged.cta}
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Card>
        </Link>

        <Link
          href="/brain"
          className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-navy/40 hover:text-uc-blue"
        >
          <Mascot size={13} className="text-uc-gold" />
          From your company brain &middot; {BRAIN_SOURCES.length} sources
        </Link>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_START.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-navy/8 bg-white px-3 py-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-uc-blue group-hover:bg-uc-blue group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[12px] font-semibold leading-tight text-navy">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-navy/35">More from Atlas</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PROACTIVE_SUGGESTIONS.slice(1).map((s) => (
              <Link key={s.id} href={s.href}>
                <Card className="group h-full p-4 transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md">
                  <Badge tone="blue" className="mb-1.5">
                    {s.impact}
                  </Badge>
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
    </AppShell>
  );
}
