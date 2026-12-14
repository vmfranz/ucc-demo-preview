import { Compass } from "lucide-react";

export function FirstLookBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-uc-gold/40 bg-uc-gold-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-uc-gold ${className}`}
    >
      <Compass className="h-3 w-3" strokeWidth={2.5} />
      First look &middot; not a finished product
    </span>
  );
}
