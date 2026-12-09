import { isPlainObject } from "./isPlainObject";

/**
 * Deep merges two records. Nested plain objects are merged recursively;
 * arrays and primitives in `override` fully replace the values in `base`.
 * Values that are `undefined` in `override` are skipped (so `base`
 * values survive). This is the operation used to build a locale's
 * messages on top of the Japanese fallback.
 */
export function deepMerge<T extends Record<string, unknown>>(
  base: T,
  override: Record<string, unknown>,
): T {
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const baseVal = base[key];
    const overrideVal = override[key];
    if (overrideVal === undefined) continue;
    if (isPlainObject(baseVal) && isPlainObject(overrideVal)) {
      result[key] = deepMerge(baseVal, overrideVal);
    } else {
      result[key] = overrideVal;
    }
  }
  return result as T;
}
