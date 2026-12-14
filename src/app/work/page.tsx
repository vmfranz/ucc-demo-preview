import { Suspense } from "react";
import { WorkClient } from "./WorkClient";

export default function WorkPage() {
  return (
    <Suspense fallback={null}>
      <WorkClient />
    </Suspense>
  );
}
