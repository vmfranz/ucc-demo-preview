import clsx from "clsx";
import { HTMLAttributes } from "react";

type Tone = "navy" | "blue" | "gold" | "mist" | "green" | "amber" | "red" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  navy: "bg-navy text-white",
  blue: "bg-uc-blue-light text-uc-blue",
  gold: "bg-uc-gold-light text-uc-gold",
  mist: "bg-mist text-navy",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-600",
  neutral: "bg-navy/5 text-navy/60",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
      {...props}
    />
  );
}
