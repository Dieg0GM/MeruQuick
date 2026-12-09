/**
 * User plan abstraction.
 *
 * Currently reads from localStorage as a temporary stub.
 * In Phase 4, this will read from Supabase user metadata
 * or a dedicated plans table.
 *
 * The interface is designed to be replaced without changing
 * call sites: swap the implementation, keep the type.
 */

export type PlanTier = "free" | "standard";

const PLAN_STORAGE_KEY = "meruquick.plan";

/**
 * Returns the user's current plan tier.
 *
 * Temporary implementation: reads from localStorage.
 * Defaults to "free" when no plan is stored.
 */
export function getUserPlan(): PlanTier {
  if (typeof window === "undefined") return "free";
  const stored = localStorage.getItem(PLAN_STORAGE_KEY);
  if (stored === "standard") return "standard";
  return "free";
}

/**
 * Sets the user's plan tier (temporary, for testing).
 * In Phase 4 this will be handled server-side.
 */
export function setUserPlan(plan: PlanTier): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PLAN_STORAGE_KEY, plan);
}

export function isStandard(plan: PlanTier): boolean {
  return plan === "standard";
}
