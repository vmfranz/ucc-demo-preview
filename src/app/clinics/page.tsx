"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, Check, Globe } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { NEW_CLINIC_ID, NEW_CLINIC_TEMPLATE } from "@/lib/data";

const CREATE_STEPS = [
  "Crawling northridge-upper-cervical.example",
  "Extracting services, hours and bios",
  "Learning the clinic's voice from its own pages",
  "Building a dedicated knowledge space",
  "Spinning up the clinic agent",
];

export default function ClinicsPage() {
  const router = useRouter();
  const { clinicAgents, addClinicAgent } = useSession();
  const [url, setUrl] = useState(NEW_CLINIC_TEMPLATE.url);
  const [creating, setCreating] = useState(false);
  const [step, setStep] = useState(0);

  const alreadyExists = clinicAgents.some((c) => c.url === url.trim());

  useEffect(() => {
    if (!creating) return;
    if (step >= CREATE_STEPS.length) {
      const id = NEW_CLINIC_ID;
      if (!clinicAgents.some((c) => c.id === id)) {
        addClinicAgent({
          id,
          clinicName: NEW_CLINIC_TEMPLATE.clinicName,
          doctorName: NEW_CLINIC_TEMPLATE.doctorName,
          url: NEW_CLINIC_TEMPLATE.url,
          city: NEW_CLINIC_TEMPLATE.city,
          state: NEW_CLINIC_TEMPLATE.state,
          status: "active",
          pagesIndexed: 14,
          faqsLearned: 26,
          servicesFound: ["Upper Cervical adjustments", "Sports injury care", "New patient orientation"],
          lastSynced: "just now",
          summary:
            "Learned Northridge's hours, insurance list and new-patient process directly from their site, plus the tone Dr. Everly's front desk uses in email.",
        });
      }
      const t = setTimeout(() => router.push(`/clinics/${id}`), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [creating, step, addClinicAgent, clinicAgents, router]);

  return (
    <AppShell
      title="Clinic agents"
      subtitle="Atlas spins up a dedicated sub-agent and knowledge space for each clinic, starting from its website."
    >
      <Card className="mb-8 p-6">
        {!creating ? (
          <>
            <p className="mb-1 font-heading text-base font-bold text-navy">Create a new clinic agent</p>
            <p className="mb-4 text-xs text-navy/55">
              Give Atlas a clinic&apos;s website. It will crawl it, learn its services and voice, and stand up a
              scoped agent and knowledge space for that one practice.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-navy/15 bg-cream/60 px-3.5 py-2.5">
                <Globe className="h-4 w-4 text-navy/35" />
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-transparent text-sm text-navy focus:outline-none"
                  placeholder="e.g. northridge-upper-cervical.example"
                />
              </div>
              <Button
                disabled={alreadyExists || !url.trim()}
                onClick={() => {
                  setStep(0);
                  setCreating(true);
                }}
              >
                Create agent from this website <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            {alreadyExists ? (
              <p className="mt-2 text-xs text-uc-blue">Atlas already has an agent for this clinic — see it below.</p>
            ) : (
              <p className="mt-2 text-xs text-navy/40">
                Sample URL pre-filled for this preview: a fictional practice, Northridge Upper Cervical, on the
                reserved <code>.example</code> domain so it can never resolve to a real site.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="mb-4 font-heading text-base font-bold text-navy">Building {NEW_CLINIC_TEMPLATE.clinicName}&apos;s agent…</p>
            <ol className="space-y-3">
              {CREATE_STEPS.map((s, i) => {
                const state = i < step ? "done" : i === step ? "active" : "pending";
                return (
                  <li key={s} className="flex items-center gap-3">
                    <span
                      className={clsx(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold",
                        state === "done" && "border-uc-blue bg-uc-blue text-white",
                        state === "active" && "border-uc-blue text-uc-blue animate-pulse-dot",
                        state === "pending" && "border-navy/15 text-navy/25"
                      )}
                    >
                      {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <p className={clsx("text-sm", state === "pending" ? "text-navy/35" : "font-semibold text-navy")}>{s}</p>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </Card>

      <p className="mb-3 font-heading text-sm font-bold text-navy">Active clinic agents ({clinicAgents.length})</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clinicAgents.map((agent) => (
          <Card
            key={agent.id}
            onClick={() => router.push(`/clinics/${agent.id}`)}
            className="cursor-pointer p-5 transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md"
          >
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
        ))}
      </div>
    </AppShell>
  );
}
