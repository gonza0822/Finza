"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DashboardPageSkeleton } from "@/features/shell/components/DashboardPageSkeleton";
import { loadedSatisfiesPending, splitHref } from "@/features/shell/pendingHref";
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

/** Paints destination chrome on click; drops after paint once the router path or RSC marker matches. */
export function PendingPageSwap({ children }: PendingPageSwapProps) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const pendingHref = useAppSelector((state) => state.ui.pendingHref);
  const liveRef = useRef<HTMLDivElement>(null);
  const [loadedHref, setLoadedHref] = useState<string | null>(null);
  const pending = pendingHref ? splitHref(pendingHref) : null;
  const isPending = Boolean(pendingHref && !loadedSatisfiesPending(pendingHref, loadedHref));

  useEffect(() => {
    if (!pendingHref) {
      return;
    }
    const next = splitHref(pendingHref);
    if (next.search === "" && pathname === next.path) {
      dispatch(clearPendingHref());
    }
  }, [pathname, pendingHref, dispatch]);

  useLayoutEffect(() => {
    const root = liveRef.current;
    if (!root) {
      return undefined;
    }

    function sync() {
      const loaded = readLoadedHref(root);
      setLoadedHref(loaded);
      if (pendingHref && loadedSatisfiesPending(pendingHref, loaded)) {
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
    <div className="relative">
      <div
        ref={liveRef}
        className={isPending ? "pointer-events-none invisible absolute inset-x-0 top-0" : undefined}
        aria-hidden={isPending || undefined}
      >
        {children}
      </div>
      {isPending && pending ? (
        <div data-pending-swap={pendingHref}>
          <DashboardPageSkeleton path={pending.path} search={pending.search} />
        </div>
      ) : null}
    </div>
  );
}
