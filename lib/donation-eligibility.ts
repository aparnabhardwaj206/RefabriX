/**
 * Donation Eligibility Logic
 * Determines if a clothing item is suitable for donation based on condition and usage history
 */

export type ConditionLevel = "excellent" | "good" | "fair" | "worn"

export interface ClothingCondition {
  condition: ConditionLevel
  usageCount: number
  daysSinceAdded: number
}

export interface DonationEligibility {
  eligible: boolean
  status: "Can Donate" | "Consider Upcycling" | "Not for Donation"
  reason: string
  suggestedAction: "donate" | "upcycle" | "discard"
}

/**
 * Evaluates donation eligibility for a clothing item
 * Based on: condition level, usage frequency, and time owned
 */
export function evaluateDonationEligibility(item: ClothingCondition): DonationEligibility {
  const { condition, usageCount, daysSinceAdded } = item

  // Excellent or Good condition = Usually donatable
  if (condition === "excellent" || condition === "good") {
    return {
      eligible: true,
      status: "Can Donate",
      reason: "Item is in great condition for donation to those in need",
      suggestedAction: "donate",
    }
  }

  // Fair condition with reasonable usage
  if (condition === "fair") {
    // If lightly worn (< 50 times) and not owned too long, can still donate
    if (usageCount < 50 && daysSinceAdded < 365 * 3) {
      return {
        eligible: true,
        status: "Can Donate",
        reason: "Despite some wear, may work for organizations accepting lightly used items",
        suggestedAction: "donate",
      }
    }

    // Fair condition but heavier use = better for upcycling
    return {
      eligible: false,
      status: "Consider Upcycling",
      reason: "Better suited for creative upcycling projects instead of donation",
      suggestedAction: "upcycle",
    }
  }

  // Worn condition = Not suitable for donation
  return {
    eligible: false,
    status: "Not for Donation",
    reason: "Item is too worn to be useful to others. Consider recycling or composting.",
    suggestedAction: "discard",
  }
}

/**
 * Batch evaluate multiple items for donation eligibility
 */
export function batchEvaluateDonation(items: ClothingCondition[]): Array<DonationEligibility> {
  return items.map(evaluateDonationEligibility)
}

/**
 * Get donation statistics for a wardrobe
 */
export function getDonationStats(items: ClothingCondition[]) {
  const evaluations = batchEvaluateDonation(items)
  return {
    totalItems: items.length,
    donatable: evaluations.filter((e) => e.suggestedAction === "donate").length,
    upcycleable: evaluations.filter((e) => e.suggestedAction === "upcycle").length,
    discardable: evaluations.filter((e) => e.suggestedAction === "discard").length,
    donationRate: (evaluations.filter((e) => e.suggestedAction === "donate").length / items.length) * 100,
  }
}
