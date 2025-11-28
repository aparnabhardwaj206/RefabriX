"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { auth, closetItems as closetItemsStorage } from "@/lib/storage"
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


const predefinedItems: ClosetItem[] = [
  {
    id: "predef-1",
    name: "Brown Jacket",
    category: "outerwear",
    itemStyle: "casual",
    color: "Brown",
    imageUrl: "/Jacket-1.png",
    size: "L",
  },
  {
    id: "predef-2",
    name: "Black Jacket",
    category: "outerwear",
    itemStyle: "formal",
    color: "Black",
    imageUrl: "/jacket-2.jpeg",
    size: "M",
  },
  {
    id: "predef-3",
    name: "Blue Jeans",
    category: "bottoms",
    itemStyle: "casual",
    color: "Blue",
    imageUrl: "/jeans.jpeg",
    size: "M",
  },
  {
    id: "predef-4",
    name: "Grey Trousers",
    category: "bottoms",
    itemStyle: "formal",
    color: "Grey",
    imageUrl: "/trouser.jpeg",
    size: "L",
  },
];

export default function ClosetPage() {
  const [items, setItems] = useState<ClosetItem[]>(predefinedItems)
  const [isLoading, setIsLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    category: "tops",
    itemStyle: "casual" as "formal" | "casual" | "fancy",
    color: "",
    size: "M",
  })
  const [user, setUser] = useState(() => auth.getUser())
  const router = useRouter()

  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
      return
    }
    setUser(currentUser)
    loadClosetItems(currentUser)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  const loadClosetItems = (currentUser: any) => {
    if (!currentUser) return
    const stored = closetItemsStorage.getAll(currentUser.id)
    setItems([...predefinedItems, ...stored])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0])
    }
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    if (!user) {
      router.push("/auth/login")
      return
    }

    try {
      let imageUrl = ""

      if (file) {
        const reader = new FileReader()
        imageUrl = await new Promise((resolve) => {
          reader.onload = (e) => {
            resolve(e.target?.result as string)
          }
          reader.readAsDataURL(file)
        })
      }

      closetItemsStorage.add(user.id, {
        name: formData.name,
        category: formData.category,
        itemStyle: formData.itemStyle,
        color: formData.color,
        size: formData.size,
        imageUrl: imageUrl,
      })

      setFormData({ name: "", category: "tops", itemStyle: "casual", color: "", size: "M" })
      setFile(null)
      loadClosetItems(user)
    } catch (error) {
      console.error("Error uploading item:", error)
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
        <h1 className="text-3xl font-bold text-foreground mb-2 animate-slide-up">Your Closet</h1>
        <p className="text-muted-foreground mb-8">Build your digital wardrobe and organize by style</p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="border-border shadow-lg md:col-span-1 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardHeader>
              <CardTitle>Add New Item</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="file">Photo</Label>
                  <Input
                    id="file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="bg-input cursor-pointer"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="name">Item Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="e.g., Blue Jeans"
                    className="bg-input"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                    className="px-3 py-2 rounded-lg border border-border bg-input transition-all duration-300"
                  >
                    <option value="tops">Tops</option>
                    <option value="bottoms">Bottoms</option>
                    <option value="dresses">Dresses</option>
                    <option value="outerwear">Outerwear</option>
                    <option value="shoes">Shoes</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="itemStyle">Style</Label>
                  <select
                    id="itemStyle"
                    name="itemStyle"
                    value={formData.itemStyle}
                    onChange={handleFormChange}
                    className="px-3 py-2 rounded-lg border border-border bg-input transition-all duration-300"
                  >
                    <option value="casual">Casual</option>
                    <option value="formal">Formal</option>
                    <option value="fancy">Fancy</option>
                  </select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    name="color"
                    value={formData.color}
                    onChange={handleFormChange}
                    placeholder="e.g., Blue"
                    className="bg-input"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="size">Size</Label>
                  <select
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleFormChange}
                    className="px-3 py-2 rounded-lg border border-border bg-input transition-all duration-300"
                  >
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-primary-foreground transition-all duration-300 font-semibold"
                  disabled={isLoading}
                >
                  {isLoading ? "Adding..." : "Add Item"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Items ({items.length})</h2>

            {items.length === 0 ? (
              <Card className="border-border shadow-lg">
                <CardContent className="py-12 text-center">
                  <p className="text-3xl mb-3">👔</p>
                  <p className="text-muted-foreground text-lg">No items yet. Start adding items to your closet!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {items.map((item, index) => (
                  <Card
                    key={item.id}
                    className="border-border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-md"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {item.imageUrl && (
                      <div className="relative w-full aspect-square bg-muted">
                        <Image
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <CardContent className="p-4">
                      <p className="font-semibold text-foreground truncate text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`inline-block px-2 py-1 text-xs rounded-full font-semibold capitalize ${
                            item.itemStyle === "formal"
                              ? "bg-accent/20 text-accent"
                              : item.itemStyle === "fancy"
                                ? "bg-primary/20 text-primary"
                                : "bg-secondary/20 text-secondary"
                          }`}
                        >
                          {item.itemStyle}
                        </span>
                      </div>
                      {item.color && (
                        <p className="text-xs text-muted-foreground mt-2">
                          🎨 {item.color} • {item.size}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
