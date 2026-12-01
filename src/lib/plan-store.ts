"use client";

import { createBrowserStore } from "./browser-store";
import { plans, type PlanId } from "./plans";

const store = createBrowserStore<PlanId>("vault.billing.v1", ["free"], (value): value is PlanId[] =>
  Array.isArray(value) && value.length === 1 && plans.some((plan) => plan.id === value[0]),
);

export function useCurrentPlan() {
  const [id] = store.useRecords();
  return plans.find((plan) => plan.id === id) ?? plans[0];
}

export function savePlan(id: PlanId) {
  return store.update(() => [id]);
}
