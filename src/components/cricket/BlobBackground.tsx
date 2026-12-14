/** Soft, blurred color blobs on a tinted backdrop — Cricket's airy onboarding/loading look. */
export function BlobBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cream">
      <div className="animate-blob absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-uc-blue-light opacity-70 blur-3xl" />
      <div
        className="animate-blob absolute -bottom-32 -right-16 h-[32rem] w-[32rem] rounded-full bg-mist opacity-80 blur-3xl"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="animate-blob absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-uc-gold-light opacity-50 blur-3xl"
        style={{ animationDelay: "6s" }}
      />
    </div>
  );
}
