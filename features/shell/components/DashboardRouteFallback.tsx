"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";

/** Reads the destination URL so the fallback matches the page you clicked. */
export function DashboardRouteFallback() {
  const pathname = usePathname();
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

  return <DashboardPageSkeleton path={route.path} search={route.search} />;
}
