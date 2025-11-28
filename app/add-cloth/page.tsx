"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

const categories = [
  "Tshirts", "Shirts", "Sarees", "Dresses", "Kurta Sets", "Tops", "Kurtas", "Trousers"
]
const genders = ["Men", "Women", "Boys", "Girls"]

export default function AddClothPage() {
  const [image, setImage] = useState<File | null>(null)
  const [category, setCategory] = useState("")
  const [gender, setGender] = useState("")
  const [price, setPrice] = useState("")
  const [location, setLocation] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!image || !category || !gender || !price || !location) {
      setError("All fields are required.")
      return
    }
    const newCloth = {
      src: image,
      category,
      gender,
      price,
      location,
    }
    const existing = JSON.parse(localStorage.getItem("userClothes") || "[]")
    localStorage.setItem("userClothes", JSON.stringify([...existing, newCloth]))
    router.push("/buy-used-clothes")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center py-10">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-primary mb-6 text-center">Add Cloth</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block font-medium mb-1">Cloth Photo</label>
            <input type="file" accept="image/*" onChange={handleImageChange} className="w-full" />
            {image && <img src={image} alt="Preview" className="mt-2 w-full h-40 object-cover rounded-lg" />}
          </div>
          <div>
            <label className="block font-medium mb-1">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full border rounded px-2 py-1">
              <option value="">Select Category</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Gender</label>
            <select value={gender} onChange={e => setGender(e.target.value)} className="w-full border rounded px-2 py-1">
              <option value="">Select Gender</option>
              {genders.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Price</label>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full border rounded px-2 py-1" min="1" />
          </div>
          <div>
            <label className="block font-medium mb-1">Location</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)} className="w-full border rounded px-2 py-1" placeholder="Enter location (e.g. Gurugram, Haryana)" />
          </div>
          {error && <div className="text-destructive text-sm text-center">{error}</div>}
          <Button type="submit" className="w-full">Submit</Button>
        </form>
      </div>
    </main>
  )
}
