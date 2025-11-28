"use client"

export interface User {
  id: string
  email: string
  firstName: string
}

export interface ClosetItem {
  id: string
  name: string
  category: string
  itemStyle: "formal" | "casual" | "fancy" // New field for style categorization
  color: string
  imageUrl: string
  size: string
}

export interface OutfitSuggestion {
  id: string
  items: ClosetItem[]
  occasion: string
  sustainability_score: number
  created_at: string
}

export interface UserProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  stylePreferences: Record<string, string>
}

// Blog post interface
export interface BlogPost {
  id: string
  userId: string
  userName: string
  title: string
  content: string
  tips?: string[]
  category?: string
  likes: number
  created_at: string
}

// Auth utilities
export const auth = {
  signUp: async (email: string, password: string, firstName: string) => {
    if (typeof window === "undefined") return { user: null }

    const users = JSON.parse(localStorage.getItem("users") || "{}")

    if (users[email]) {
      throw new Error("User already exists")
    }

    const id = Math.random().toString(36).substr(2, 9)
    users[email] = {
      id,
      email,
      password,
      firstName,
      created_at: new Date().toISOString(),
    }

    localStorage.setItem("users", JSON.stringify(users))
    localStorage.setItem("currentUser", JSON.stringify({ id, email, firstName }))

    return { user: { id, email, firstName } }
  },

  signInWithPassword: async (email: string, password: string) => {
    if (typeof window === "undefined") return { user: null }

    const users = JSON.parse(localStorage.getItem("users") || "{}")

    if (!users[email] || users[email].password !== password) {
      throw new Error("Invalid credentials")
    }

    const user = users[email]
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
      }),
    )

    return { user }
  },

  getUser: () => {
    if (typeof window === "undefined") return null

    const currentUser = localStorage.getItem("currentUser")
    if (!currentUser) {
      return null
    }
    return JSON.parse(currentUser)
  },

  signOut: async () => {
    if (typeof window === "undefined") return

    localStorage.removeItem("currentUser")
  },
}

// Closet items utilities
export const closetItems = {
  getAll: (userId: string): ClosetItem[] => {
    if (typeof window === "undefined") return []

    const items = localStorage.getItem(`closet_${userId}`)
    return items ? JSON.parse(items) : []
  },

  add: (userId: string, item: Omit<ClosetItem, "id">) => {
    if (typeof window === "undefined") return null

    const items = closetItems.getAll(userId)
    const newItem: ClosetItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
    }
    items.push(newItem)
    localStorage.setItem(`closet_${userId}`, JSON.stringify(items))
    return newItem
  },

  delete: (userId: string, itemId: string) => {
    if (typeof window === "undefined") return

    const items = closetItems.getAll(userId)
    const filtered = items.filter((i) => i.id !== itemId)
    localStorage.setItem(`closet_${userId}`, JSON.stringify(filtered))
  },
}

// Quiz utilities
export const quiz = {
  save: (userId: string, answers: Record<number, string>) => {
    if (typeof window === "undefined") return

    localStorage.setItem(
      `quiz_${userId}`,
      JSON.stringify({
        answers,
        created_at: new Date().toISOString(),
      }),
    )
  },

  get: (userId: string) => {
    if (typeof window === "undefined") return null

    const data = localStorage.getItem(`quiz_${userId}`)
    return data ? JSON.parse(data) : null
  },
}

// Outfit suggestions utilities
export const suggestions = {
  getAll: (userId: string): OutfitSuggestion[] => {
    if (typeof window === "undefined") return []

    const items = localStorage.getItem(`suggestions_${userId}`)
    return items ? JSON.parse(items) : []
  },

  add: (userId: string, suggestion: Omit<OutfitSuggestion, "id" | "created_at">) => {
    if (typeof window === "undefined") return null

    const items = suggestions.getAll(userId)
    const newSuggestion: OutfitSuggestion = {
      ...suggestion,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
    }
    items.push(newSuggestion)
    localStorage.setItem(`suggestions_${userId}`, JSON.stringify(items))
    return newSuggestion
  },
}

// Profile utilities
export const profile = {
  get: (userId: string): UserProfile | null => {
    if (typeof window === "undefined") return null

    const data = localStorage.getItem(`profile_${userId}`)
    return data ? JSON.parse(data) : null
  },

  update: (userId: string, updates: Partial<UserProfile>) => {
    if (typeof window === "undefined") return null

    const current = profile.get(userId) || {
      id: userId,
      firstName: "",
      lastName: "",
      email: "",
      stylePreferences: {},
    }
    const updated = { ...current, ...updates }
    localStorage.setItem(`profile_${userId}`, JSON.stringify(updated))
    return updated
  },
}

