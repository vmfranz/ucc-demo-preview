"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Crown,
  Headset,
  LifeBuoy,
  Megaphone,
  Settings2,
  ShoppingCart,
} from "lucide-react";
import clsx from "clsx";
import { Mascot } from "@/components/cricket/Mascot";
import { BlobBackground } from "@/components/cricket/BlobBackground";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS, CONNECTIONS } from "@/lib/data";
import { UserId } from "@/lib/types";

const STEPS = ["Profile", "Role", "Connect apps"] as const;

const ROLE_OPTIONS = [
  { id: "founder", label: "Founder or owner", icon: Crown, color: "#F1E8D9" },
  { id: "leadership", label: "Executive or leadership", icon: Briefcase, color: "#E7F3FA" },
  { id: "sales", label: "Sales", icon: ShoppingCart, color: "#FCE8E6" },
  { id: "marketing", label: "Marketing", icon: Megaphone, color: "#F1E8D9" },
  { id: "operations", label: "Operations", icon: Settings2, color: "#E2EFF8" },
  { id: "support", label: "Customer support", icon: LifeBuoy, color: "#E7F3FA" },
  { id: "success", label: "Customer success", icon: Headset, color: "#E2F6EC" },
  { id: "engineering", label: "Engineering", icon: Code2, color: "#EDEAFB" },
];

const DEFAULT_ROLE: Record<UserId, string> = { aaron: "founder", billy: "founder", jess: "marketing" };

const CONNECT_APPS = CONNECTIONS.slice(0, 4);

