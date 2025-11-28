"use client"

import { Card } from "@/components/ui/card"
import { DonationEligibilityBadge } from "./donation-eligibility-badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface ClothingItemData {
  id: string
  name: string
  category: string
  image: string
  condition: "excellent" | "good" | "fair" | "worn"
  usageCount: number
  lastWorn: string | null
  addedDate: string
}

interface ClosetItemWithDonationProps {
  item: ClothingItemData
}

export function ClosetItemWithDonation({ item }: ClosetItemWithDonationProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold text-primary">
          {item.category}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-grow">
        <div>
          <h3 className="font-semibold text-foreground">{item.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{item.usageCount} times worn</p>
        </div>

        <DonationEligibilityBadge item={item} />

        <div className="space-y-1 text-xs">
          <p>
            <span className="font-semibold">Condition:</span> <span className="capitalize">{item.condition}</span>
          </p>
          <p>
            <span className="font-semibold">Added:</span> {new Date(item.addedDate).toLocaleDateString()}
          </p>
          {item.lastWorn && (
            <p>
              <span className="font-semibold">Last worn:</span> {new Date(item.lastWorn).toLocaleDateString()}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-border space-y-2 mt-auto flex flex-col gap-2">
          <Link href="/donate" className="w-full">
            <Button size="sm" className="w-full bg-transparent" variant="outline">
              Donate This Item
            </Button>
          </Link>
          <Link href="/upcycle" className="w-full">
            <Button size="sm" className="w-full" variant="secondary">
              Upcycle Ideas
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}
