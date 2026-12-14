import { KeyRound } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TEAM_MEMBERS } from "@/lib/data";

export default function LicensesPage() {
  return (
    <AppShell title="Licenses" subtitle="Who has a seat on this Cricket workspace.">
      <Card className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <p className="font-heading text-sm font-bold text-navy">UpperCervicalCare.com workspace</p>
          <Badge tone="blue">{TEAM_MEMBERS.length} of 5 seats used</Badge>
        </div>
        <div className="divide-y divide-navy/6">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.id} className="flex items-center gap-3 py-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: m.color }}
              >
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy">{m.name}</p>
                <p className="truncate text-[11px] text-navy/45">{m.role}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-navy/50">
                <KeyRound className="h-3.5 w-3.5 text-uc-blue" /> Full seat
              </span>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
