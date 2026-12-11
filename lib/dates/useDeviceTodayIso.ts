"use client";

import { useSyncExternalStore } from "react";
import { localTodayIso } from "@/lib/dates/isoDate";

function subscribe(): () => void {
  return () => {};
}

/** “Hoy” on the device; `serverToday` is the SSR snapshot so hydration does not throw. */
export function useDeviceTodayIso(serverToday?: string): string {
  return useSyncExternalStore(
    subscribe,
    localTodayIso,
    () => serverToday ?? localTodayIso(),
  );
}
