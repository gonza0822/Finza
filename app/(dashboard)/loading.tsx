import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";

/** Shown as soon as a dashboard route is pending, before MySQL data arrives. */
export default function DashboardLoading() {
  return <DashboardPageSkeleton />;
}
