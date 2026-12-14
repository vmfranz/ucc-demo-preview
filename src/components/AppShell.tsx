"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Bell,
  BrainCircuit,
  Bug,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  CreditCard,
  KeyRound,
  LogOut,
  Mail,
  MessageSquareText,
  Palette,
  Plug,
  PlusCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users2,
} from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { Mascot } from "./cricket/Mascot";
import { AgentPanel } from "./AgentPanel";
import { FirstLookBadge } from "./FirstLookBadge";
import { useSession } from "@/lib/session";
import { useAgent } from "@/lib/agent";
import { TEAM_MEMBERS } from "@/lib/data";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  badge?: number;
}

const WORKSPACE_ITEMS: NavItem[] = [
  { href: "/home", label: "Home", icon: Sparkles },
  { href: "/dashboards", label: "Dashboards", icon: BarChart3 },
  { href: "/brain", label: "Company brain", icon: BrainCircuit },
];

const CRICKET_ITEMS: NavItem[] = [
  { href: "/crickets", label: "All crickets", icon: Bug },
  { href: "/crickets/new", label: "Add a cricket", icon: PlusCircle },
];

const TOOL_ITEMS: NavItem[] = [{ href: "/tools", label: "All tools", icon: Plug }, { href: "/store", label: "Store", icon: ShoppingBag }];

const PINNED_TOOLS: NavItem[] = [
  { href: "/tools", label: "Email & campaigns", icon: Mail, badge: 2 },
  { href: "/tools", label: "Team chat", icon: MessageSquareText, badge: 1 },
];

const ADMIN_ITEMS: NavItem[] = [
  { href: "/admin/team", label: "Team", icon: Users2 },
  { href: "/admin/licenses", label: "Licenses", icon: KeyRound },
  { href: "/admin/brand", label: "Brand", icon: Palette },
  { href: "/admin/usage-billing", label: "Usage and billing", icon: CreditCard },
  { href: "/admin/security", label: "Security", icon: ShieldCheck },
];

const ALL_NAV = [...WORKSPACE_ITEMS, ...CRICKET_ITEMS, ...TOOL_ITEMS, ...ADMIN_ITEMS];

