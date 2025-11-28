"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  auth,
  closetItems as closetItemsStorage,
  suggestions as suggestionsStorage,
  outfitGenerator,
} from "@/lib/storage"
import Image from "next/image"

interface ClosetItem {
  id: string
  name: string
  category: string
  itemStyle: "formal" | "casual" | "fancy"
  color: string
  imageUrl: string
  size: string
}

interface OutfitSuggestion {
  id: string
  items: ClosetItem[]
  occasion: string
  sustainability_score: number
}

export default function SuggestionsPage() {
  const [user, setUser] = useState(() => auth.getUser())
  const [closetItems, setClosetItems] = useState<ClosetItem[]>([])
  const [suggestions, setSuggestions] = useState<OutfitSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [occasion, setOccasion] = useState("casual")
  const router = useRouter()


  const occasions = [
    "casual",
    "party",
    "dinner",
    "gym",
    "tropical vacation",
    "mountain vacation",
    "family dinner",
    "brunch",
    "meeting",
    "wedding",
    "night out",
    "work",
    "date",
  ]

  useEffect(() => {
    // Only set user on mount
    setUser(auth.getUser())
  }, [])

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    setClosetItems(closetItemsStorage.getAll(user.id))
    setSuggestions(suggestionsStorage.getAll(user.id))
  }, [user, router])

  const loadClosetItems = () => {
    if (!user) return
    setClosetItems(closetItemsStorage.getAll(user.id))
  }

  const loadSuggestions = () => {
    if (!user) return
    setSuggestions(suggestionsStorage.getAll(user.id))
  }

  const generateSuggestion = async () => {
    if (closetItems.length < 3) {
      alert("You need at least 3 items in your closet to get suggestions")
      return
    }

    setIsLoading(true)

    try {
      const outfitItems = outfitGenerator.generateSmartOutfit(closetItems, occasion)

      if (outfitItems.length === 0) {
        alert("Could not generate outfit. Try adding more items to your closet.")
        setIsLoading(false)
        return
      }

      const sustainabilityScore = Math.floor(Math.random() * 40) + 60

      suggestionsStorage.add(user.id, {
        items: outfitItems,
        occasion: occasion,
        sustainability_score: sustainabilityScore,
      })
      loadSuggestions()
    } catch (error) {
      console.error("Error generating suggestion:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <header className="sticky top-0 z-30 bg-background/90 backdrop-blur border-b border-border flex items-center justify-between px-8 py-4 mb-8">
        <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent select-none">
          Refabrix
        </div>
        <Button asChild variant="outline" className="font-semibold text-base px-8 py-3">
          <Link href="/dashboard">Back to Dashboard</Link>
        </Button>
      </header>
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-foreground mb-2 animate-slide-up">Outfit Suggestions</h1>
        <p className="text-muted-foreground mb-8">
          Get AI-powered outfit recommendations with smart color coordination
        </p>

        {/* Generator Section */}
        <Card className="border-border mb-12 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 shadow-lg">
          <CardHeader>
            <CardTitle className="text-foreground">Generate New Outfit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Choose an Occasion</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-primary/30 bg-card hover:border-primary transition-all duration-300 font-medium text-foreground"
              >
                {occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ.charAt(0).toUpperCase() + occ.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <Button
              onClick={generateSuggestion}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-primary-foreground transition-all duration-300 font-semibold py-6"
              disabled={isLoading || closetItems.length < 3}
            >
              {isLoading ? "✨ Generating..." : "✨ Generate Outfit"}
            </Button>
            {closetItems.length < 3 && (
              <p className="text-xs text-muted-foreground text-center bg-muted/30 p-3 rounded-lg">
                Add at least 3 items to your closet to generate suggestions
              </p>
            )}
          </CardContent>
        </Card>

        {/* Suggestions Grid */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Your Suggestions ({suggestions.length})</h2>

          {suggestions.length === 0 ? (
            <Card className="border-border shadow-lg">
              <CardContent className="py-12 text-center">
                <p className="text-4xl mb-3">👗</p>
                <p className="text-muted-foreground text-lg">No suggestions yet. Generate your first outfit!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {suggestions.map((suggestion, index) => (
                <Card
                  key={suggestion.id}
                  className="border-border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-secondary/5">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg capitalize text-foreground">{suggestion.occasion}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{suggestion.items.length} pieces</p>
                      </div>
                      <div className="flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 px-3 py-2 rounded-full">
                        <span className="text-sm font-bold text-primary">{suggestion.sustainability_score}%</span>
                        <span className="text-xs text-foreground">Sustainable</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="grid grid-cols-2 gap-3">
                      {suggestion.items.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-lg border border-border overflow-hidden bg-card hover:shadow-md transition-all duration-300"
                        >
                          {item.imageUrl ? (
                            <div className="relative w-full aspect-square bg-gradient-to-br from-muted to-muted/50">
                              <Image
                                src={item.imageUrl || "/placeholder.svg"}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-full aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                              <span className="text-3xl">👕</span>
                            </div>
                          )}
                          <div className="p-2">
                            <p className="text-xs font-semibold text-foreground truncate">{item.name}</p>
                            <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
                            <p className="text-xs text-muted-foreground mt-1 font-medium">🎨 {item.color}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
