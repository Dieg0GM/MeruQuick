/**
 * Returns true when the value is a plain object (not array, not null).
 * Used by deepMerge to decide between recursive merge and overwrite.
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
