"use client";

import { accountsContent } from "@/lib/content/accounts";
import { cardsContent } from "@/lib/content/cards";
import { metasContent } from "@/lib/content/metas";
import { movementsContent } from "@/lib/content/movements";
import { perfilContent } from "@/lib/content/perfil";
import { planificacionContent } from "@/lib/content/planificacion";
import { isYearMonth, yearMonthFromIso } from "@/lib/dates/isoDate";
import { useDeviceTodayIso } from "@/lib/dates/useDeviceTodayIso";
import { parsePlanningTab } from "@/features/planificacion/planningHref";
import { MasScreen } from "@/features/mas/components/MasScreen";
import { CategoriasPageSkeleton } from "@/features/shell/components/skeletons/CategoriasPageSkeleton";
import { CuentasPageSkeleton } from "@/features/shell/components/skeletons/CuentasPageSkeleton";
import { FormPageSkeleton } from "@/features/shell/components/skeletons/FormPageSkeleton";
import { InicioPageSkeleton } from "@/features/shell/components/skeletons/InicioPageSkeleton";
import { MetasPageSkeleton } from "@/features/shell/components/skeletons/MetasPageSkeleton";
import { MovimientosPageSkeleton } from "@/features/shell/components/skeletons/MovimientosPageSkeleton";
import { OnboardingPageSkeleton } from "@/features/shell/components/skeletons/OnboardingPageSkeleton";
import { PlanificacionPageSkeleton } from "@/features/shell/components/skeletons/PlanificacionPageSkeleton";
import { ProyeccionPageSkeleton } from "@/features/shell/components/skeletons/ProyeccionPageSkeleton";
import { TarjetasPageSkeleton } from "@/features/shell/components/skeletons/TarjetasPageSkeleton";

interface DashboardPageSkeletonProps {
  path?: string;
  search?: string;
}

const movementFormLabels = [
  movementsContent.typeLabel,
  movementsContent.paidWithLabel,
  movementsContent.amountLabel,
  movementsContent.dateLabel,
  movementsContent.categoryLabel,
] as const;

const accountFormLabels = [
  accountsContent.nameLabel,
  accountsContent.typeLabel,
  accountsContent.currencyLabel,
  accountsContent.balanceLabel,
] as const;

const cardFormLabels = [
  cardsContent.nameLabel,
  cardsContent.lastFourLabel,
  cardsContent.currencyLabel,
  cardsContent.limitLabel,
  cardsContent.paymentAccountLabel,
] as const;

const recurrenceFormLabels = [
  planificacionContent.nameLabel,
  planificacionContent.kindLabel,
  planificacionContent.amountLabel,
  planificacionContent.frequencyLabel,
] as const;

const budgetFormLabels = [
  planificacionContent.budgetMonthLabel,
  planificacionContent.budgetCurrencyLabel,
  planificacionContent.budgetAmountLabel,
] as const;

const goalFormLabels = [
  metasContent.nameLabel,
  metasContent.targetLabel,
  metasContent.currencyLabel,
  metasContent.targetMonthLabel,
] as const;

const profileFormLabels = [
  perfilContent.nameLabel,
  perfilContent.emailLabel,
  perfilContent.currencyLabel,
] as const;

function monthFromSearch(search: string, today: string): string {
  const mes = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search).get("mes");
  if (mes && isYearMonth(mes)) {
    return mes;
  }
  return yearMonthFromIso(today);
}

