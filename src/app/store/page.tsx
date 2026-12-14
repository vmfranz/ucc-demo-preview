"use client";

import { useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { STORE_PRODUCTS } from "@/lib/data";

const CATEGORIES = ["All", "Directory upgrades", "Patient education", "Marketing campaigns"];

export default function StorePage() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const products = useMemo(
    () => STORE_PRODUCTS.filter((p) => category === "All" || p.category === category),
    [category]
  );

  function addToCart(name: string, id: string) {
    setCart((prev) => [...prev, id]);
    setToast(`Added "${name}" to cart — sample storefront, checkout isn't wired up in this preview.`);
    setTimeout(() => setToast(null), 2600);
  }

  return (
    <AppShell title="Store" subtitle="A storefront in UpperCervicalCare.com branding for products doctors can buy directly.">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={clsx(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                category === c ? "border-navy bg-navy text-white" : "border-navy/15 text-navy/55 hover:border-uc-blue hover:text-uc-blue"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy">
          <ShoppingCart className="h-3.5 w-3.5 text-uc-blue" />
          {cart.length} in cart
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Card key={p.id} className="flex flex-col p-5">
            <div className="mb-2 flex items-start justify-between gap-2">
              <Badge tone="mist">{p.category}</Badge>
              {p.tag ? <Badge tone="gold">{p.tag}</Badge> : null}
            </div>
            <p className="font-heading text-[15px] font-bold leading-snug text-navy">{p.name}</p>
            <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-navy/55">{p.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="font-heading text-xl font-bold text-navy">
                ${p.price}
                <span className="ml-0.5 text-xs font-semibold text-navy/40">{p.cadence}</span>
              </p>
              <Button size="sm" onClick={() => addToCart(p.name, p.id)}>
                Add to cart
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <p className="mt-6 text-[11px] text-navy/35">
        Sample products and prices for this UpperCervicalCare.com storefront preview — not VoyceMe or Cricket pricing.
      </p>

      {toast ? (
        <div className="fixed bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-xl bg-navy px-5 py-3 text-xs font-semibold text-white shadow-xl animate-fade-up">
          {toast}
        </div>
      ) : null}
    </AppShell>
  );
}
