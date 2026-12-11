"use client";

import { yearMonthFromIso } from "@/lib/dates/isoDate";
import { useDeviceTodayIso } from "@/lib/dates/useDeviceTodayIso";
import { planificacionContent } from "@/lib/content/planificacion";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { PlanningTabs } from "@/features/planificacion/components/PlanningTabs";
import { MonthSwitcher } from "@/features/planificacion/components/MonthSwitcher";
import type { PlanningTab } from "@/features/planificacion/planningHref";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { ListRowSkeleton, ProgressRowSkeleton } from "@/features/shell/components/skeletons/shapes";

interface PlanificacionPageSkeletonProps {
  tab?: PlanningTab;
  yearMonth?: string;
}

function calendarCells(yearMonth: string): Array<{ day: number | null; key: string }> {
  const year = Number(yearMonth.slice(0, 4));
  const month = Number(yearMonth.slice(5, 7));
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const mondayOffset = (firstWeekday + 6) % 7;
  const lastDay = new Date(year, month, 0).getDate();
  const cells: Array<{ day: number | null; key: string }> = [];
  for (let index = 0; index < mondayOffset; index += 1) {
    cells.push({ day: null, key: `empty-${index}` });
  }
  for (let day = 1; day <= lastDay; day += 1) {
    cells.push({ day, key: `${yearMonth}-${day}` });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, key: `pad-${cells.length}` });
  }
  return cells;
}

/** Calendar grid with real day numbers; event dots wait on MySQL. */
function CalendarPanelSkeleton({ yearMonth }: { yearMonth: string }) {
  const today = useDeviceTodayIso();
  const cells = calendarCells(yearMonth);

  return (
    <section className="rounded-3xl border border-primary/10 bg-surface/90 p-5 shadow-md sm:p-6">
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold tracking-wide text-muted uppercase">
          {planificacionContent.weekdayShort.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            if (cell.day === null) {
              return <div key={cell.key} className="min-h-12" />;
            }
            const iso = `${yearMonth}-${String(cell.day).padStart(2, "0")}`;
            const isToday = iso === today;
            return (
              <div
                key={cell.key}
                className={`flex min-h-12 flex-col items-center justify-start rounded-2xl px-1 py-1.5 text-sm ${
                  isToday ? "bg-primary/10 text-foreground" : "text-foreground"
                }`}
              >
                <span className="font-medium tabular-nums">{cell.day}</span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-3 border-t border-primary/10 pt-4">
          <ListRowSkeleton />
          <ListRowSkeleton />
        </div>
      </div>
    </section>
  );
}

/** Tabs and month switcher stay live; the active panel waits on month data. */
export function PlanificacionPageSkeleton({
  tab = "calendario",
  yearMonth,
}: PlanificacionPageSkeletonProps) {
  const today = useDeviceTodayIso();
  const resolvedMonth = yearMonth ?? yearMonthFromIso(today);
  const action =
    tab === "presupuestos"
      ? { href: `/planificacion/presupuestos/nueva?mes=${resolvedMonth}`, label: planificacionContent.addBudget }
      : tab === "recurrentes"
        ? { href: "/planificacion/nueva", label: planificacionContent.addRule }
        : undefined;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <PageHeader
        title={planificacionContent.listTitle}
        actionHref={action?.href}
        actionLabel={action?.label}
      />
      <PlanningTabs tab={tab} yearMonth={resolvedMonth} />
      <MonthSwitcher yearMonth={resolvedMonth} tab={tab} />
      <DataPending>
        {tab === "calendario" ? <CalendarPanelSkeleton yearMonth={resolvedMonth} /> : null}
        {tab === "recurrentes" ? (
          <div className="flex flex-col gap-8">
            <section className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
                {planificacionContent.monthHeading}
              </h2>
              <div className="flex flex-col gap-3 rounded-3xl border border-primary/10 bg-surface/90 p-5 shadow-md sm:p-6">
                <ListRowSkeleton />
                <ListRowSkeleton />
                <ListRowSkeleton />
              </div>
            </section>
            <section className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
                {planificacionContent.rulesHeading}
              </h2>
              <ListRowSkeleton />
              <ListRowSkeleton />
            </section>
          </div>
        ) : null}
        {tab === "presupuestos" ? (
          <section className="rounded-3xl border border-primary/10 bg-surface/90 p-5 shadow-md sm:p-6">
            <ul className="flex flex-col gap-3">
              <li>
                <ProgressRowSkeleton />
              </li>
              <li>
                <ProgressRowSkeleton />
              </li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-muted">{planificacionContent.budgetsHint}</p>
          </section>
        ) : null}
      </DataPending>
    </div>
  );
}
