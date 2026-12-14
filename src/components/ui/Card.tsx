import clsx from "clsx";
import { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-navy/8 bg-white shadow-[0_1px_2px_rgba(16,51,76,0.04)]",
        className
      )}
      {...props}
    />
  );
}
