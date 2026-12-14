const ASPECT = 179.5 / 428;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Logo({
  variant = "light",
  width = 160,
  className,
}: {
  variant?: "light" | "reverse";
  width?: number;
  className?: string;
}) {
  const src = variant === "reverse" ? "/brand/uc-logo-reverse.svg" : "/brand/uc-logo.svg";
  const height = Math.round(width * ASPECT);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export serves this as a plain file; no optimizer to gain from next/image here.
    <img
      src={`${BASE_PATH}${src}`}
      alt="UpperCervicalCare.com"
      width={width}
      height={height}
      className={className}
    />
  );
}
