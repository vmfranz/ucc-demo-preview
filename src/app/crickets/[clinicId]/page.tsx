import { ALL_CLINIC_IDS } from "@/lib/data";
import { ClinicDetailClient } from "./ClinicDetailClient";

// Static export has no server at request time, so every clinic id this demo
// can ever route to must be known and pre-rendered at build time.
export function generateStaticParams() {
  return ALL_CLINIC_IDS.map((clinicId) => ({ clinicId }));
}

export const dynamicParams = false;

export default async function ClinicDetailPage({
  params,
}: {
  params: Promise<{ clinicId: string }>;
}) {
  const { clinicId } = await params;
  return <ClinicDetailClient clinicId={clinicId} />;
}
