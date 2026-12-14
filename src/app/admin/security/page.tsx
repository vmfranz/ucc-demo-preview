import { Check, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";

const CONTROLS = [
  "Anything outbound, costly or health-claim related always needs a human's yes first",
  "Every clinic cricket only sees that one clinic's own data",
  "Private-space items stay private until someone shares them to the team space",
  "Approvals and shares record who acted and when",
];

export default function SecurityPage() {
  return (
    <AppShell title="Security" subtitle="How this workspace keeps Atlas and its crickets inside their lane.">
      <Card className="p-6">
        <p className="mb-4 flex items-center gap-2 font-heading text-sm font-bold text-navy">
          <ShieldCheck className="h-4 w-4 text-uc-blue" /> Standing guardrails
        </p>
        <ul className="space-y-3">
          {CONTROLS.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-sm text-navy/70">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-uc-blue" />
              {c}
            </li>
          ))}
        </ul>
      </Card>
    </AppShell>
  );
}
