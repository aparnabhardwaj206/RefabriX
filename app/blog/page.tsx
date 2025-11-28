"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { auth, blog, type BlogPost } from "@/lib/storage"

export default function BlogPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tips: "",
    category: "General",
  })

  useEffect(() => {
    const currentUser = auth.getUser()
    if (!currentUser) {
      router.push("/auth/login")
    } else {
      setUser(currentUser)
      setPosts(blog.getAll())
    }
    setLoading(false)
  }, [router])

  if (loading) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !formData.title.trim() || !formData.content.trim()) return

    const newPost = blog.add(user.id, user.email.split("@")[0], {
      title: formData.title,
      content: formData.content,
      tips: formData.tips ? formData.tips.split("\n").filter((t) => t.trim()) : [],
      category: formData.category,
    })

    if (newPost) {
      setPosts(blog.getAll())
      setFormData({ title: "", content: "", tips: "", category: "General" })
      setIsCreating(false)
    }
  }

  const handleLike = (postId: string) => {
    blog.like(postId)
    setPosts(blog.getAll())
  }

  const handleDelete = (postId: string) => {
    if (user) {
      blog.delete(postId, user.id)
      setPosts(blog.getAll())
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            Refabrix
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Fashion Blog</h1>
          <p className="text-muted-foreground mb-6">
            Share your fashion tips, tricks, and experiences with our community!
          </p>

          {!isCreating && (
            <Button
              onClick={() => setIsCreating(true)}
              className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-primary-foreground transition-all duration-300"
            >
              Write a Post
            </Button>
          )}
        </div>

        {isCreating && (
          <Card className="mb-8 border-border shadow-lg">
            <CardHeader>
              <CardTitle>Share Your Fashion Wisdom</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Title</label>
                  <input
                    type="text"
                    placeholder="Give your post a catchy title..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-primary"
                  >
                    <option>General</option>
                    <option>Styling Tips</option>
                    <option>Sustainability</option>
                    <option>Color Combinations</option>
                    <option>Outfit Ideas</option>
                    <option>Fashion Hacks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Your Experience / Tips</label>
                  <textarea
                    placeholder="Share your fashion journey, tips, or tricks..."
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-primary min-h-32"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Quick Tips (one per line)</label>
                  <textarea
                    placeholder="Add key points or tips separated by new lines..."
                    value={formData.tips}
                    onChange={(e) => setFormData({ ...formData, tips: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-primary min-h-24"
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Publish Post
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsCreating(false)
                      setFormData({ title: "", content: "", tips: "", category: "General" })
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No blog posts yet. Be the first to share!</p>
            </div>
          ) : (
            posts.map((post) => (
              <Card
                key={post.id}
                className="border-border hover:border-primary transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2 text-foreground">{post.title}</CardTitle>
                      <div className="flex gap-3 text-sm text-muted-foreground">
                        <span>By {post.userName}</span>
                        <span>•</span>
                        <span>{post.category}</span>
                        <span>•</span>
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {user?.id === post.userId && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-foreground whitespace-pre-wrap">{post.content}</p>

                  {post.tips && post.tips.length > 0 && (
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                      <h4 className="font-semibold text-foreground mb-2">💡 Key Tips:</h4>
                      <ul className="space-y-1">
                        {post.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-foreground flex gap-2">
                            <span>•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span>❤️</span>
                    <span>{post.likes} likes</span>
                  </button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
