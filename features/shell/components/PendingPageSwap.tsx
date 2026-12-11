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

/** Paints destination chrome on click; drops as soon as the App Router path or RSC marker catches up. */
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
  const waitingForPath = Boolean(pending && pending.path !== pathname);
  const waitingForQuery = Boolean(
    pendingHref && pending && pending.path === pathname && pendingHref !== loadedHref && !arrivedOnPendingPath,
  );
  const isPending = waitingForPath || waitingForQuery;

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
        className={isPending ? "hidden" : undefined}
        aria-hidden={isPending || undefined}
      >
        {children}
      </div>
      {isPending && pending ? (
        <div data-pending-swap={pendingHref}>
          <DashboardPageSkeleton path={pending.path} search={pending.search} />
        </div>
      ) : null}
    </>
  );
}
