import { Skeleton } from "@/components/ui/Skeleton";
import { BudgetMonthSummary } from "@/features/inicio/components/BudgetMonthSummary";
import { AmountSkeleton } from "@/features/shell/components/skeletons/shapes";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { inicioContent } from "@/lib/content/inicio";
import { yearMonthFromIso } from "@/lib/dates/isoDate";
import { requestTodayIso } from "@/lib/dates/requestTimeZone";
import { listBudgetsForMonth } from "@/lib/services/budgetService";

interface InicioBudgetsProps {
  userId: string;
}

/** Placeholder while month caps load, so T can paint first. */
export function InicioBudgetsFallback() {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
        {inicioContent.budgetsHeading}
      </h2>
      <DataPending>
        <div className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-surface/90 p-5 shadow-md">
          <div className="flex items-baseline justify-between gap-3">
            <Skeleton height="1rem" width="8rem" borderRadius="0.5rem" />
            <AmountSkeleton width="6rem" />
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <Skeleton height="1rem" width="7rem" borderRadius="0.5rem" />
            <AmountSkeleton width="5.5rem" />
          </div>
        </div>
      </DataPending>
    </section>
  );
}

/** Current-month budgets for Inicio; omitted when there are none. */
export async function InicioBudgets({ userId }: InicioBudgetsProps) {
  const budgets = await listBudgetsForMonth(userId, yearMonthFromIso(await requestTodayIso()));
  return <BudgetMonthSummary budgets={budgets} />;
}
