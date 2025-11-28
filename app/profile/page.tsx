"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { auth, profile as profileStorage } from "@/lib/storage"

interface UserProfile {
  firstName: string
  lastName: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    firstName: "",
    lastName: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [user, setUser] = useState(() => auth.getUser())
  const router = useRouter()

  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
      return
    }
    setUser(currentUser)
    setIsLoading(true)
    const stored = profileStorage.get(currentUser.id)
    if (stored) {
      setProfile({
        firstName: stored.firstName || "",
        lastName: stored.lastName || "",
      })
    } else {
      setProfile({
        firstName: currentUser.firstName || "",
        lastName: "",
      })
    }
    setIsLoading(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  const handleSave = async () => {
    if (!user) return
    setIsSaving(true)

    try {
      profileStorage.update(user.id, {
        firstName: profile.firstName,
        lastName: profile.lastName,
      })
      alert("Profile updated successfully!")
    } catch (error) {
      console.error("Error saving profile:", error)
      alert("Error saving profile")
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = async () => {
    await auth.signOut()
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-4 md:px-6 mb-6 flex">
        <Link href="/dashboard" className="ml-0">
          <Button asChild variant="outline">&larr; Back to Dashboard</Button>
        </Link>
      </div>
      <div className="max-w-2xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Profile</h1>

        <Card className="border-border mb-6">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={profile.firstName}
                  onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                  className="bg-input"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={profile.lastName}
                  onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                  className="bg-input"
                />
              </div>
            </div>
            <Button
              onClick={handleSave}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border mb-6">
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleLogout} variant="outline" className="w-full bg-transparent">
              Logout
            </Button>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button onClick={() => router.push("/dashboard")} variant="outline" className="flex-1">
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}
