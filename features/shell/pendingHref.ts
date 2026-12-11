/** Path + sorted query so tab/mes comparisons do not depend on param order. */
export function normalizeHref(href: string): string {
  const url = new URL(href, "http://finza.local");
  const sorted = [...url.searchParams.entries()].sort(([left], [right]) =>
    left.localeCompare(right),
  );
  const query = new URLSearchParams(sorted).toString();
  return `${url.pathname}${query ? `?${query}` : ""}`;
}

/** Splits an in-app href into path and query for skeleton routing. */
export function splitHref(href: string): { path: string; search: string } {
  const normalized = normalizeHref(href);
  const queryAt = normalized.indexOf("?");
  if (queryAt === -1) {
    return { path: normalized || "/", search: "" };
  }
  return {
    path: normalized.slice(0, queryAt) || "/",
    search: normalized.slice(queryAt),
  };
}

/** Pathname + search, ignoring hash. */
export function hrefFromUrl(url: URL): string {
  return normalizeHref(`${url.pathname}${url.search}`);
}

/** True when the live RSC tree is the page the pending click asked for. */
export function loadedSatisfiesPending(pendingHref: string, loadedHref: string | null): boolean {
  if (!loadedHref) {
    return false;
  }
  if (loadedHref === pendingHref) {
    return true;
  }
  const pending = splitHref(pendingHref);
  const loaded = splitHref(loadedHref);
  return pending.search === "" && loaded.path === pending.path && loaded.search === "";
}

/** Sidebar item that should look active for this path. */
export function navItemIsActive(href: string, path: string): boolean {
  if (href === "/inicio") {
    return path === "/inicio";
  }
  return path === href || path.startsWith(`${href}/`);
}