// Blog utilities
export const blog = {
  getAll: (): BlogPost[] => {
    if (typeof window === "undefined") return []

    const posts = localStorage.getItem("blog_posts")
    return posts ? JSON.parse(posts) : []
  },

  add: (
    userId: string,
    userName: string,
    post: Omit<BlogPost, "id" | "userId" | "userName" | "likes" | "created_at">,
  ) => {
    if (typeof window === "undefined") return null

    const posts = blog.getAll()
    const newPost: BlogPost = {
      ...post,
      id: Math.random().toString(36).substr(2, 9),
      userId,
      userName,
      likes: 0,
      created_at: new Date().toISOString(),
    }
    posts.push(newPost)
    localStorage.setItem("blog_posts", JSON.stringify(posts))
    return newPost
  },

  like: (postId: string) => {
    if (typeof window === "undefined") return

    const posts = blog.getAll()
    const post = posts.find((p) => p.id === postId)
    if (post) {
      post.likes += 1
      localStorage.setItem("blog_posts", JSON.stringify(posts))
    }
  },

  delete: (postId: string, userId: string) => {
    if (typeof window === "undefined") return

    const posts = blog.getAll()
    const filtered = posts.filter((p) => !(p.id === postId && p.userId === userId))
    localStorage.setItem("blog_posts", JSON.stringify(filtered))
  },
}

// Outfit generator utilities
export const outfitGenerator = {
  // Color harmony groups for coherent outfits
  colorGroups: {
    neutrals: ["white", "black", "gray", "beige", "ivory", "taupe", "khaki"],
    warm: ["red", "orange", "yellow", "brown", "gold", "copper", "rust"],
    cool: ["blue", "purple", "pink", "teal", "navy", "indigo", "lavender"],
    earth: ["green", "olive", "sage", "moss", "tan", "brown"],
  },

  isColorHarmonious: (color1: string, color2: string): boolean => {
    const c1 = color1.toLowerCase()
    const c2 = color2.toLowerCase()

    // Check if colors are in same harmony group
    for (const group of Object.values(outfitGenerator.colorGroups)) {
      if (group.includes(c1) && group.includes(c2)) {
        return true
      }
    }

    // Neutrals go with anything
    if (outfitGenerator.colorGroups.neutrals.includes(c1) || outfitGenerator.colorGroups.neutrals.includes(c2)) {
      return true
    }

    return false
  },

  generateSmartOutfit: (closetItems: ClosetItem[], occasion: string, userStyle?: string): ClosetItem[] => {
    const occasionRequirements: Record<string, { styles: string[]; categories: string[] }> = {
      casual: { styles: ["casual"], categories: ["tops", "bottoms", "shoes"] },
      party: { styles: ["fancy"], categories: ["dresses", "tops", "shoes", "accessories"] },
      dinner: { styles: ["fancy", "formal"], categories: ["dresses", "tops", "bottoms", "shoes"] },
      gym: { styles: ["casual"], categories: ["tops", "bottoms", "shoes"] },
      "tropical vacation": { styles: ["casual", "fancy"], categories: ["dresses", "tops", "shoes"] },
      "mountain vacation": { styles: ["casual", "formal"], categories: ["tops", "bottoms", "outerwear", "shoes"] },
      "family dinner": { styles: ["casual", "formal"], categories: ["dresses", "tops", "bottoms", "shoes"] },
      brunch: { styles: ["casual", "fancy"], categories: ["dresses", "tops", "shoes", "accessories"] },
      meeting: { styles: ["formal"], categories: ["dresses", "tops", "bottoms", "shoes", "accessories"] },
      wedding: { styles: ["formal", "fancy"], categories: ["dresses", "tops", "shoes"] },
      "night out": { styles: ["fancy"], categories: ["dresses", "tops", "shoes", "accessories"] },
      work: { styles: ["formal", "casual"], categories: ["tops", "bottoms", "shoes", "accessories"] },
      date: { styles: ["fancy", "casual"], categories: ["dresses", "tops", "shoes", "accessories"] },
    }

    const req = occasionRequirements[occasion.toLowerCase()] || {
      styles: ["casual"],
      categories: ["tops", "bottoms", "shoes"],
    }

    // Filter items by style requirements
    const filteredByStyle = closetItems.filter((item) => req.styles.includes(item.itemStyle))

    if (filteredByStyle.length === 0) {
      // Fallback if no items match style
      return closetItems.slice(0, 3)
    }

    // Group by category
    const byCategory: Record<string, ClosetItem[]> = {}
    req.categories.forEach((cat) => {
      byCategory[cat] = filteredByStyle.filter((item) => item.category === cat)
    })

    // Build outfit with color coherence
    const outfit: ClosetItem[] = []
    let baseColor: string | null = null

    for (const category of req.categories) {
      if (!byCategory[category] || byCategory[category].length === 0) {
        continue
      }

      if (baseColor === null) {
        // Pick first item as base
        const item = byCategory[category][Math.floor(Math.random() * byCategory[category].length)]
        outfit.push(item)
        baseColor = item.color
      } else {
        // Pick item that harmonizes with base color
        const harmoniousItems = byCategory[category].filter((item) =>
          outfitGenerator.isColorHarmonious(baseColor!, item.color),
        )

        if (harmoniousItems.length > 0) {
          outfit.push(harmoniousItems[Math.floor(Math.random() * harmoniousItems.length)])
        } else if (byCategory[category].length > 0) {
          // Fallback to any item in category
          outfit.push(byCategory[category][Math.floor(Math.random() * byCategory[category].length)])
        }
      }
    }

    return outfit.length > 0 ? outfit : closetItems.slice(0, 3)
  },
}
