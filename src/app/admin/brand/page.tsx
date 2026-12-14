import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Logo } from "@/components/Logo";

const COLORS = [
  { name: "Navy", hex: "#10334C", use: "Text and primary buttons" },
  { name: "UC blue", hex: "#2A7FC2", use: "Icons, lines and accents" },
  { name: "UC gold", hex: "#BC9B69", use: "Fine accents and highlights" },
  { name: "Cream", hex: "#F8F4EC", use: "Page backgrounds" },
  { name: "Mist", hex: "#E7F3FA", use: "Callout areas" },
];

export default function BrandPage() {
  return (
    <AppShell title="Brand" subtitle="UpperCervicalCare.com's brand, applied across this Cricket workspace.">
      <Card className="mb-6 flex items-center gap-5 p-6">
        <Logo width={160} />
        <div>
          <p className="font-heading text-sm font-bold text-navy">UpperCervicalCare.com</p>
          <p className="text-xs text-navy/50">Montserrat Bold headlines &middot; Lato body</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {COLORS.map((c) => (
          <Card key={c.name} className="overflow-hidden p-0">
            <div className="h-16" style={{ backgroundColor: c.hex }} />
            <div className="p-3.5">
              <p className="text-sm font-bold text-navy">{c.name}</p>
              <p className="text-[11px] text-navy/45">{c.hex}</p>
              <p className="mt-1 text-[11px] text-navy/55">{c.use}</p>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
