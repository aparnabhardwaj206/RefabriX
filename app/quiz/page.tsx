"use client"

import { useState } from "react"
import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { quiz, profile as profileStorage } from "@/lib/storage"

const quizQuestions = [
  {
    id: 1,
    question: "What's your primary style preference?",
    options: ["Minimalist", "Casual", "Bohemian", "Classic", "Trendy"],
  },
  {
    id: 2,
    question: "Where do you wear clothes most often?",
    options: ["Work/Office", "Casual outings", "Social events", "Outdoors", "Mix of everything"],
  },
  {
    id: 3,
    question: "What's your body shape?",
    options: ["Pear", "Apple", "Hourglass", "Rectangle", "Inverted triangle"],
  },
  {
    id: 4,
    question: "How important is sustainability to you?",
    options: ["Very important", "Important", "Somewhat important", "Neutral", "Not a priority"],
  },
  {
    id: 5,
    question: "What's your fashion comfort level?",
    options: ["Conservative", "Modest", "Moderate", "Bold", "Experimental"],
  },
  {
    id: 6,
    question: "What fabrics do you prefer?",
    options: ["Cotton", "Silk", "Denim", "Linen", "Mixed materials"],
  },
  {
    id: 7,
    question: "How do you feel about patterns?",
    options: ["Solid colors only", "Subtle patterns", "Mixed patterns", "Bold prints", "No preference"],
  },
  {
    id: 8,
    question: "What's your ideal outfit aesthetic?",
    options: ["Sophisticated", "Casual-chic", "Edgy", "Romantic", "Sporty"],
  },
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const router = useRouter()

  const handleAnswer = (answer: string) => {
    setAnswers({
      ...answers,
      [quizQuestions[currentQuestion].id]: answer,
    })

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    const user = localStorage.getItem("currentUser")

    if (!user) {
      router.push("/auth/login")
      return
    }

    try {
      quiz.save(JSON.parse(user).id, answers)
      profileStorage.update(JSON.parse(user).id, { stylePreferences: answers })
      setShowThankYou(true)
      setTimeout(() => {
        router.push("/dashboard")
      }, 2000)
    } catch (error) {
      console.error("Error saving quiz responses:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-12">
      {showThankYou && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-background rounded-2xl shadow-2xl p-10 flex flex-col items-center max-w-sm w-full border border-primary animate-fade-in">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2 text-primary">Thank you for Sharing your Thoughts!</h2>
            <p className="text-muted-foreground text-center mb-2">Your answers help us personalize your experience.</p>
            <div className="mt-4 text-sm text-muted-foreground">Redirecting to Dashboard...</div>
          </div>
        </div>
      )}
      <div className="max-w-2xl mx-auto px-4 md:px-6 mb-6 flex">
        <Link href="/dashboard" className="ml-0">
          <Button asChild variant="outline">&larr; Back to Dashboard</Button>
        </Link>
      </div>
      <div className="max-w-2xl mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-foreground mb-2 animate-slide-up">Discover Your Style</h1>
        <p className="text-muted-foreground mb-12">Answer a few questions to get personalized outfit suggestions</p>

        <Card className="border-border shadow-lg">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-foreground">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </CardTitle>
              <div className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
                {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
              </div>
            </div>
            <div className="w-full bg-border h-2 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                }}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground animate-slide-up">
              {quizQuestions[currentQuestion].question}
            </h2>

            <div className="space-y-3">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left font-medium animate-slide-up ${
                    answers[quizQuestions[currentQuestion].id] === option
                      ? "border-primary bg-gradient-to-r from-primary/20 to-secondary/20 text-foreground shadow-md"
                      : "border-border bg-card hover:border-primary hover:bg-primary/5 text-foreground"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {currentQuestion === quizQuestions.length - 1 && (
              <Button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:-translate-y-0.5 text-primary-foreground mt-6 transition-all duration-300 font-semibold"
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Complete Quiz"}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
