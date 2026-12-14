"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Home,
  LogOut,
  Plug,
  Store,
  Users2,
  Workflow,
} from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { PoweredByCricket } from "./PoweredByCricket";
import { FirstLookBadge } from "./FirstLookBadge";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";

const NAV_ITEMS = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/work", label: "Proactive work", icon: Workflow },
  { href: "/connections", label: "Connections", icon: Plug },
  { href: "/brain", label: "Company brain", icon: BrainCircuit },
  { href: "/clinics", label: "Clinic agents", icon: Building2 },
  { href: "/dashboard", label: "Dashboards", icon: BarChart3 },
  { href: "/plan", label: "Flag & plan", icon: ClipboardCheck },
  { href: "/store", label: "Store", icon: Store },
  { href: "/team", label: "Team space", icon: Users2 },
];

export function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { userId, setUserId, workspace, setWorkspace, ready } = useSession();

  useEffect(() => {
    if (ready && !userId) {
      setUserId("aaron");
    }
  }, [ready, userId, setUserId]);

  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];

  return (
    <div className="flex h-screen bg-cream">
      <aside className="flex h-screen w-[248px] shrink-0 flex-col overflow-y-auto bg-navy px-4 py-5">
        <div className="mb-6 flex items-center justify-between px-1">
          <Logo variant="reverse" width={136} />
        </div>
        <PoweredByCricket dark className="mb-6 w-fit" />

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                  active ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/8 hover:text-white/90"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2} style={{ color: active ? "#2A7FC2" : undefined }} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
          <WorkspaceToggle workspace={workspace} setWorkspace={setWorkspace} />
          <UserMenu currentUser={currentUser} onSignOut={() => router.push("/")} />
        </div>
      </aside>

      <div className="flex h-screen flex-1 flex-col overflow-hidden">
        <header className="flex shrink-0 items-center justify-between border-b border-navy/8 bg-white/70 px-8 py-5 backdrop-blur">
          <div>
            <h1 className="font-heading text-2xl font-bold text-navy">{title}</h1>
            {subtitle ? <p className="mt-0.5 text-sm text-navy/55">{subtitle}</p> : null}
          </div>
          <FirstLookBadge />
        </header>
        <main className="flex-1 overflow-y-auto px-8 py-7">{children}</main>
      </div>
    </div>
  );
}

function WorkspaceToggle({
  workspace,
  setWorkspace,
}: {
  workspace: "private" | "team";
  setWorkspace: (w: "private" | "team") => void;
}) {
  return (
    <div className="flex rounded-lg bg-white/10 p-1 text-xs font-semibold">
      <button
        onClick={() => setWorkspace("private")}
        className={clsx(
          "flex-1 rounded-md px-2 py-1.5 transition-colors",
          workspace === "private" ? "bg-white text-navy" : "text-white/60 hover:text-white"
        )}
      >
        Private space
      </button>
      <button
        onClick={() => setWorkspace("team")}
        className={clsx(
          "flex-1 rounded-md px-2 py-1.5 transition-colors",
          workspace === "team" ? "bg-white text-navy" : "text-white/60 hover:text-white"
        )}
      >
        Team space
      </button>
    </div>
  );
}

function UserMenu({
  currentUser,
  onSignOut,
}: {
  currentUser: { id: string; name: string; role: string; initials: string; color: string };
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const { setUserId } = useSession();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left hover:bg-white/8"
      >
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: currentUser.color }}
        >
          {currentUser.initials}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-white">{currentUser.name}</span>
          <span className="block truncate text-[11px] text-white/50">{currentUser.role}</span>
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-white/50" />
      </button>

      {open ? (
        <div className="absolute bottom-full left-0 z-20 mb-2 w-full rounded-xl border border-navy/10 bg-white p-1.5 shadow-lg">
          {TEAM_MEMBERS.map((member) => (
            <button
              key={member.id}
              onClick={() => {
                setUserId(member.id);
                setOpen(false);
              }}
              className={clsx(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold hover:bg-mist",
                member.id === currentUser.id ? "text-uc-blue" : "text-navy"
              )}
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </span>
              Switch to {member.name}
            </button>
          ))}
          <div className="my-1 h-px bg-navy/8" />
          <button
            onClick={onSignOut}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-navy/60 hover:bg-mist"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
