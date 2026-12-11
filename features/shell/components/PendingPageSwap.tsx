"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";
import { splitHref } from "@/features/shell/pendingHref";
import { clearPendingHref } from "@/store/slices/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface PendingPageSwapProps {
  children: ReactNode;
}

/** Reads the newest data-loaded-href stamp inside the live RSC tree. */
function readLoadedHref(root: HTMLElement | null): string | null {
  if (!root) {
    return null;
  }
  const markers = root.querySelectorAll("[data-loaded-href]");
  const last = markers.item(markers.length - 1);
  return last?.getAttribute("data-loaded-href") ?? null;
}

/** Covers stale tab HTML with the destination skeleton until the new RSC marker lands. */
export function PendingPageSwap({ children }: PendingPageSwapProps) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const pendingHref = useAppSelector((state) => state.ui.pendingHref);
  const liveRef = useRef<HTMLDivElement>(null);
  const previousPathRef = useRef(pathname);
  const [loadedHref, setLoadedHref] = useState<string | null>(null);
  const pending = pendingHref ? splitHref(pendingHref) : null;
  const arrivedOnPendingPath =
    Boolean(pending) && previousPathRef.current !== pathname && pathname === pending?.path;
  const isQueryPending = Boolean(
    pendingHref &&
      pending &&
      pending.path === pathname &&
      pendingHref !== loadedHref &&
      !arrivedOnPendingPath,
  );

  useLayoutEffect(() => {
    if (pendingHref && previousPathRef.current !== pathname && pathname === splitHref(pendingHref).path) {
      dispatch(clearPendingHref());
    }
    previousPathRef.current = pathname;
  }, [pathname, pendingHref, dispatch]);

  useLayoutEffect(() => {
    const root = liveRef.current;
    if (!root) {
      return undefined;
    }

    function sync() {
      const loaded = readLoadedHref(root);
      setLoadedHref(loaded);
      if (pendingHref && loaded === pendingHref) {
        dispatch(clearPendingHref());
      }
    }

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-loaded-href"],
    });
    return () => observer.disconnect();
  }, [pendingHref, dispatch]);

  return (
    <>
      <div
        ref={liveRef}
        className={isQueryPending ? "hidden" : undefined}
        aria-hidden={isQueryPending || undefined}
      >
        {children}
      </div>
      {isQueryPending && pending ? (
        <div data-pending-swap={pendingHref}>
          <DashboardPageSkeleton path={pending.path} search={pending.search} />
        </div>
      ) : null}
    </>
  );
}
