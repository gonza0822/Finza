import type { ReactNode } from "react";
import { headers } from "next/headers";
import { normalizeHref } from "@/features/shell/pendingHref";

interface LoadedRouteProps {
  children: ReactNode;
}

/** Marks the href this server tree actually rendered, so the overlay can drop. */
export async function LoadedRoute({ children }: LoadedRouteProps) {
  const href = (await headers()).get("x-finza-href") ?? (await headers()).get("x-finza-path") ?? "";
  return <div data-loaded-href={normalizeHref(href || "/")}>{children}</div>;
}
