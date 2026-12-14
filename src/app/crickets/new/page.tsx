"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Globe } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { NEW_CLINIC_ID, NEW_CLINIC_TEMPLATE } from "@/lib/data";

const CREATE_STEPS = [
  "Crawling northridge-upper-cervical.example",
  "Extracting services, hours and bios",
  "Learning the clinic's voice from its own pages",
  "Building a dedicated knowledge space",
  "Spinning up the clinic cricket",
];

export default function AddCricketPage() {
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
      const t = setTimeout(() => router.push(`/crickets/${id}`), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [creating, step, addClinicAgent, clinicAgents, router]);

  return (
    <AppShell title="Add a cricket" subtitle="Give Atlas a clinic's website — it spins up a scoped cricket and knowledge space for that practice.">
      <button
        onClick={() => router.push("/crickets")}
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/45 hover:text-uc-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All crickets
      </button>

      <Card className="p-6 sm:p-8">
        {!creating ? (
          <>
            <p className="mb-1 font-heading text-base font-bold text-navy">Create a new clinic cricket</p>
            <p className="mb-4 text-xs text-navy/55">
              It will crawl the site, learn its services and voice, and stand up a scoped cricket and knowledge
              space for that one practice.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-navy/15 bg-cream/60 px-4 py-2.5">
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
                Create cricket from this website <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            {alreadyExists ? (
              <p className="mt-2 text-xs text-uc-blue">There&apos;s already a cricket for this clinic — see it in the list.</p>
            ) : (
              <p className="mt-2 text-xs text-navy/40">
                Sample URL pre-filled for this preview: a fictional practice on the reserved{" "}
                <code>.example</code> domain so it can never resolve to a real site.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="mb-4 font-heading text-base font-bold text-navy">Building {NEW_CLINIC_TEMPLATE.clinicName}&apos;s cricket…</p>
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
    </AppShell>
  );
}
