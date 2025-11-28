/**
 * Upcycling Ideas Database
 * Stores common upcycling suggestions for different clothing types
 */

export interface UpcyclingIdea {
  id: string
  title: string
  description: string
  materials: string[]
  difficulty: "Easy" | "Medium" | "Hard"
  timeRequired: string
  tools: string[]
  applicableClothing: string[]
}

export const DEFAULT_UPCYCLING_IDEAS: UpcyclingIdea[] = [
  {
    id: "tote-bag",
    title: "Classic Tote Bag Conversion",
    description:
      "Transform this piece into a trendy tote bag by cutting and restructuring the fabric. Perfect for reusable shopping or gym activities.",
    materials: ["Thread", "Buttons", "Fabric paint (optional)", "Interfacing"],
    difficulty: "Easy",
    timeRequired: "2-3 hours",
    tools: ["Scissors", "Needle", "Sewing machine", "Ruler"],
    applicableClothing: ["Shirts", "Dresses", "Pants", "Jackets"],
  },
  {
    id: "dye-refresh",
    title: "Dye & Restyle Project",
    description:
      "Use natural or synthetic dyes to refresh the color and add a modern twist to faded or outdated pieces.",
    materials: ["Dye", "Water", "Salt", "Fabric softener", "Vinegar"],
    difficulty: "Medium",
    timeRequired: "4-6 hours",
    tools: ["Large pot", "Tongs", "Measuring cups", "Thermometer"],
    applicableClothing: ["Jeans", "T-shirts", "Dresses", "Skirts"],
  },
  {
    id: "patchwork-art",
    title: "Patchwork Art Piece",
    description:
      "Cut fabric into sections and create a unique patchwork wall art or cushion cover. A creative way to preserve memories.",
    materials: ["Canvas", "Fabric glue", "Wood frame", "Backing fabric"],
    difficulty: "Medium",
    timeRequired: "3-4 hours",
    tools: ["Scissors", "Hot glue gun", "Ruler", "Pencil"],
    applicableClothing: ["Various fabrics", "Scraps", "Old shirts"],
  },
  {
    id: "pillowcase",
    title: "Cozy Pillowcase Makeover",
    description: "Turn an oversized shirt or dress into a beautiful pillowcase. Great for maintaining soft fabrics.",
    materials: ["Thread", "Zipper (optional)", "Pillow insert"],
    difficulty: "Easy",
    timeRequired: "1-2 hours",
    tools: ["Sewing machine", "Scissors", "Pins"],
    applicableClothing: ["Oversized shirts", "Dresses", "Oversized sweaters"],
  },
  {
    id: "headscarf",
    title: "Bohemian Headscarf",
    description: "Transform fabric into a trendy headscarf or bandana. Perfect for adding style while protecting hair.",
    materials: ["Fabric", "Elastic band", "Thread"],
    difficulty: "Easy",
    timeRequired: "30 minutes",
    tools: ["Scissors", "Needle", "Measuring tape"],
    applicableClothing: ["Shirts", "Skirts", "Scarves"],
  },
  {
    id: "tshirt-yarn",
    title: "T-Shirt Yarn for Crafts",
    description: "Cut t-shirts into strips to create yarn for knitting, crochet, or weaving projects.",
    materials: ["Various t-shirts", "Scissors"],
    difficulty: "Easy",
    timeRequired: "1 hour",
    tools: ["Scissors", "Ruler"],
    applicableClothing: ["Old t-shirts", "Tank tops"],
  },
]

/**
 * Get upcycling suggestions for a specific clothing type
 */
export function getUpcyclingIdeasForClothing(clothingType: string): UpcyclingIdea[] {
  return DEFAULT_UPCYCLING_IDEAS.filter((idea) =>
    idea.applicableClothing.some((type) => type.toLowerCase() === clothingType.toLowerCase()),
  )
}

/**
 * Get all upcycling ideas sorted by difficulty
 */
export function getUpcyclingIdeasByDifficulty(difficulty: "Easy" | "Medium" | "Hard"): UpcyclingIdea[] {
  return DEFAULT_UPCYCLING_IDEAS.filter((idea) => idea.difficulty === difficulty)
}
