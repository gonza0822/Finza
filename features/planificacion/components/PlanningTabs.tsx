"use client";

import Link from "next/link";
import { planificacionContent } from "@/lib/content/planificacion";
import { parsePlanningTab, planningHref, type PlanningTab } from "@/features/planificacion/planningHref";
import { splitHref } from "@/features/shell/pendingHref";
import { useAppSelector } from "@/store/hooks";

interface PlanningTabsProps {
  tab: PlanningTab;
  yearMonth: string;
}

/** Calendario (default), Recurrentes and Presupuestos; selected tab follows a pending click. */
export function PlanningTabs({ tab, yearMonth }: PlanningTabsProps) {
  const pendingHref = useAppSelector((state) => state.ui.pendingHref);
  const pending = pendingHref ? splitHref(pendingHref) : null;
  const pendingTab =
    pending && pending.path.startsWith("/planificacion")
      ? parsePlanningTab(
          new URLSearchParams(pending.search.startsWith("?") ? pending.search.slice(1) : pending.search).get(
            "tab",
          ) ?? undefined,
        )
      : null;
  const selectedTab = pendingTab ?? tab;

  const items = [
    { id: "calendario" as const, label: planificacionContent.tabCalendario },
    { id: "recurrentes" as const, label: planificacionContent.tabRecurrentes },
    { id: "presupuestos" as const, label: planificacionContent.tabPresupuestos },
  ];

  return (
    <div
      role="tablist"
      aria-label={planificacionContent.tabListLabel}
      className="grid grid-cols-3 gap-1 rounded-2xl border border-primary/10 bg-cream p-1"
    >
      {items.map((item) => {
        const selected = selectedTab === item.id;
        return (
          <Link
            key={item.id}
            href={planningHref(item.id, yearMonth)}
            role="tab"
            aria-selected={selected}
            id={`planificacion-tab-${item.id}`}
            aria-controls={`planificacion-panel-${item.id}`}
            className={`cursor-pointer rounded-xl px-2 py-2.5 text-center text-xs font-semibold leading-tight transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:px-4 sm:text-sm ${
              selected
                ? "bg-primary text-cream"
                : "text-primary hover:bg-primary/5"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