/** Picks the destination page chrome; shimmer only where MySQL values will land. */
export function DashboardPageSkeleton({ path = "/inicio", search = "" }: DashboardPageSkeletonProps) {
  const today = useDeviceTodayIso();
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);

  if (path.startsWith("/onboarding")) {
    return <OnboardingPageSkeleton path={path} />;
  }
  if (path === "/movimientos/nuevo") {
    return (
      <FormPageSkeleton
        title={movementsContent.newTitle}
        backHref="/movimientos"
        backLabel={movementsContent.backToList}
        labels={movementFormLabels}
        submitLabel={movementsContent.submit}
      />
    );
  }
  if (path.startsWith("/movimientos")) {
    return <MovimientosPageSkeleton />;
  }
  if (path === "/cuentas/nueva") {
    return (
      <FormPageSkeleton
        title={accountsContent.newTitle}
        backHref="/cuentas"
        backLabel={accountsContent.backToList}
        labels={accountFormLabels}
        submitLabel={accountsContent.submitCreate}
      />
    );
  }
  if (path.startsWith("/cuentas/")) {
    return (
      <FormPageSkeleton
        title={accountsContent.editTitle}
        backHref="/cuentas"
        backLabel={accountsContent.backToList}
        labels={accountFormLabels}
        submitLabel={accountsContent.submitEdit}
      />
    );
  }
  if (path.startsWith("/cuentas")) {
    return <CuentasPageSkeleton />;
  }
  if (path === "/tarjetas/nueva") {
    return (
      <FormPageSkeleton
        title={cardsContent.newTitle}
        backHref="/tarjetas"
        backLabel={cardsContent.backToList}
        labels={cardFormLabels}
        submitLabel={cardsContent.submitCreate}
      />
    );
  }
  if (path.startsWith("/tarjetas/")) {
    return (
      <FormPageSkeleton
        title={cardsContent.editTitle}
        backHref="/tarjetas"
        backLabel={cardsContent.backToList}
        labels={cardFormLabels}
        submitLabel={cardsContent.submitEdit}
      />
    );
  }
  if (path.startsWith("/tarjetas")) {
    return <TarjetasPageSkeleton />;
  }
  if (path === "/planificacion/presupuestos/nueva") {
    return (
      <FormPageSkeleton
        title={planificacionContent.newBudgetTitle}
        backHref="/planificacion?tab=presupuestos"
        backLabel={planificacionContent.backToList}
        labels={budgetFormLabels}
        submitLabel={planificacionContent.submitCreateBudget}
      />
    );
  }
  if (path.startsWith("/planificacion/presupuestos/")) {
    return (
      <FormPageSkeleton
        title={planificacionContent.editBudgetTitle}
        backHref="/planificacion?tab=presupuestos"
        backLabel={planificacionContent.backToList}
        labels={budgetFormLabels}
        submitLabel={planificacionContent.submitEditBudget}
      />
    );
  }
  if (path === "/planificacion/nueva") {
    return (
      <FormPageSkeleton
        title={planificacionContent.newTitle}
        backHref="/planificacion?tab=recurrentes"
        backLabel={planificacionContent.backToList}
        labels={recurrenceFormLabels}
        submitLabel={planificacionContent.submitCreate}
      />
    );
  }
  if (path.startsWith("/planificacion/") && path !== "/planificacion") {
    return (
      <FormPageSkeleton
        title={planificacionContent.editTitle}
        backHref="/planificacion?tab=recurrentes"
        backLabel={planificacionContent.backToList}
        labels={recurrenceFormLabels}
        submitLabel={planificacionContent.submitEdit}
      />
    );
  }
  if (path.startsWith("/planificacion")) {
    return (
      <PlanificacionPageSkeleton
        tab={parsePlanningTab(params.get("tab") ?? undefined)}
        yearMonth={monthFromSearch(search, today)}
      />
    );
  }
  if (path === "/metas/nueva") {
    return (
      <FormPageSkeleton
        title={metasContent.newTitle}
        backHref="/metas"
        backLabel={metasContent.backToList}
        labels={goalFormLabels}
        submitLabel={metasContent.submitCreate}
      />
    );
  }
  if (path.startsWith("/metas/")) {
    return (
      <FormPageSkeleton
        title={metasContent.editTitle}
        backHref="/metas"
        backLabel={metasContent.backToList}
        labels={goalFormLabels}
        submitLabel={metasContent.submitEdit}
      />
    );
  }
  if (path.startsWith("/metas")) {
    return <MetasPageSkeleton />;
  }
  if (path.startsWith("/proyeccion")) {
    return <ProyeccionPageSkeleton meses={params.get("meses")} />;
  }
  if (path.startsWith("/mas/perfil")) {
    return (
      <FormPageSkeleton
        title={perfilContent.title}
        backHref="/mas"
        backLabel={perfilContent.backToMas}
        labels={profileFormLabels}
        submitLabel={perfilContent.submit}
      />
    );
  }
  if (path.startsWith("/mas/categorias")) {
    return <CategoriasPageSkeleton />;
  }
  if (path.startsWith("/mas")) {
    return <MasScreen />;
  }

  return <InicioPageSkeleton />;
}
