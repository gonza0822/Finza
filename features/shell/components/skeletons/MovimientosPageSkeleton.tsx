import { ListFilter, Search } from "lucide-react";
import { movementsContent } from "@/lib/content/movements";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { Skeleton } from "@/components/ui/Skeleton";

const columns = [
  movementsContent.colDate,
  movementsContent.colType,
  movementsContent.colCategory,
  movementsContent.colAccount,
  movementsContent.colAmount,
] as const;

/** Book chrome: search, filters and column headers; rows wait on the ledger. */
export function MovimientosPageSkeleton() {
  return (
    <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-8">
      <PageHeader
        title={movementsContent.listTitle}
        actionHref="/movimientos/nuevo"
        actionLabel={movementsContent.addMovement}
      />
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <p className="w-full rounded-2xl border border-primary/15 bg-surface py-3 pr-4 pl-11 text-base text-muted/60">
              {movementsContent.searchPlaceholder}
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-primary/15 bg-surface px-4 py-3 text-sm font-semibold text-foreground">
            <ListFilter className="size-4" aria-hidden />
            {movementsContent.filters}
          </div>
        </div>
        <DataPending>
          <div className="grid min-w-0 max-w-full">
            <div className="min-w-0 overflow-x-auto overscroll-x-contain rounded-3xl border border-primary/10 bg-surface/90 shadow-md">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm lg:min-w-0">
                <caption className="sr-only">{movementsContent.tableCaption}</caption>
                <thead>
                  <tr className="border-b border-primary/10 text-muted">
                    {columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className={`px-5 py-3 font-medium ${column === movementsContent.colAmount ? "text-right" : "whitespace-nowrap"}`}
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 6 }, (_, index) => (
                    <tr key={index} className="border-b border-primary/5 last:border-b-0">
                      {columns.map((column) => (
                        <td
                          key={column}
                          className={`px-5 py-3 ${column === movementsContent.colAmount ? "text-right" : ""}`}
                        >
                          <Skeleton
                            height="0.875rem"
                            width={column === movementsContent.colAmount ? "4.5rem" : "6rem"}
                            borderRadius="0.5rem"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DataPending>
      </div>
    </div>
  );
}
