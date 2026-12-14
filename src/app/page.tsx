"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Users2 } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/Logo";
import { PoweredByCricket } from "@/components/PoweredByCricket";
import { FirstLookBadge } from "@/components/FirstLookBadge";
import { Card } from "@/components/ui/Card";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";
import { UserId } from "@/lib/types";

export default function SignInPage() {
  const router = useRouter();
  const { setUserId, setWorkspace } = useSession();
  const [selected, setSelected] = useState<UserId | null>(null);

  const selectedMember = TEAM_MEMBERS.find((m) => m.id === selected);

  function enter(workspace: "private" | "team") {
    if (!selected) return;
    setUserId(selected);
    setWorkspace(workspace);
    router.push("/home");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 py-12">
      <div className="mb-10 flex flex-col items-center gap-5 text-center">
        <Logo width={190} />
        <div>
          <p className="font-heading text-xl font-bold text-navy sm:text-2xl">
            UpperCervicalCare.com <span className="text-uc-blue">&times;</span> Cricket
          </p>
          <p className="mt-1 text-sm text-navy/55">A first look at your dedicated AI operating system</p>
        </div>
        <FirstLookBadge />
      </div>

      <Card className="w-full max-w-3xl p-8 sm:p-10">
        {!selected ? (
          <>
            <h1 className="font-heading text-center text-2xl font-bold text-navy sm:text-[28px]">
              Who&apos;s signing in?
            </h1>
            <p className="mx-auto mt-2 max-w-md text-center text-sm text-navy/55">
              Every teammate has a private space for their own work, plus the shared team space
              everyone at UpperCervicalCare.com can see.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelected(member.id)}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-navy/10 bg-cream/60 px-5 py-7 text-center transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:bg-mist hover:shadow-md"
                >
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white shadow-sm"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </span>
                  <span>
                    <span className="block font-heading text-lg font-bold text-navy">{member.name}</span>
                    <span className="block text-xs text-navy/50">{member.role}</span>
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-uc-blue opacity-0 transition-opacity group-hover:opacity-100">
                    Continue <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => setSelected(null)}
              className="mb-6 text-xs font-semibold text-navy/40 hover:text-uc-blue"
            >
              &larr; Not {selectedMember?.name}?
            </button>
            <div className="mb-7 flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full text-base font-bold text-white"
                style={{ backgroundColor: selectedMember?.color }}
              >
                {selectedMember?.initials}
              </span>
              <div>
                <h1 className="font-heading text-xl font-bold text-navy">Welcome back, {selectedMember?.name}</h1>
                <p className="text-sm text-navy/50">Choose a space to continue into</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <WorkspaceTile
                icon={<Lock className="h-5 w-5 text-uc-blue" />}
                title="Your private space"
                description={`Only ${selectedMember?.name} can see drafts, notes and conversations with Atlas kept here, until they're shared.`}
                onClick={() => enter("private")}
              />
              <WorkspaceTile
                icon={<Users2 className="h-5 w-5 text-uc-gold" />}
                title="UpperCervicalCare.com team space"
                description="Shared with Aaron, Billy and Jess — dashboards, approved plans and anything shared from a private space."
                onClick={() => enter("team")}
              />
            </div>
          </>
        )}
      </Card>

      <PoweredByCricket className="mt-10" />
    </div>
  );
}

function WorkspaceTile({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex flex-col items-start gap-3 rounded-2xl border border-navy/10 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-uc-blue hover:shadow-md"
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist">{icon}</span>
      <span className="font-heading text-base font-bold text-navy">{title}</span>
      <span className="text-xs leading-relaxed text-navy/55">{description}</span>
      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-uc-blue">
        Enter <ArrowRight className="h-3 w-3" />
      </span>
    </button>
  );
}
