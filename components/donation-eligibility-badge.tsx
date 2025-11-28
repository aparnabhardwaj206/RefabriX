import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react"

interface ClothingItem {
  id: string
  name: string
  condition: "excellent" | "good" | "fair" | "worn"
  usageCount: number
  lastWorn: string | null
}

interface DonationEligibilityProps {
  item: ClothingItem
}

export function DonationEligibilityBadge({ item }: DonationEligibilityProps) {
  const getDonationStatus = (item: ClothingItem) => {
    if (item.condition === "excellent" || item.condition === "good") {
      return {
        eligible: true,
        status: "Can Donate",
        reason: "In great condition for donation",
        icon: CheckCircle2,
        color: "text-green-600 bg-green-50",
      }
    }

    if (item.condition === "fair" && item.usageCount < 50) {
      return {
        eligible: true,
        status: "Can Donate",
        reason: "May work for some organizations",
        icon: CheckCircle2,
        color: "text-yellow-600 bg-yellow-50",
      }
    }

    if (item.condition === "fair") {
      return {
        eligible: false,
        status: "Consider Upcycling",
        reason: "Better suited for upcycling projects",
        icon: AlertCircle,
        color: "text-amber-600 bg-amber-50",
      }
    }

    return {
      eligible: false,
      status: "Not for Donation",
      reason: "Too worn to be useful to others",
      icon: XCircle,
      color: "text-red-600 bg-red-50",
    }
  }

  const status = getDonationStatus(item)
  const Icon = status.icon

  return (
    <Card className={`p-3 ${status.color} border-0`}>
      <div className="flex items-start gap-2">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-sm">{status.status}</p>
          <p className="text-xs opacity-75">{status.reason}</p>
        </div>
      </div>
    </Card>
  )
}
