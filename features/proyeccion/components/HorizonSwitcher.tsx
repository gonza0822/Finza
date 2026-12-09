"use client";

import Link from "next/link";
import { PROJECTION_HORIZONS, type ProjectionHorizon } from "@/features/proyeccion/types";
import { proyeccionContent } from "@/lib/content/proyeccion";
import { splitHref } from "@/features/shell/pendingHref";
import { useAppSelector } from "@/store/hooks";

interface HorizonSwitcherProps {
  horizon: ProjectionHorizon;
}

/** 1–6 month window; the current value follows a pending click. */
export function HorizonSwitcher({ horizon }: HorizonSwitcherProps) {
  const pendingHref = useAppSelector((state) => state.ui.pendingHref);
  const pending = pendingHref ? splitHref(pendingHref) : null;
  const pendingMonths =
    pending && pending.path.startsWith("/proyeccion")
      ? Number(
          new URLSearchParams(
            pending.search.startsWith("?") ? pending.search.slice(1) : pending.search,
          ).get("meses"),
        )
      : NaN;
  const selected =
    PROJECTION_HORIZONS.includes(pendingMonths as ProjectionHorizon)
      ? (pendingMonths as ProjectionHorizon)
      : horizon;

  return (
    <nav aria-label={proyeccionContent.horizonAria} className="flex flex-col gap-2">
      <p className="text-sm font-medium text-foreground">{proyeccionContent.horizonLabel}</p>
      <ul className="flex flex-wrap gap-2">
        {PROJECTION_HORIZONS.map((months) => {
          const active = months === selected;
          return (
            <li key={months}>
              <Link
                href={`/proyeccion?meses=${months}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex cursor-pointer rounded-2xl px-3 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                  active
                    ? "bg-primary text-cream"
                    : "border border-primary/15 text-primary hover:bg-cream"
                }`}
              >
                {proyeccionContent.horizonMonths(months)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
