import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-cream px-6 text-center">
      <Logo width={160} />
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">Page not found</h1>
        <p className="mt-2 text-sm text-navy/55">
          This preview doesn&apos;t have anything at that address.
        </p>
      </div>
      <Link href="/">
        <Button>Back to sign in</Button>
      </Link>
    </div>
  );
}
