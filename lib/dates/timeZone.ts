export const TIME_ZONE_COOKIE = "finza-tz";
export const TIME_ZONE_HEADER = "x-finza-tz";

const TIME_ZONE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
const TIME_ZONE_PATTERN = /^[A-Za-z0-9_+\-/]{1,64}$/;

/** True when Intl accepts the value as an IANA time zone. */
export function isValidTimeZone(value: string): boolean {
  try {
    Intl.DateTimeFormat("en-US", { timeZone: value }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

/** Decodes and allowlists a cookie or header time zone; rejects anything Intl will not use. */
export function parseTimeZone(raw: string | undefined): string | null {
  if (!raw) {
    return null;
  }
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (!TIME_ZONE_PATTERN.test(value) || !isValidTimeZone(value)) {
    return null;
  }
  return value;
}

/** IANA zone of this JS runtime (browser device, or UTC on Vercel). */
export function deviceTimeZone(): string {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return timeZone && isValidTimeZone(timeZone) ? timeZone : "UTC";
}

/** Calendar YYYY-MM-DD for `now` in an IANA zone. */
export function todayIsoInTimeZone(timeZone: string, now = new Date()): string {
  const zone = isValidTimeZone(timeZone) ? timeZone : "UTC";
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

/** Inline script that stores the device zone before React hydrates. */
export function timeZoneCookieSetterScript(): string {
  return `(function(){try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone;if(!tz)return;var secure=location.protocol==="https:"?";Secure":"";document.cookie="${TIME_ZONE_COOKIE}="+encodeURIComponent(tz)+";Path=/;Max-Age=${TIME_ZONE_MAX_AGE_SECONDS};SameSite=Lax"+secure;}catch(e){}})();`;
}

/** Updates the time-zone cookie when the device zone changes (travel). */
export function writeTimeZoneCookie(timeZone: string): void {
  const zone = parseTimeZone(timeZone);
  if (!zone) {
    return;
  }
  const secure = window.location.protocol === "https:" ? ";Secure" : "";
  document.cookie = `${TIME_ZONE_COOKIE}=${encodeURIComponent(zone)};Path=/;Max-Age=${TIME_ZONE_MAX_AGE_SECONDS};SameSite=Lax${secure}`;
}