export default function OnboardingPage() {
  const router = useRouter();
  const { setUserId } = useSession();
  const [step, setStep] = useState(0);
  const [selectedUser, setSelectedUser] = useState<UserId | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const selectedMember = TEAM_MEMBERS.find((m) => m.id === selectedUser);

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => {
      if (selectedUser) setUserId(selectedUser);
      router.push("/home");
    }, 1800);
    return () => clearTimeout(t);
  }, [loading, router, selectedUser, setUserId]);

  function continueFrom(current: number) {
    if (current === 0) {
      if (!selectedUser) return;
      setRole((r) => r ?? DEFAULT_ROLE[selectedUser]);
      setStep(1);
    } else if (current === 1) {
      if (!role) return;
      setStep(2);
    } else {
      setLoading(true);
    }
  }

  if (loading) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center">
        <BlobBackground />
        <div className="flex items-end gap-5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="animate-bounce-soft flex h-14 w-14 items-center justify-center rounded-full bg-navy shadow-md"
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              <Mascot size={26} className="text-uc-gold" />
            </span>
          ))}
        </div>
        <h1 className="font-heading mt-8 text-2xl font-bold text-navy">
          Getting your home ready, {selectedMember?.name}
        </h1>
        <p className="mt-2 text-sm text-navy/50">Setting up Cricket for {selectedMember?.name}</p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-10">
      <BlobBackground />

      <div className="w-full max-w-[900px] overflow-hidden rounded-[28px] border border-navy/8 bg-white shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px]">
          <div className="p-8 sm:p-10">
            <div className="mb-6 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-heading text-sm font-bold text-navy">
                <Mascot size={20} className="text-uc-gold" />
                Cricket
              </span>
              <Stepper step={step} />
            </div>

            {step === 0 && (
              <>
                <h1 className="font-heading text-2xl font-bold text-navy">Welcome! Let&apos;s set up your profile</h1>
                <p className="mt-2 text-sm text-navy/55">
                  Tell Cricket who you are. You can change any of this later.
                </p>
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {TEAM_MEMBERS.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => setSelectedUser(member.id)}
                      className={clsx(
                        "flex flex-col items-center gap-2.5 rounded-2xl border px-4 py-6 text-center transition-all",
                        selectedUser === member.id
                          ? "border-uc-blue bg-mist shadow-sm"
                          : "border-navy/10 bg-cream/50 hover:border-uc-blue/50 hover:bg-mist/60"
                      )}
                    >
                      <span
                        className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white shadow-sm"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.initials}
                      </span>
                      <span>
                        <span className="block font-heading text-sm font-bold text-navy">{member.name}</span>
                        <span className="block text-[11px] text-navy/50">{member.role}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h1 className="font-heading text-2xl font-bold text-navy">What best describes your role?</h1>
                <p className="mt-2 text-sm text-navy/55">Cricket starts your home and your apps from it.</p>
                <div className="mt-6 max-h-[280px] space-y-1 overflow-y-auto pr-1">
                  {ROLE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setRole(opt.id)}
                        className={clsx(
                          "flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                          role === opt.id ? "border-uc-blue bg-mist" : "border-transparent hover:bg-cream"
                        )}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: opt.color }}
                        >
                          <Icon className="h-4 w-4 text-navy/70" />
                        </span>
                        <span className="flex-1 text-sm font-semibold text-navy">{opt.label}</span>
                        <span
                          className={clsx(
                            "flex h-4 w-4 items-center justify-center rounded-full border-2",
                            role === opt.id ? "border-uc-blue bg-uc-blue" : "border-navy/20"
                          )}
                        >
                          {role === opt.id ? <Check className="h-2.5 w-2.5 text-white" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h1 className="font-heading text-2xl font-bold text-navy">Connect your apps</h1>
                <p className="mt-2 text-sm text-navy/55">
                  Cricket learns from what you connect. You can add more any time from Tools.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {CONNECT_APPS.map((app) => (
                    <button
                      key={app.id}
                      onClick={() => setConnected((prev) => ({ ...prev, [app.id]: !prev[app.id] }))}
                      className={clsx(
                        "flex items-center gap-2.5 rounded-xl border px-3 py-3 text-left transition-colors",
                        connected[app.id] ? "border-uc-blue bg-mist" : "border-navy/10 hover:border-uc-blue/40"
                      )}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${app.color}1a` }}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: app.color }} />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-xs font-semibold text-navy">{app.name}</span>
                      {connected[app.id] ? <Check className="h-3.5 w-3.5 shrink-0 text-uc-blue" /> : null}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="mt-8 flex items-center justify-between">
              {step > 0 ? (
                <Button variant="secondary" size="sm" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft className="h-3.5 w-3.5" /> Back
                </Button>
              ) : (
                <span />
              )}
              <Button
                size="sm"
                disabled={step === 0 ? !selectedUser : step === 1 ? !role : false}
                onClick={() => continueFrom(step)}
              >
                Continue <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="relative hidden items-center justify-center overflow-hidden bg-mist p-6 md:flex">
            {step === 0 && (
              <div className="text-center">
                <span
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md"
                  style={{ backgroundColor: selectedMember?.color ?? "#2A7FC2" }}
                >
                  {selectedMember ? selectedMember.initials : <Mascot size={34} className="text-white" />}
                </span>
                <p className="font-heading mt-4 text-lg font-bold text-navy">Hi there!</p>
                <p className="mt-1 text-xs text-navy/45">{selectedMember?.name ?? "Your name goes here"}</p>
              </div>
            )}
            {step === 1 && (
              <div className="relative h-full w-full">
                <FloatingChip className="left-3 top-6" color="#2A7FC2" />
                <FloatingChip className="right-3 top-3" color="#BC9B69" />
                <FloatingChip className="bottom-10 left-6" color="#10334C" />
                <FloatingChip className="bottom-6 right-6" color="#2A7FC2" />
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy shadow-md">
                    <Mascot size={30} className="text-uc-gold" />
                  </span>
                  <span className="mt-2 rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-white">
                    {selectedMember?.name}
                  </span>
                  <span className="mt-2 rounded-full border border-navy/10 bg-white px-2.5 py-1 text-[10px] font-semibold text-navy/50 shadow-sm">
                    Pick a role
                  </span>
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="grid grid-cols-2 gap-3">
                {CONNECT_APPS.map((app) => (
                  <span
                    key={app.id}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-navy/10 bg-white shadow-sm"
                  >
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: app.color }} />
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-semibold text-navy/35">
      {STEPS.map((label, i) => (
        <span key={label} className={clsx("flex items-center gap-1.5", i === step && "text-navy")}>
          <span
            className={clsx(
              "h-1.5 w-1.5 rounded-full",
              i < step ? "bg-uc-blue" : i === step ? "bg-navy" : "bg-navy/15"
            )}
          />
          Step {i + 1} of 3: {label}
        </span>
      ))}
    </div>
  );
}

function FloatingChip({ className, color }: { className: string; color: string }) {
  return (
    <span
      className={clsx("absolute flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md", className)}
    >
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
    </span>
  );
}
