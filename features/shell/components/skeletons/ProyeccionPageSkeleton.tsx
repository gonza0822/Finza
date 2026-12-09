import { appPages } from "@/lib/content/app";
import { inicioContent } from "@/lib/content/inicio";
import { proyeccionContent } from "@/lib/content/proyeccion";
import { HorizonSwitcher } from "@/features/proyeccion/components/HorizonSwitcher";
import { PROJECTION_HORIZONS, type ProjectionHorizon } from "@/features/proyeccion/types";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { AmountSkeleton } from "@/features/shell/components/skeletons/shapes";
import { Skeleton } from "@/components/ui/Skeleton";

/** Same default as the projection page, without importing the MySQL service. */
function horizonFromSearch(raw: string | null): ProjectionHorizon {
  const value = Number(raw);
  if (PROJECTION_HORIZONS.includes(value as ProjectionHorizon)) {
    return value as ProjectionHorizon;
  }
  return 4;
}

interface ProyeccionPageSkeletonProps {
  meses?: string | null;
}

const tableHeaders = [
  proyeccionContent.monthHeading,
  proyeccionContent.incomeLabel,
  proyeccionContent.accountSpendLabel,
  proyeccionContent.cardPaymentLabel,
  proyeccionContent.cashLabel,
  proyeccionContent.netWorthLabel,
] as const;

/** One currency block: labels stay, amounts/chart/table body wait. */
function ProjectionBlockSkeleton({ title }: { title: string }) {
  return (
    <section className="rounded-3xl border border-primary/10 bg-surface/90 p-5 shadow-md sm:p-6">
      <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">{title}</h2>
      <div className="mt-3">
        <Skeleton height="1.875rem" width="9rem" borderRadius="0.75rem" />
      </div>
      <p className="mt-1 text-sm text-muted">{proyeccionContent.todayLabel}</p>
      <dl className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-6">
        <div className="flex items-baseline justify-between gap-3 sm:justify-start">
          <dt className="text-sm text-muted">{inicioContent.debtLabel}</dt>
          <dd>
            <AmountSkeleton />
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3 sm:justify-start">
          <dt className="text-sm text-muted">{inicioContent.netWorthLabel}</dt>
          <dd>
            <AmountSkeleton />
          </dd>
        </div>
      </dl>
      <div className="mt-5 h-64 sm:h-72">
        <Skeleton height="16rem" borderRadius="1rem" />
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <caption className="sr-only">{proyeccionContent.monthHeading}</caption>
          <thead>
            <tr className="border-b border-primary/10 text-left text-muted">
              {tableHeaders.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={`py-2 font-medium ${index === 0 ? "pr-3" : "pr-3 text-right last:pr-0"}`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 4 }, (_, row) => (
              <tr key={row} className="border-b border-primary/10 last:border-0">
                {tableHeaders.map((header, index) => (
                  <td
                    key={header}
                    className={`py-3 ${index === 0 ? "pr-3" : "pr-3 text-right last:pr-0"}`}
                  >
                    <Skeleton
                      height="0.875rem"
                      width={index === 0 ? "5rem" : "4rem"}
                      borderRadius="0.5rem"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Horizon chips stay clickable; currency series wait on the projection. */
export function ProyeccionPageSkeleton({ meses }: ProyeccionPageSkeletonProps) {
  const horizon = horizonFromSearch(meses ?? null);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {appPages.proyeccion.title}
      </h1>
      <HorizonSwitcher horizon={horizon} />
      <DataPending>
        <div className="flex flex-col gap-8">
          <ProjectionBlockSkeleton title={inicioContent.totalArs} />
          <ProjectionBlockSkeleton title={inicioContent.totalUsd} />
        </div>
      </DataPending>
      <p className="text-sm leading-6 text-muted">{proyeccionContent.hint}</p>
    </div>
  );
}
