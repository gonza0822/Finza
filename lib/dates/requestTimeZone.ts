import { cache } from "react";
import { cookies, headers } from "next/headers";
import {
  TIME_ZONE_COOKIE,
  TIME_ZONE_HEADER,
  deviceTimeZone,
  parseTimeZone,
  todayIsoInTimeZone,
} from "@/lib/dates/timeZone";

/** Device IANA zone from the cookie/header; UTC only when the browser has not sent one yet. */
export const requestTimeZone = cache(async (): Promise<string> => {
  try {
    const fromHeader = parseTimeZone((await headers()).get(TIME_ZONE_HEADER) ?? undefined);
    if (fromHeader) {
      return fromHeader;
    }
    const fromCookie = parseTimeZone((await cookies()).get(TIME_ZONE_COOKIE)?.value);
    if (fromCookie) {
      return fromCookie;
    }
  } catch {
    // Build, tests, or a call outside a request.
  }
  return deviceTimeZone();
});

/** Book “hoy” for this request, using the visitor’s time zone. */
export async function requestTodayIso(): Promise<string> {
  return todayIsoInTimeZone(await requestTimeZone());
}
