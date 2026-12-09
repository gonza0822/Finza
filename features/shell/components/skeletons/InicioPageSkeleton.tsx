import { Skeleton } from "@/components/ui/Skeleton";
import { inicioContent } from "@/lib/content/inicio";
import { appPages } from "@/lib/content/app";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { AmountSkeleton } from "@/features/shell/components/skeletons/shapes";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";

const metricLabels = [
  inicioContent.debtLabel,
  inicioContent.netWorthLabel,
  inicioContent.committedLabel,
  inicioContent.freeLabel,
] as const;

/** Currency card chrome with shimmer only on the numbers. */
function CurrencyCardSkeleton({ title }: { title: string }) {
  return (
    <article className="rounded-3xl border border-primary/10 bg-surface/90 px-5 py-6 shadow-md">
      <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">{title}</h2>
      <div className="mt-3">
        <Skeleton height="2.25rem" width="10rem" borderRadius="0.75rem" />
      </div>
      <p className="mt-1 text-sm text-muted">{inicioContent.cashLabel}</p>
      <dl className="mt-5 flex flex-col gap-3 border-t border-primary/10 pt-4">
        {metricLabels.map((label) => (
          <div key={label} className="flex items-baseline justify-between gap-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd>
              <AmountSkeleton />
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-3">
        <Skeleton height="0.875rem" width="5rem" borderRadius="0.5rem" />
      </div>
    </article>
  );
}

/** Inicio chrome plus peso/dólar cards waiting on situation totals. */
export function InicioPageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <PageHeader
        title={appPages.inicio.hello}
        actionHref="/movimientos/nuevo"
        actionLabel={inicioContent.addMovement}
      />
      <p className="text-sm leading-6 text-muted">{inicioContent.totalsHint}</p>
      <DataPending>
        <div className="grid gap-4 sm:grid-cols-2">
          <CurrencyCardSkeleton title={inicioContent.totalArs} />
          <CurrencyCardSkeleton title={inicioContent.totalUsd} />
        </div>
      </DataPending>
    </div>
  );
}
