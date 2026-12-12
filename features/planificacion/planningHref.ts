export type PlanningTab = "calendario" | "recurrentes" | "presupuestos";
export type PlanningAviso = "cambio" | "cerrado" | "error";

/** Calendario is the default hub; other tabs use an explicit query. */
export function parsePlanningTab(raw: string | undefined): PlanningTab {
  if (raw === "presupuestos" || raw === "recurrentes") {
    return raw;
  }
  return "calendario";
}

/** Allowlisted query flag for confirm/omit failures. */
export function parsePlanningAviso(raw: string | undefined): PlanningAviso | null {
  if (raw === "cambio" || raw === "cerrado" || raw === "error") {
    return raw;
  }
  return null;
}

/** Builds /planificacion keeping the active tab, optional month, and a safe aviso. */
export function planningHref(tab: PlanningTab, yearMonth?: string, aviso?: PlanningAviso): string {
  const params = new URLSearchParams();
  if (tab !== "calendario") {
    params.set("tab", tab);
  }
  if (yearMonth) {
    params.set("mes", yearMonth);
  }
  if (aviso) {
    params.set("aviso", aviso);
  }
  const query = params.toString();
  return query ? `/planificacion?${query}` : "/planificacion";
}
