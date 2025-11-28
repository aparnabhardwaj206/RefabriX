"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Heart, MapPin, Search } from "lucide-react"
import Link from "next/link"

interface Organization {
  id: string
  name: string
  description: string
  category: string
  location: string
  acceptedItems: string[]
  image: string
  impact: string
  website: string
}

const ORGANIZATIONS: Organization[] = [
  {
    id: "1",
    name: "Dress for Success India",
    description: "Empowering underprivileged women through professional clothing and career mentorship",
    category: "Women Empowerment",
    location: "Mumbai, Delhi, Bangalore",
    acceptedItems: ["Professional clothing", "Blazers", "Pants", "Sarees", "Kurtis", "Shoes"],
    image: "/professional-women-clothing-donation.jpg",
    impact: "Empowered 50,000+ women across India",
    website: "dressforsuccess.org/india",
  },
  {
    id: "2",
    name: "The Banyan",
    description: "Supporting women and transpeople in recovery from homelessness and mental health",
    category: "Social Welfare",
    location: "Chennai, Delhi, Kolkata",
    acceptedItems: ["All clothing types", "Accessories", "Shoes", "Bedding"],
    image: "/goodwill-thrift-donation.jpg",
    impact: "Supported 10,000+ vulnerable individuals",
    website: "thebanyan.org",
  },
  {
    id: "3",
    name: "Robin Hood Army",
    description: "Eliminating poverty and hunger through surplus food and clothing donations",
    category: "Community Support",
    location: "40+ cities across India",
    acceptedItems: ["Gently used clothing", "Seasonal wear", "Children's clothing", "Accessories"],
    image: "/salvation-army-community-donation.jpg",
    impact: "Served 500,000+ meals and essential supplies",
    website: "robinhoodarmy.com",
  },
  {
    id: "4",
    name: "Chhaya: Centre for Labour, Education & Research",
    description: "Supporting marginalized communities including domestic workers and street children",
    category: "Youth & Labour Support",
    location: "Delhi, Bangalore",
    acceptedItems: ["Everyday wear", "Casual clothing", "Children's wear", "Shoes"],
    image: "/youth-support-clothing-donation.jpg",
    impact: "Providing support to 5,000+ marginalized children",
    website: "chhayaindia.org",
  },
  {
    id: "5",
    name: "Rags2Riches",
    description: "Promoting sustainable fashion through upcycling and eco-conscious practices",
    category: "Sustainability",
    location: "Mumbai, Pune, Online Nationwide",
    acceptedItems: ["Fashion-forward items", "Vintage pieces", "Denim", "Cotton wear"],
    image: "/sustainable-fashion-clothing-resale.jpg",
    impact: "Diverted 100+ tons of waste from landfills",
    website: "rags2riches.in",
  },
  {
    id: "6",
    name: "Sarvam Foundation",
    description: "Education and livelihood support for underprivileged children in rural areas",
    category: "Education",
    location: "Telangana, Karnataka, Tamil Nadu",
    acceptedItems: ["All clothing types", "School uniforms", "Children's wear", "Textiles"],
    image: "/global-education-charity-clothing.jpg",
    impact: "Supporting education for 2,000+ rural children",
    website: "sarvamfoundation.org",
  },
]

export default function DonatePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null)

  const categories = useMemo(() => Array.from(new Set(ORGANIZATIONS.map((org) => org.category))), [])

  const filteredOrganizations = useMemo(() => {
    return ORGANIZATIONS.filter((org) => {
      const matchesSearch =
        org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org.acceptedItems.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory = !selectedCategory || org.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Donate Your Clothing</h1>
            <p className="text-sm text-muted-foreground mt-1">Support organizations making a difference</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.location.href = '/dashboard'}>&larr; Back to Dashboard</Button>
            <Link href="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        {/* Search and Filters */}
        <div className="space-y-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search organizations or items accepted..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-2 h-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All Categories
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Organizations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrganizations.length > 0 ? (
            filteredOrganizations.map((org) => (
              <Card
                key={org.id}
                className="overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <img src={org.image || "/placeholder.svg"} alt={org.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-primary">
                    {org.category}
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-grow gap-3">
                  <div>
                    <h3 className="font-bold text-foreground mb-1 text-pretty">{org.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{org.description}</p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{org.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Heart className="w-4 h-4 flex-shrink-0" />
                      <span>{org.impact}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">Accepted Items:</p>
                    <div className="flex flex-wrap gap-1">
                      {org.acceptedItems.slice(0, 3).map((item, idx) => (
                        <span key={idx} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                          {item}
                        </span>
                      ))}
                      {org.acceptedItems.length > 3 && (
                        <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                          +{org.acceptedItems.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border space-y-2 mt-auto">
                    <Button
                      onClick={() => setSelectedOrg(org.id)}
                      className="w-full bg-gradient-to-r from-primary to-primary/80"
                      size="sm"
                    >
                      Donate to {org.name.split(" ")[0]}
                    </Button>
                    <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                      <a href={`https://${org.website}`} target="_blank" rel="noopener noreferrer">
                        Visit Website
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No organizations found. Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
