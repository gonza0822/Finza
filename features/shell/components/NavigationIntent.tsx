"use client";

import { useEffect } from "react";
import { hrefFromUrl } from "@/features/shell/pendingHref";
import { setPendingHref } from "@/store/slices/uiSlice";
import { useAppDispatch } from "@/store/hooks";

/** Records the next in-app URL on click so chrome can paint before MySQL arrives. */
export function NavigationIntent() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }
      if (anchor.target && anchor.target !== "_self") {
        return;
      }
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) {
        return;
      }
      const next = hrefFromUrl(url);
      const current = hrefFromUrl(new URL(window.location.href));
      if (next === current) {
        return;
      }
      dispatch(setPendingHref(next));
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [dispatch]);

  return null;
}
