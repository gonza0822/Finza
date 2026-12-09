import { Suspense, type ReactNode } from "react";
import { DashboardGuard } from "@/features/shell/DashboardGuard";
import { DashboardRouteFallback } from "@/features/shell/components/DashboardRouteFallback";

/** Remounts on each dashboard route so the matching page chrome shows while MySQL runs. */
export default function DashboardTemplate({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardRouteFallback />}>
      <DashboardGuard>{children}</DashboardGuard>
    </Suspense>
  );
}
