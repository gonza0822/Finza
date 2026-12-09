import { headers } from "next/headers";
import { normalizeHref } from "@/features/shell/pendingHref";

/** Page-level href stamp so query-only navigations can drop the overlay. */
export async function LoadedHrefMarker() {
  const href = (await headers()).get("x-finza-href") ?? (await headers()).get("x-finza-path") ?? "";
  return <span hidden data-loaded-href={normalizeHref(href || "/")} />;
}
