"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Image from "next/image"
import path from "path"

// Dummy data for categories and filters
const categories = [
  "Tshirts", "Shirts", "Sarees", "Dresses", "Kurta Sets", "Tops", "Kurtas", "Trousers"
]
const genders = ["Men", "Women", "Boys", "Girls"]

// Helper to get all images from /public/Clothes
// Add gender and category metadata for each image
const clothesData = [
  { src: "/Clothes/clother-1.jpeg", category: "Tshirts", gender: "Men", price: 150 },
  { src: "/Clothes/clother-2.jpeg", category: "Shirts", gender: "Men", price: 600 },
  { src: "/Clothes/clother-3.jpeg", category: "Sarees", gender: "Women", price: 200 },
  { src: "/Clothes/clother-4.jpeg", category: "Dresses", gender: "Women", price: 300 },
  { src: "/Clothes/clother-5.jpeg", category: "Kurta Sets", gender: "Men", price: 400 },
  { src: "/Clothes/clother-6.jpeg", category: "Tops", gender: "Women", price: 350 },
  { src: "/Clothes/clother-7.jpeg", category: "Kurtas", gender: "Girls", price: 700 },
  { src: "/Clothes/clother-8.jpeg", category: "Trousers", gender: "Boys", price: 500 },
];

export default function BuyUsedClothesPage() {
  const [selectedGender, setSelectedGender] = useState<string | null>(null)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [search, setSearch] = useState("")
  // Get user-added clothes from localStorage
  const [userClothes, setUserClothes] = useState<any[]>([])
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setHydrated(true)
      const stored = JSON.parse(localStorage.getItem("userClothes") || "[]")
      setUserClothes(stored)
    }
  }, [])

  // Combine static and user-added clothes
  const allClothes = hydrated
    ? [
        ...clothesData,
        ...userClothes.map((item: any) => ({
          ...item,
          price: item.price,
        })),
      ]
    : clothesData;

  // Modal state
  const [openModalIdx, setOpenModalIdx] = useState<number | null>(null);

  // Diverse locations
  const locations = [
    "Gurugram, Haryana",
    "Bangalore, Karnataka",
    "Mumbai, Maharashtra",
    "Kolkata, West Bengal",
    "Chennai, Tamil Nadu",
    "Pune, Maharashtra",
    "Delhi, Delhi",
    "Hyderabad, Telangana",
    "Ahmedabad, Gujarat",
    "Jaipur, Rajasthan",
  ];

  // Filtering logic
  const filteredClothes = allClothes.filter(item => {
    const genderMatch = selectedGender ? item.gender === selectedGender : true;
    const categoryMatch = selectedCategories.length > 0 ? selectedCategories.includes(item.category) : true;
    const searchMatch = search ? item.category.toLowerCase().includes(search.toLowerCase()) : true;
    return genderMatch && categoryMatch && searchMatch;
  });

  return (
    <main className="min-h-screen bg-background">
      {/* Header (reuse dashboard header style) */}
      <nav className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Refabrix</h1>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-2 md:px-6 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 bg-card border border-border rounded-2xl p-4 mb-6 md:mb-0">
          <h2 className="text-lg font-semibold mb-4">FILTERS</h2>
          <div className="mb-6">
            <div className="font-medium mb-2">Gender</div>
            {genders.map(g => (
              <div key={g} className="flex items-center mb-1">
                <input
                  type="radio"
                  id={g}
                  name="gender"
                  checked={selectedGender === g}
                  onChange={() => setSelectedGender(g)}
                  className="mr-2"
                />
                <label htmlFor={g}>{g}</label>
              </div>
            ))}
          </div>
          <div>
            <div className="font-medium mb-2">Categories</div>
            {categories.map(cat => (
              <div key={cat} className="flex items-center mb-1">
                <input
                  type="checkbox"
                  id={cat}
                  checked={selectedCategories.includes(cat)}
                  onChange={() => setSelectedCategories(selectedCategories.includes(cat) ? selectedCategories.filter(c => c !== cat) : [...selectedCategories, cat])}
                  className="mr-2"
                />
                <label htmlFor={cat}>{cat}</label>
              </div>
            ))}
          </div>
        </aside>
        {/* Main Grid */}
        <section className="flex-1">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-2">
            <div className="text-xl font-bold">Clothings &amp; Apparels</div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="border border-border rounded px-3 py-1 bg-background w-full sm:w-auto"
              />
              <a href="/add-cloth">
                <Button type="button" className="w-full sm:w-auto">Add Cloth</Button>
              </a>
              {/* <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => {
                localStorage.removeItem("userClothes");
                setUserClothes([]);
              }}>
                Clear Added Clothes
              </Button> */}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredClothes.map((item, idx) => (
              <div key={item.src + idx} className="bg-card border border-border rounded-xl shadow p-2 flex flex-col items-center">
                {item.src && (
                  <img
                    src={item.src}
                    alt={item.category}
                    className="w-full h-40 object-cover rounded-lg mb-2"
                    onError={e => (e.currentTarget.style.display = 'none')}
                  />
                )}
                <div className="font-semibold text-center">{item.category}</div>
                <div className="text-xs text-muted-foreground mb-1">{item.gender}</div>
                <div className="text-primary font-bold text-center">Rs. {item.price}</div>
                <Button className="mt-2 w-full" onClick={() => setOpenModalIdx(idx)}>
                  Chat with Seller
                </Button>
                <Dialog open={openModalIdx === idx} onOpenChange={open => !open && setOpenModalIdx(null)}>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Thank you for Choose the product</DialogTitle>
                      <DialogDescription>
                        <div className="mt-2 space-y-2">
                          <div>Here is the Contact details:</div>
                          <div><b>Whatsapp</b>: +91-9999910000</div>
                          <div><b>Phone</b>: +91-7777777771</div>
                          <div><b>Location</b>: {locations[idx % locations.length]}</div>
                          <div className="mt-4 text-yellow-600 flex items-center gap-2">
                            <span className="text-xl">★</span>
                            <span>our agents will help you to connect with the sellers</span>
                          </div>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
