"use client";

import { useEffect } from "react";
import { deviceTimeZone, writeTimeZoneCookie } from "@/lib/dates/timeZone";

/** Keeps the device time zone on a cookie so the server’s “hoy” matches this browser. */
export function TimeZoneCookie() {
  useEffect(() => {
    writeTimeZoneCookie(deviceTimeZone());
  }, []);
  return null;
}
