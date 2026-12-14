"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Building2, Calendar, FileText, MessageCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";

const SAMPLE_QA = [
  {
    q: "Do you take new patients on Mondays?",
    a: "Yes — Monday morning is typically open for new-patient consultations. Call the office to confirm this week's slots.",
  },
  {
    q: "What happens at a first visit?",
    a: "A consultation, upper cervical imaging, and a review of your history. Most first visits run 60–90 minutes, and no adjustment happens on the first day.",
  },
  {
    q: "Do you accept my insurance?",
    a: "I know the insurance list published on the clinic's site — I can check it against your plan, but I'll always suggest confirming with the front desk before your visit.",
  },
];

export function ClinicDetailClient({ clinicId }: { clinicId: string }) {
  const router = useRouter();
  const { clinicAgents, ready } = useSession();
  const agent = clinicAgents.find((a) => a.id === clinicId);

  if (!agent) {
    return (
      <AppShell title="Clinic agent">
        <p className="text-sm text-navy/55">
          {ready
            ? "This clinic agent hasn't been created yet in this browser — go to Clinic agents and create it first."
            : "Loading…"}
        </p>
        <Button variant="secondary" size="sm" className="mt-4" onClick={() => router.push("/clinics")}>
          <ArrowLeft className="h-3.5 w-3.5" /> Back to clinic agents
        </Button>
      </AppShell>
    );
  }

  return (
    <AppShell title={agent.clinicName} subtitle={`${agent.doctorName} · ${agent.city}, ${agent.state}`}>
      <button
        onClick={() => router.push("/clinics")}
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/45 hover:text-uc-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All clinic agents
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <Card className="p-6">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist">
                  <Building2 className="h-6 w-6 text-uc-blue" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold text-navy">{agent.clinicName}&apos;s agent</p>
                  <p className="text-xs text-navy/50">Scoped only to this clinic&apos;s own data</p>
                </div>
              </div>
              <Badge tone="green">Active</Badge>
            </div>
            <p className="text-sm leading-relaxed text-navy/65">{agent.summary}</p>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-navy/8 pt-4 text-center">
              <div>
                <p className="font-heading text-lg font-bold text-navy">{agent.pagesIndexed}</p>
                <p className="text-[11px] text-navy/50">Pages indexed</p>
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-navy">{agent.faqsLearned}</p>
                <p className="text-[11px] text-navy/50">FAQs learned</p>
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-navy">{agent.servicesFound.length}</p>
                <p className="text-[11px] text-navy/50">Services found</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <p className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-navy">
              <MessageCircle className="h-4 w-4 text-uc-blue" /> Sample questions this agent can already answer
            </p>
            <div className="space-y-3">
              {SAMPLE_QA.map((qa) => (
                <div key={qa.q} className="rounded-xl bg-cream/60 p-3.5">
                  <p className="mb-1 text-[13px] font-semibold text-navy">&ldquo;{qa.q}&rdquo;</p>
                  <p className="text-[12px] leading-relaxed text-navy/60">{qa.a}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <p className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-navy">
              <BookOpen className="h-4 w-4 text-uc-blue" /> Knowledge space
            </p>
            <ul className="space-y-2">
              {agent.servicesFound.map((s) => (
                <li key={s} className="flex items-center gap-2 text-[13px] text-navy/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-uc-blue" />
                  {s}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <p className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-navy">
              <FileText className="h-4 w-4 text-uc-blue" /> Source
            </p>
            <p className="text-[13px] text-navy/60">{agent.url}</p>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-navy/40">
              <Calendar className="h-3 w-3" /> Last synced {agent.lastSynced}
            </p>
          </Card>

          <Card className="p-5 text-[11px] leading-relaxed text-navy/45">
            This clinic agent only sees {agent.clinicName}&apos;s own data. It doesn&apos;t have access to
            other clinics&apos; patients, pricing or relationship history.
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
