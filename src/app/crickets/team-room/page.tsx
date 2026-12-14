"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  MessageCircleQuestion,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Mascot } from "@/components/cricket/Mascot";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";
import { getScriptedReply } from "@/lib/chatScript";

const PLAN_STEPS = [
  "Segment the 9 clinics by cancellation reason",
  "Draft a personalized win-back email and a short call script for Jess",
  "Offer a 60-day reactivation window at each clinic's prior rate — no surprise increase",
  "Track reactivation over 30 days and report back before proposing anything wider",
];

function HandoffPill({ from, to, note }: { from: string; to: string; note: string }) {
  return (
    <div className="my-2.5 flex flex-wrap items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-[11px] font-semibold text-navy/70">
      <ArrowRight className="h-3 w-3 text-uc-blue" />
      <span className="font-bold text-navy">{from}</span>
      <span className="text-navy/40">to</span>
      <span className="font-bold text-navy">{to}</span>
      <span className="text-navy/55">: {note}</span>
    </div>
  );
}

function CricketMessage({ name, color, text }: { name: string; color: string; text: string }) {
  return (
    <div className="flex gap-2.5">
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {name === "Atlas" ? <Mascot size={14} className="text-uc-gold" /> : name.slice(0, 2).toUpperCase()}
      </span>
      <div className="flex-1">
        <p className="mb-0.5 text-[11px] font-bold text-navy/50">{name}</p>
        <p className="max-w-xl rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-navy shadow-sm">
          {text}
        </p>
      </div>
    </div>
  );
}

export default function TeamRoomPage() {
  const { userId, plan, approvePlan, resetPlan } = useSession();
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];
  const [askOpen, setAskOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [thread, setThread] = useState<{ q: string; a: string }[]>([]);

  function ask() {
    const q = question.trim();
    if (!q) return;
    setThread((prev) => [...prev, { q, a: getScriptedReply(q, prev.length) }]);
    setQuestion("");
  }

  return (
    <AppShell
      title="Team room"
      subtitle="Your crickets hand work to each other here. Type @name to ask one."
      headerExtra={!plan.approved ? <Badge tone="amber">Needs your yes</Badge> : <Badge tone="green">All caught up</Badge>}
    >
      <Link href="/crickets" className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/45 hover:text-uc-blue">
        <ArrowLeft className="h-3.5 w-3.5" /> All crickets
      </Link>

      <Card className="p-6 sm:p-7">
        <p className="mb-4 text-center text-[11px] font-semibold text-navy/35">Today, 9:02 AM</p>

        <CricketMessage
          name="Atlas"
          color="#10334C"
          text="Overnight: 9 of our last 15 cancellations in the past 90 days never saw a save offer. Draft plan is ready for your review."
        />
        <HandoffPill from="Atlas" to="Outreach cricket" note="draft the win-back email and call script for the 9 clinics." />
        <div className="ml-9 mb-2.5 flex items-center gap-2.5 rounded-xl border border-navy/8 bg-white px-3.5 py-2.5 shadow-sm">
          <span className="h-2 w-2 shrink-0 animate-pulse-dot rounded-full bg-uc-blue" />
          <div>
            <p className="text-[11px] text-navy/45">Outreach cricket &middot; working on it</p>
            <p className="text-[13px] font-semibold text-navy">Drafting a win-back sequence for 9 clinics</p>
          </div>
        </div>
        <CricketMessage
          name="Outreach cricket"
          color="#2A7FC2"
          text="Draft ready — three emails personalized by churn reason, plus a short call script. Nothing sends without approval."
        />
        <HandoffPill from="Atlas" to="Rivermist cricket" note="flag if Dr. Dunmore logs back into the portal before we reach out." />
        <CricketMessage
          name="Rivermist cricket"
          color="#BC9B69"
          text="Got it — I'll post here the moment there's portal activity."
        />

        <div className="mt-4 text-center">
          <Link href="/crickets/outreach-task" className="text-xs font-semibold text-uc-blue hover:underline">
            View the outreach draft in motion →
          </Link>
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <div className="mb-4 flex items-start gap-3 rounded-2xl bg-uc-gold-light/50 p-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-uc-gold" />
          <p className="text-sm leading-relaxed text-navy/75">
            <span className="font-bold text-navy">Atlas flagged this: </span>
            9 of our last 15 cancellations in the last 90 days never received a save offer before they left.
            There&apos;s no documented win-back process today.
          </p>
        </div>

        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="font-heading text-lg font-bold text-navy">Proposed plan: a churn win-back sequence</p>
            <p className="mt-1 text-xs text-navy/50">Atlas is proposing this — it will not run until a human approves it.</p>
          </div>
          <Badge tone={plan.approved ? "green" : "amber"}>{plan.approved ? "Approved" : "Needs your yes"}</Badge>
        </div>

        <ol className="mb-6 space-y-3">
          {PLAN_STEPS.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  plan.approved ? "bg-uc-blue text-white" : "bg-mist text-navy/50"
                }`}
              >
                {plan.approved ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <p className="text-sm leading-relaxed text-navy/75">{step}</p>
            </li>
          ))}
        </ol>

        {!plan.approved ? (
          <div className="flex flex-wrap items-center gap-3 border-t border-navy/8 pt-5">
            <Button onClick={() => approvePlan(currentUser.name)}>
              <ShieldCheck className="h-4 w-4" /> Approve
            </Button>
            <Button variant="secondary" onClick={() => setAskOpen((v) => !v)}>
              <MessageCircleQuestion className="h-4 w-4" /> Ask a question first
            </Button>
            <span className="flex items-center gap-1.5 text-[11px] text-navy/40">
              <Lock className="h-3 w-3" /> Nothing executes until approved
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/8 pt-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Approved by {plan.approvedBy} &middot; {plan.approvedAt}
            </p>
            <Button variant="ghost" size="sm" onClick={resetPlan}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset for demo
            </Button>
          </div>
        )}

        {askOpen && !plan.approved ? (
          <div className="mt-5 border-t border-navy/8 pt-5">
            <div className="mb-3 space-y-3">
              {thread.map((t, i) => (
                <div key={i} className="space-y-1.5">
                  <p className="text-sm font-semibold text-navy">{t.q}</p>
                  <p className="rounded-xl bg-mist p-3 text-[13px] leading-relaxed text-navy/70">{t.a}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask();
              }}
              className="flex items-center gap-2"
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. What happens if a clinic declines the offer?"
                className="flex-1 rounded-full border border-navy/15 bg-cream/60 px-4 py-2.5 text-sm text-navy focus:outline-none"
              />
              <Button type="submit" size="md" disabled={!question.trim()}>
                Ask
              </Button>
            </form>
          </div>
        ) : null}
      </Card>
    </AppShell>
  );
}
