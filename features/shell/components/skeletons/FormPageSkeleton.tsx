import { AccountPageHeader } from "@/features/accounts/components/AccountPageHeader";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { FieldSkeleton } from "@/features/shell/components/skeletons/shapes";

interface FormPageSkeletonProps {
  title: string;
  backHref: string;
  backLabel: string;
  labels: readonly string[];
  submitLabel: string;
  lead?: string;
}

/** Back link, title and field labels stay; inputs wait on MySQL options or the row. */
export function FormPageSkeleton({
  title,
  backHref,
  backLabel,
  labels,
  submitLabel,
  lead,
}: FormPageSkeletonProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <AccountPageHeader title={title} backHref={backHref} backLabel={backLabel} />
      {lead ? <p className="mb-6 text-base leading-7 text-muted">{lead}</p> : null}
      <DataPending>
        <div className="flex flex-col gap-4 rounded-3xl border border-primary/10 bg-surface/90 p-6 shadow-md sm:p-8">
          {labels.map((label) => (
            <FieldSkeleton key={label} label={label} />
          ))}
          <span className="mt-2 inline-flex w-fit rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-cream">
            {submitLabel}
          </span>
        </div>
      </DataPending>
    </div>
  );
}
