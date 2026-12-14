import clsx from "clsx";

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={clsx("px-3 text-[10px] font-bold uppercase tracking-wider text-navy/35", className)}>
      {children}
    </p>
  );
}
