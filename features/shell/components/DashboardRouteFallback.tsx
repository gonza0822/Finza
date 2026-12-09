"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";
import { splitHref } from "@/features/shell/pendingHref";
import { useAppSelector } from "@/store/hooks";

/** Reads the destination URL so the fallback matches the page you clicked. */
export function DashboardRouteFallback() {
  const pathname = usePathname();
  const pendingHref = useAppSelector((state) => state.ui.pendingHref);
  const [route, setRoute] = useState(() => {
    if (typeof window === "undefined") {
      return { path: pathname, search: "" };
    }
    return { path: window.location.pathname, search: window.location.search };
  });

  useLayoutEffect(() => {
    setRoute({
      path: window.location.pathname,
      search: window.location.search,
    });
  }, [pathname]);

  const pending = pendingHref ? splitHref(pendingHref) : null;

  return (
    <DashboardPageSkeleton
      path={pending?.path ?? route.path}
      search={pending?.search ?? route.search}
    />
  );
}
