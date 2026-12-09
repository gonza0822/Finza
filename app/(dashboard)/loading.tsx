import { DashboardRouteFallback } from "@/features/shell/components/DashboardRouteFallback";

/** Shown as soon as a dashboard route is pending, before MySQL data arrives. */
export default function DashboardLoading() {
  return <DashboardRouteFallback />;
}
