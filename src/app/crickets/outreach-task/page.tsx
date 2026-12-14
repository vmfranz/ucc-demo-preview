import { Suspense } from "react";
import { OutreachTaskClient } from "./OutreachTaskClient";

export default function OutreachTaskPage() {
  return (
    <Suspense fallback={null}>
      <OutreachTaskClient />
    </Suspense>
  );
}
