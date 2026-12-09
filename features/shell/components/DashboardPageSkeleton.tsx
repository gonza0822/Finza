import { Skeleton } from "@/components/ui/Skeleton";
import { appShellContent } from "@/lib/content/app";

/** Instant fallback while a dashboard page fetches; keeps the sidebar in place. */
export function DashboardPageSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={appShellContent.loadingAria}
      className="mx-auto flex w-full max-w-3xl flex-col gap-8"
    >
      <span className="sr-only">{appShellContent.loadingAria}</span>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-9 w-48 sm:h-10" />
        <Skeleton className="h-11 w-40" />
      </div>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-28 w-full rounded-3xl" />
        <Skeleton className="h-28 w-full rounded-3xl" />
        <Skeleton className="h-28 w-full rounded-3xl" />
      </div>
    </div>
  );
}
