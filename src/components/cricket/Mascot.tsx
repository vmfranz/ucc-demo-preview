import clsx from "clsx";

/**
 * A small abstract cricket/bug mark, in the spirit of Cricket's mascot —
 * not a copy of any specific asset, just evocative of "a small bug".
 */
export function Mascot({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={clsx("shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M8 6L11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 6L21 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="6" y="11" width="20" height="16" rx="8" fill="currentColor" />
      <ellipse cx="12" cy="18.5" rx="1.6" ry="2.1" fill="white" />
      <ellipse cx="20" cy="18.5" rx="1.6" ry="2.1" fill="white" />
      <path d="M12 23.5C13.2 24.5 18.8 24.5 20 23.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
