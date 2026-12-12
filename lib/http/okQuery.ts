/** Allowlisted success flag for list pages after a create. */
export function isOkQuery(raw: string | string[] | undefined): boolean {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value === "1";
}