export function AppShell({
  children,
  title,
  subtitle,
  headerExtra,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  headerExtra?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { userId, setUserId, ready } = useSession();
  const { setOpen: setAgentOpen } = useAgent();
  const [collapsed, setCollapsed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (ready && !userId) setUserId("aaron");
  }, [ready, userId, setUserId]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if (e.key === "Escape") setPaletteOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];

  return (
    <div className="flex h-screen bg-cream">
      <aside
        className={clsx(
          "flex h-screen shrink-0 flex-col overflow-y-auto overflow-x-hidden bg-navy transition-[width] duration-200",
          collapsed ? "w-[76px] px-2.5 py-5" : "w-[264px] px-3.5 py-5"
        )}
      >
        <div className={clsx("mb-5 flex items-center gap-2 px-1", collapsed && "justify-center")}>
          {!collapsed ? (
            <>
              <Logo variant="reverse" width={118} />
            </>
          ) : (
            <Mascot size={26} className="text-uc-gold" />
          )}
        </div>

        {!collapsed ? (
          <button
            onClick={() => setPaletteOpen(true)}
            className="mb-2 flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-2 text-left text-xs font-semibold text-white/55 hover:bg-white/12"
          >
            <Search className="h-3.5 w-3.5" />
            Search…
            <span className="ml-auto rounded-md bg-white/10 px-1.5 py-0.5 text-[10px]">Ctrl K</span>
          </button>
        ) : (
          <button
            onClick={() => setPaletteOpen(true)}
            className="mb-2 flex items-center justify-center rounded-full bg-white/8 p-2.5 text-white/55 hover:bg-white/12"
          >
            <Search className="h-4 w-4" />
          </button>
        )}

        <button
          onClick={() => setAgentOpen(true)}
          className={clsx(
            "mb-4 flex items-center gap-2 rounded-full bg-uc-blue/90 px-3.5 py-2 text-xs font-bold text-white hover:bg-uc-blue",
            collapsed && "justify-center px-2.5"
          )}
        >
          <Mascot size={14} className="text-white" />
          {!collapsed && "Assistant"}
        </button>

        <nav className="flex-1 space-y-5">
          <NavSection label="Workspace" items={WORKSPACE_ITEMS} pathname={pathname} collapsed={collapsed} />
          <NavSection label="Crickets" items={CRICKET_ITEMS} pathname={pathname} collapsed={collapsed} />
          <div>
            <NavSection label="Tools" items={TOOL_ITEMS} pathname={pathname} collapsed={collapsed} />
            {!collapsed ? (
              <div className="mt-1 space-y-0.5">
                {PINNED_TOOLS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-white/45 hover:bg-white/8 hover:text-white/80"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge ? (
                        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-uc-gold px-1 text-[9px] font-bold text-white">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
          <NavSection label="Admin" items={ADMIN_ITEMS} pathname={pathname} collapsed={collapsed} />
        </nav>

        <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5">
          <button
            onClick={() => setCollapsed((v) => !v)}
            className={clsx(
              "flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-white/40 hover:bg-white/8 hover:text-white/70",
              collapsed && "justify-center"
            )}
          >
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
            {!collapsed && "Collapse"}
          </button>
          <UserMenu currentUser={currentUser} collapsed={collapsed} onSignOut={() => router.push("/")} />
        </div>
      </aside>

      <div className="flex h-screen flex-1 flex-col overflow-hidden">
        <header className="flex shrink-0 items-center justify-between border-b border-navy/8 bg-white/70 px-8 py-5 backdrop-blur">
          <div>
            <h1 className="font-heading text-2xl font-bold text-navy">{title}</h1>
            {subtitle ? <p className="mt-0.5 text-sm text-navy/55">{subtitle}</p> : null}
          </div>
          <div className="flex items-center gap-3">
            {headerExtra}
            <FirstLookBadge />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto px-8 py-7">{children}</main>
      </div>

      <AgentPanel />
      {paletteOpen ? <CommandPalette onClose={() => setPaletteOpen(false)} /> : null}
    </div>
  );
}

function NavSection({
  label,
  items,
  pathname,
  collapsed,
}: {
  label: string;
  items: NavItem[];
  pathname: string | null;
  collapsed: boolean;
}) {
  return (
    <div>
      {!collapsed ? <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-wider text-white/30">{label}</p> : null}
      <div className="space-y-0.5">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/tools" && pathname?.startsWith(item.href + "/"));
          const Icon = item.icon;
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                collapsed && "justify-center px-2.5",
                active ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/8 hover:text-white/90"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" style={{ color: active ? "#2A7FC2" : undefined }} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function UserMenu({
  currentUser,
  collapsed,
  onSignOut,
}: {
  currentUser: { id: string; name: string; role: string; initials: string; color: string };
  collapsed: boolean;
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
        className={clsx(
          "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left hover:bg-white/8",
          collapsed && "justify-center px-0"
        )}
      >
        <span className="relative shrink-0">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: currentUser.color }}
          >
            {currentUser.initials}
          </span>
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-navy bg-uc-gold">
            <Bell className="h-2 w-2 text-navy" />
          </span>
        </span>
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-white">{currentUser.name}</span>
              <span className="block truncate text-[11px] text-white/50">{currentUser.role}</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-white/50" />
          </>
        )}
      </button>

      {open ? (
        <div className="absolute bottom-full left-0 z-20 mb-2 w-52 rounded-xl border border-navy/10 bg-white p-1.5 shadow-lg">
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
            Restart onboarding
          </button>
        </div>
      ) : null}
    </div>
  );
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const filtered = ALL_NAV.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-navy/40 pt-[14vh]" onClick={onClose}>
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-navy/8 px-4 py-3.5">
          <Search className="h-4 w-4 text-navy/35" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Cricket…"
            className="flex-1 bg-transparent text-sm text-navy placeholder:text-navy/35 focus:outline-none"
          />
          <span className="rounded-md bg-mist px-1.5 py-0.5 text-[10px] font-semibold text-navy/50">Esc</span>
        </div>
        <div className="max-h-80 overflow-y-auto p-1.5">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy hover:bg-mist"
              >
                <Icon className="h-4 w-4 text-uc-blue" />
                {item.label}
              </Link>
            );
          })}
          {filtered.length === 0 ? <p className="px-3 py-6 text-center text-sm text-navy/40">No matches</p> : null}
        </div>
      </div>
    </div>
  );
}
