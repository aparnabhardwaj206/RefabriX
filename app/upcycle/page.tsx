"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Upload, Loader2, ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface UpcyclingSteps {
  projectName: string
  description: string
  steps: Array<{
    stepNumber: number
    title: string
    description: string
    materials: string[]
    tools: string[]
  }>
  estimatedTime: string
  difficulty: "Easy" | "Medium" | "Hard"
  tips: string[]
}

export default function UpcyclePage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string>("")
  const [userIntent, setUserIntent] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [upcyclingGuide, setUpcyclingGuide] = useState<UpcyclingSteps | null>(null)
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([1]))

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result
      if (typeof result === "string") {
        setUploadedImage(result)
      }
    }
    reader.readAsDataURL(file)
  }

  const toggleStep = (stepNumber: number) => {
    setExpandedSteps((prev) => {
      const newExpanded = new Set(prev)
      if (newExpanded.has(stepNumber)) {
        newExpanded.delete(stepNumber)
      } else {
        newExpanded.add(stepNumber)
      }
      return newExpanded
    })
  }

  const generateUpcyclingGuide = async () => {
    if (!uploadedImage || !userIntent.trim()) {
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/upcycle-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageData: uploadedImage,
          userIntent: userIntent,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate guide")
      }

      const data = await response.json()
      setUpcyclingGuide(data.guide)
      setExpandedSteps(new Set([1]))
    } catch (error) {
      console.error("[v0] Error generating guide:", error)
      const fallbackGuide: UpcyclingSteps = {
        projectName: userIntent,
        description: `Transform your clothing into a ${userIntent}. This project will give your old piece a new life.`,
        steps: [
          {
            stepNumber: 1,
            title: "Assess and Prepare",
            description: "Examine the clothing carefully and identify the usable fabric sections.",
            materials: ["Measuring tape"],
            tools: ["Scissors"],
          },
          {
            stepNumber: 2,
            title: "Design and Plan",
            description: "Sketch out your design for the final product and mark cut lines.",
            materials: ["Paper", "Pencil"],
            tools: ["Ruler", "Chalk or fabric pen"],
          },
          {
            stepNumber: 3,
            title: "Cut and Prepare Fabric",
            description: "Carefully cut the fabric according to your design template.",
            materials: [],
            tools: ["Sharp scissors", "Cutting mat"],
          },
          {
            stepNumber: 4,
            title: "Sew Components",
            description: "Assemble the pieces using needle and thread or a sewing machine.",
            materials: ["Thread", "Needles"],
            tools: ["Sewing machine", "Hand needle"],
          },
          {
            stepNumber: 5,
            title: "Add Finishing Touches",
            description: "Add closures, decorations, or any final embellishments.",
            materials: ["Buttons", "Zippers", "Trims"],
            tools: ["Needle", "Sewing machine"],
          },
        ],
        estimatedTime: "4-8 hours",
        difficulty: "Medium",
        tips: [
          "Work in a well-lit area to avoid mistakes",
          "Take breaks to avoid fatigue while sewing",
          "Test your design on paper first",
          "Keep your tools organized and within reach",
        ],
      }
      setUpcyclingGuide(fallbackGuide)
      setExpandedSteps(new Set([1]))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Upcycle Your Wardrobe</h1>
            <p className="text-sm text-muted-foreground mt-1">Transform old pieces into something new</p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="flex flex-col gap-6">
            <Card className="p-8 border-2 border-dashed border-border hover:border-primary/50 transition-colors">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-foreground mb-2">Upload Clothing Image</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Upload a clear photo of the piece you want to upcycle
                  </p>
                </div>

                <label className="w-full">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <Button asChild className="w-full" variant="default">
                    <span>Choose Image</span>
                  </Button>
                </label>

                {fileName && <p className="text-xs text-muted-foreground">Selected: {fileName}</p>}
              </div>
            </Card>

            {/* Preview Section */}
            {uploadedImage && (
              <div className="space-y-4">
                <div className="relative aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                  <Image
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded clothing"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* User Intent Form Section */}
          {uploadedImage && (
            <div className="flex flex-col gap-6">
              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground mb-4">What Do You Want to Create?</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="intent" className="block text-sm font-medium text-foreground mb-2">
                      Describe your upcycling vision
                    </label>
                    <textarea
                      id="intent"
                      placeholder="E.g., 'Convert this old shirt into a tote bag with multiple pockets for shopping' or 'Transform this dress into a cushion cover with decorative patches'"
                      value={userIntent}
                      onChange={(e) => setUserIntent(e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={6}
                    />
                  </div>

                  <Button
                    onClick={generateUpcyclingGuide}
                    disabled={isLoading || !userIntent.trim()}
                    className="w-full bg-gradient-to-r from-primary to-primary/80"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Steps...
                      </>
                    ) : (
                      "Generate Step-by-Step Guide"
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Guide Section */}
          {upcyclingGuide && (
            <div className="flex flex-col gap-6">
              <div className="space-y-4">
                <Card className="p-6 bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-foreground">{upcyclingGuide.projectName}</h2>
                      <p className="text-sm text-muted-foreground mt-2">{upcyclingGuide.description}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                        upcyclingGuide.difficulty === "Easy"
                          ? "bg-green-100 text-green-700"
                          : upcyclingGuide.difficulty === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {upcyclingGuide.difficulty}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <p className="text-muted-foreground">
                      <span className="font-semibold text-foreground">Estimated Time:</span>{" "}
                      {upcyclingGuide.estimatedTime}
                    </p>
                  </div>

                  {/* Tips */}
                  <div className="bg-background/50 rounded p-3 mb-4">
                    <p className="text-xs font-semibold text-foreground mb-2">Pro Tips:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {upcyclingGuide.tips.map((tip, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>

                {/* Steps */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground text-sm">Step-by-Step Instructions</h3>
                  {upcyclingGuide.steps.map((step) => (
                    <Card
                      key={step.stepNumber}
                      className="overflow-hidden cursor-pointer hover:shadow-md transition-all duration-300"
                      onClick={() => toggleStep(step.stepNumber)}
                    >
                      <div className="p-4 bg-gradient-to-r from-primary/5 to-transparent flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                            {step.stepNumber}
                          </div>
                          <h4 className="font-semibold text-foreground">{step.title}</h4>
                        </div>
                        {expandedSteps.has(step.stepNumber) ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>

                      {expandedSteps.has(step.stepNumber) && (
                        <div className="px-4 pb-4 space-y-3 border-t border-border">
                          <p className="text-sm text-muted-foreground">{step.description}</p>

                          {step.materials.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-foreground mb-1">Materials:</p>
                              <div className="flex flex-wrap gap-1">
                                {step.materials.map((material, idx) => (
                                  <span
                                    key={idx}
                                    className="text-xs bg-background border border-border px-2 py-1 rounded"
                                  >
                                    {material}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {step.tools.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-foreground mb-1">Tools:</p>
                              <div className="flex flex-wrap gap-1">
                                {step.tools.map((tool, idx) => (
                                  <span
                                    key={idx}
                                    className="text-xs bg-background border border-border px-2 py-1 rounded"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!upcyclingGuide && uploadedImage && !userIntent && (
            <Card className="p-8 text-center md:col-span-2">
              <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Describe what you want to create, and we'll generate personalized step-by-step instructions
              </p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
