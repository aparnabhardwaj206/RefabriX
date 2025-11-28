import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Refabrix
          </div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="transition-all duration-300 hover:text-primary">
                Login
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-32 flex flex-col items-center text-center gap-8 animate-fade-in">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
            Restyle Your Wardrobe,{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Sustainably
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Upload your closet, discover your personal style, and get AI-powered outfit suggestions that celebrate
            sustainable fashion choices.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/auth/sign-up">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg hover:-translate-y-0.5 text-primary-foreground transition-all duration-300"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="gradient-primary py-20 md:py-32 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">How Refabrix Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white/50 backdrop-blur">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-3xl animate-bounce">
                📸
              </div>
              <h3 className="text-xl font-semibold text-foreground">Upload Your Closet</h3>
              <p className="text-muted-foreground">
                Photograph your clothes and build your digital wardrobe. Our system organizes everything by category,
                color, and sustainability metrics.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white/50 backdrop-blur">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-3xl animate-pulse-soft">
                ✨
              </div>
              <h3 className="text-xl font-semibold text-foreground">Discover Your Style</h3>
              <p className="text-muted-foreground">
                Take our personalized style quiz to understand your preferences, body type, and fashion goals.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center gap-4 p-6 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white/50 backdrop-blur">
              <div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-3xl animate-bounce"
                style={{ animationDelay: "0.2s" }}
              >
                🎯
              </div>
              <h3 className="text-xl font-semibold text-foreground">Get Smart Suggestions</h3>
              <p className="text-muted-foreground">
                AI analyzes your closet to create outfit combinations that match your style and promote sustainable
                choices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/15 rounded-2xl p-8 md:p-12 text-center border border-primary/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Dress Sustainably</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            Every outfit suggestion is optimized for sustainability, helping you make environmentally conscious fashion
            choices while looking great.
          </p>
          <div className="flex justify-center gap-12 flex-wrap">
            <div className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl mb-2">♻️</p>
              <p className="text-sm font-semibold text-foreground">Eco-Friendly</p>
            </div>
            <div className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl mb-2">👕</p>
              <p className="text-sm font-semibold text-foreground">Maximize Usage</p>
            </div>
            <div className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl mb-2">🌍</p>
              <p className="text-sm font-semibold text-foreground">Reduce Waste</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary via-secondary to-primary py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Restyle Your Wardrobe?</h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Join thousands of users building sustainable, personalized fashion
          </p>
          <Link href="/auth/sign-up">
            <Button
              size="lg"
              className="bg-white hover:bg-white/90 text-primary font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Start Free Today
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
