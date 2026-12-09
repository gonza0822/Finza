import { Suspense, type ReactNode } from "react";
import { DashboardGuard } from "@/features/shell/DashboardGuard";
import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";

/** Remounts on each dashboard route so the skeleton shows while the page fetches. */
export default function DashboardTemplate({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <DashboardGuard>{children}</DashboardGuard>
    </Suspense>
  );
}
