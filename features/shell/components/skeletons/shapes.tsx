import { Skeleton } from "@/components/ui/Skeleton";

/** Amount placeholder aligned to tabular-nums in cards and rows. */
export function AmountSkeleton({ width = "5.5rem" }: { width?: string }) {
  return <Skeleton height="1.25rem" width={width} borderRadius="0.5rem" />;
}

/** Account, card, goal or recurrence row: icon, two text lines, amount. */
export function ListRowSkeleton({ lines = 2 }: { lines?: 1 | 2 }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-3xl border border-primary/10 bg-surface/90 px-5 py-4 shadow-md">
      <div className="flex min-w-0 items-center gap-3">
        <Skeleton height="1.25rem" width="1.25rem" borderRadius="0.375rem" />
        <div className="flex min-w-0 flex-col gap-2">
          <Skeleton height="1rem" width="9rem" borderRadius="0.5rem" />
          {lines === 2 ? <Skeleton height="0.875rem" width="6.5rem" borderRadius="0.5rem" /> : null}
        </div>
      </div>
      <AmountSkeleton width="4.5rem" />
    </div>
  );
}

/** Goal or budget row with a progress track under the title. */
export function ProgressRowSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-surface/90 px-5 py-4 shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <Skeleton height="1rem" width="10rem" borderRadius="0.5rem" />
          <Skeleton height="0.875rem" width="8rem" borderRadius="0.5rem" />
        </div>
        <AmountSkeleton width="3rem" />
      </div>
      <Skeleton height="0.5rem" borderRadius="999px" />
    </div>
  );
}

/** Label plus a full-width field bar, matching form controls. */
export function FieldSkeleton({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <Skeleton height="3rem" borderRadius="1rem" />
    </div>
  );
}
