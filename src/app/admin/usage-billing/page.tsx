import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function UsageBillingPage() {
  return (
    <AppShell title="Usage and billing" subtitle="This Cricket workspace's plan and this month's usage.">
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/40">Plan</p>
          <p className="mt-1 font-heading text-xl font-bold text-navy">Workspace</p>
          <Badge tone="blue" className="mt-2">Active</Badge>
        </Card>
        <Card className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/40">Crickets running</p>
          <p className="mt-1 font-heading text-xl font-bold text-navy">4</p>
        </Card>
        <Card className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/40">Next invoice</p>
          <p className="mt-1 font-heading text-xl font-bold text-navy">Jan 1</p>
        </Card>
      </div>
      <Card className="p-5 text-xs text-navy/50">
        This is a first look — billing is illustrative for the demo and isn&apos;t a proposal for what Cricket
        itself costs.
      </Card>
    </AppShell>
  );
}
