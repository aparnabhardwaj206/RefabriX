"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { auth, type User } from "@/lib/storage"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  // For auto sliding
  const [carouselApi, setCarouselApi] = useState(null)

  // Card data for mapping
  const cards = [
    {
      href: "/buy-used-clothes",
      icon: "🛒",
      title: "Buy Used Clothes",
      desc: "Browse and buy pre-loved clothes from the community.",
      hover: "hover:border-primary",
    },
    {
      href: "/quiz",
      icon: "✨",
      title: "Take Style Quiz",
      desc: "Discover your personal style preferences and fashion profile",
      hover: "hover:border-primary",
    },
    {
      href: "/closet",
      icon: "👕",
      title: "Upload Closet",
      desc: "Add items to your digital closet and start organizing your wardrobe",
      hover: "hover:border-secondary",
    },
    {
      href: "/suggestions",
      icon: "🎯",
      title: "Get Outfit Suggestions",
      desc: "AI-powered outfit combinations for your sustainable wardrobe",
      hover: "hover:border-primary",
    },
    {
      href: "/upcycle",
      icon: "♻️",
      title: "Upcycle Clothing",
      desc: "Get AI-powered ideas to transform old pieces into something new",
      hover: "hover:border-primary",
    },
    {
      href: "/donate",
      icon: "❤️",
      title: "Donate Clothing",
      desc: "Find organizations and donate gently used items to those in need",
      hover: "hover:border-secondary",
    },
    {
      href: "/blog",
      icon: "📝",
      title: "Fashion Blog",
      desc: "Share tips, tricks, and fashion experiences with the community",
      hover: "hover:border-secondary",
    },
    {
      href: "/profile",
      icon: "👤",
      title: "My Profile",
      desc: "Manage your account settings and preferences",
      hover: "hover:border-secondary",
    },
  ]


  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
    } else {
      setUser(currentUser)
    }
    setLoading(false)
  }, [router])

  useEffect(() => {
    if (!carouselApi) return
    const interval = setInterval(() => {
      carouselApi.scrollNext()
    }, 5000)
    return () => clearInterval(interval)
  }, [carouselApi])

  if (loading || !user) return null

  const handleLogout = async () => {
    await auth.signOut()
    router.push("/")
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">Refabrix</h1>
          <form action={handleLogout}>
            <Button type="submit" variant="outline">
              Logout
            </Button>
          </form>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to Your Dashboard</h2>
        <p className="text-muted-foreground mb-8">Hello, {user.email}! Start building your sustainable wardrobe.</p>

        <div className="relative flex flex-col justify-center items-center min-h-[60vh]">
          <Carousel
            opts={{ align: "start", slidesToScroll: 1, containScroll: "trimSnaps" }}
            setApi={setCarouselApi}
            className="w-full"
          >
            <CarouselContent className="-ml-0 gap-4">
              {cards.map((card, idx) => (
                <CarouselItem
                  key={card.title}
                  className="basis-full sm:basis-1/2 md:basis-1/3 flex justify-center items-center px-2"
                >
                  <Link href={card.href} className="w-full flex justify-center items-center">
                    <div
                      className={`bg-card border border-border shadow-lg rounded-2xl p-8 sm:p-10 md:p-12 flex flex-col items-center justify-center transition-transform duration-200 hover:scale-105 ${card.hover}`}
                      style={{ minHeight: 220, minWidth: '100%', maxWidth: 400 }}
                    >
                      <div className="text-5xl sm:text-6xl mb-6">{card.icon}</div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 text-center">{card.title}</h3>
                      <p className="text-base sm:text-lg text-muted-foreground text-center">{card.desc}</p>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
          </Carousel>
          <style jsx global>{`
            @media (max-width: 639px) {
              .embla__slide {
                flex: 0 0 100% !important;
                max-width: 100% !important;
              }
            }
          `}</style>
        </div>
      </div>
    </main>
  )
}
