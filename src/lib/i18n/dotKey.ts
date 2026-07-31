/**
 * Reads a value from a nested object using a dot-separated path.
 * Returns `undefined` if any segment is missing. The path is split
 * on "." — keys containing dots are not supported (none in the
 * current schema).
 *
 * Example: getByDotKey({ a: { b: "v" } }, "a.b") === "v"
 */
export function getByDotKey(
  source: unknown,
  path: string,
): string | undefined {
  if (!path) return undefined;
  const segments = path.split(".");
  let current: unknown = source;
  for (const segment of segments) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[segment];
  }
  return typeof current === "string" ? current : undefined;
}
