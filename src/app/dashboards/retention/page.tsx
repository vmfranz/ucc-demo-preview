"use client";

import Link from "next/link";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, ArrowLeft, Sparkles, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AT_RISK_DOCTORS, MRR_TREND, RETENTION_BREAKDOWN, RETENTION_SUMMARY } from "@/lib/data";

export default function RetentionDashboardPage() {
  return (
    <AppShell title="Doctor retention" subtitle="Made by Atlas on request, from live directory and billing data.">
      <Link href="/dashboards" className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/45 hover:text-uc-blue">
        <ArrowLeft className="h-3.5 w-3.5" /> All dashboards
      </Link>

      <Card className="mb-6 flex items-start gap-3 border-uc-blue/20 bg-uc-blue-light/40 p-4">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-uc-blue" />
        <div className="text-xs leading-relaxed text-navy/70">
          <span className="font-bold text-navy">You asked:</span> &ldquo;doctor retention, by tier and
          market.&rdquo; <span className="font-bold text-navy">Atlas:</span> &ldquo;Here it is — built live from
          the directory, billing and support data I&apos;m already connected to.&rdquo;
        </div>
      </Card>

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kpi label="Active clinics" value={RETENTION_SUMMARY.active} tone="blue" />
        <Kpi label="At-risk clinics" value={RETENTION_SUMMARY.atRisk} tone="gold" />
        <Kpi label="Churned (90d)" value={RETENTION_SUMMARY.churned90d} tone="navy" />
        <Kpi label="Net renewal rate" value={`${Math.round(RETENTION_SUMMARY.netRenewalRate * 100)}%`} tone="green" />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
        <Card className="p-5">
          <p className="mb-4 font-heading text-sm font-bold text-navy">Monthly recurring revenue — trailing 12 months</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MRR_TREND} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#10334C" strokeOpacity={0.06} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#10334C99" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#10334C99" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v) => [`$${Number(v).toLocaleString()}`, "MRR"]}
                  contentStyle={{ borderRadius: 12, border: "1px solid #10334C1a", fontSize: 12 }}
                />
                <Line type="monotone" dataKey="mrr" stroke="#2A7FC2" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <p className="mb-2 font-heading text-sm font-bold text-navy">Clinic health breakdown</p>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={RETENTION_BREAKDOWN} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={2}>
                  {RETENTION_BREAKDOWN.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #10334C1a", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5">
            {RETENTION_BREAKDOWN.map((r) => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-navy/60">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
                  {r.name}
                </span>
                <span className="font-bold text-navy">{r.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <p className="mb-4 flex items-center gap-2 font-heading text-sm font-bold text-navy">
          <AlertTriangle className="h-4 w-4 text-uc-gold" /> At-risk clinics needing attention
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-navy/8 text-[11px] uppercase tracking-wide text-navy/40">
                <th className="py-2 pr-4 font-semibold">Clinic</th>
                <th className="py-2 pr-4 font-semibold">Doctor</th>
                <th className="py-2 pr-4 font-semibold">Tier</th>
                <th className="py-2 pr-4 font-semibold">Why it&apos;s flagged</th>
                <th className="py-2 pr-4 font-semibold">Risk</th>
              </tr>
            </thead>
            <tbody>
              {AT_RISK_DOCTORS.map((d) => (
                <tr key={d.clinic} className="border-b border-navy/5 last:border-0">
                  <td className="py-3 pr-4 font-semibold text-navy">
                    {d.clinic}
                    <span className="block text-[11px] font-normal text-navy/40">{d.city}</span>
                  </td>
                  <td className="py-3 pr-4 text-navy/65">{d.doctor}</td>
                  <td className="py-3 pr-4">
                    <Badge tone="mist">{d.tier}</Badge>
                  </td>
                  <td className="py-3 pr-4 text-navy/60">{d.reason}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-mist">
                        <div className="h-full rounded-full bg-uc-gold" style={{ width: `${d.riskScore}%` }} />
                      </div>
                      <span className="text-xs font-bold text-navy/60">{d.riskScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-navy/40">
          <Users className="h-3 w-3" /> Sample data for this preview — fictional clinics, no real doctor records.
        </p>
      </Card>
    </AppShell>
  );
}

function Kpi({ label, value, tone }: { label: string; value: string | number; tone: "blue" | "gold" | "navy" | "green" }) {
  const toneClasses: Record<string, string> = {
    blue: "text-uc-blue",
    gold: "text-uc-gold",
    navy: "text-navy",
    green: "text-emerald-600",
  };
  return (
    <Card className="p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-navy/40">{label}</p>
      <p className={`mt-1 font-heading text-2xl font-bold ${toneClasses[tone]}`}>{value}</p>
    </Card>
  );
}
