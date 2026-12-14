import { Sparkles } from "lucide-react";
import clsx from "clsx";

export function PoweredByCricket({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide",
        dark ? "bg-white/10 text-white/70" : "bg-uc-gold-light text-navy/60",
        className
      )}
    >
      <Sparkles className="h-3 w-3 text-uc-gold" strokeWidth={2.5} />
      Powered by Cricket
    </div>
  );
}
