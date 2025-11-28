"use client"

import { useMemo } from "react"
import {
  evaluateDonationEligibility,
  batchEvaluateDonation,
  getDonationStats,
  type ClothingCondition,
} from "@/lib/donation-eligibility"

export function useDonationEligibility(items: ClothingCondition[]) {
  const evaluations = useMemo(() => batchEvaluateDonation(items), [items])

  const stats = useMemo(() => getDonationStats(items), [items])

  const donatable = useMemo(
    () => items.filter((_, i) => evaluations[i].suggestedAction === "donate"),
    [items, evaluations],
  )

  const upcycleable = useMemo(
    () => items.filter((_, i) => evaluations[i].suggestedAction === "upcycle"),
    [items, evaluations],
  )

  return {
    evaluations,
    stats,
    donatable,
    upcycleable,
  }
}

export function useDonationEligibilityForItem(item: ClothingCondition) {
  return useMemo(() => evaluateDonationEligibility(item), [item])
}
