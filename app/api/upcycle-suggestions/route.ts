import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { imageData, userIntent } = await request.json()

    if (!imageData) {
      return Response.json({ error: "No image data provided" }, { status: 400 })
    }

    const prompt = `You are a creative fashion sustainability expert and DIY coach. A user has uploaded an image of clothing they want to upcycle.

User's Vision: "${userIntent}"

Based on the user's specific vision, create a detailed step-by-step guide with specific, actionable instructions. Generate a response with:

1. projectName: The name of the project (based on user intent)
2. description: A 1-2 sentence description of the project
3. steps: An array of 5-7 detailed steps, each with:
   - stepNumber: 1, 2, 3, etc.
   - title: Short step title
   - description: Detailed description of what to do
   - materials: Specific materials needed for this step
   - tools: Specific tools needed for this step
4. estimatedTime: Total time needed (e.g., "4-8 hours")
5. difficulty: "Easy", "Medium", or "Hard"
6. tips: Array of 3-5 pro tips for success

Return ONLY valid JSON with this structure:
{
  "guide": {
    "projectName": "...",
    "description": "...",
    "steps": [...],
    "estimatedTime": "...",
    "difficulty": "...",
    "tips": [...]
  }
}

Make sure each step is specific and achievable. Use clear language suitable for DIY crafters of all skill levels.`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
      temperature: 0.7,
    })

    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error("No JSON found in response")
      }
      const parsed = JSON.parse(jsonMatch[0])
      return Response.json(parsed)
    } catch {
      // Fallback guide based on user intent
      return Response.json({
        guide: {
          projectName: userIntent || "Upcycled Creation",
          description: `Transform your clothing into ${userIntent || "something beautiful"}. This project will give your old piece a new purpose and extend its lifecycle.`,
          steps: [
            {
              stepNumber: 1,
              title: "Assess and Prepare",
              description:
                "Examine the clothing carefully and identify the best usable fabric sections for your project.",
              materials: ["Measuring tape"],
              tools: ["Scissors"],
            },
            {
              stepNumber: 2,
              title: "Design and Plan",
              description: "Sketch your design on paper and create a template for cutting.",
              materials: ["Paper", "Pencil"],
              tools: ["Ruler", "Chalk or fabric pen"],
            },
            {
              stepNumber: 3,
              title: "Cut the Fabric",
              description: "Carefully cut the fabric pieces according to your template.",
              materials: [],
              tools: ["Sharp scissors", "Cutting mat", "Rotary cutter"],
            },
            {
              stepNumber: 4,
              title: "Prepare Pieces",
              description: "Iron seams flat and prepare all fabric pieces for assembly.",
              materials: ["Starch (optional)"],
              tools: ["Iron", "Ironing board"],
            },
            {
              stepNumber: 5,
              title: "Assemble Structure",
              description: "Sew the main components together using your preferred method.",
              materials: ["Thread", "Needles"],
              tools: ["Sewing machine", "Hand needle"],
            },
            {
              stepNumber: 6,
              title: "Add Details",
              description: "Attach closures, pockets, handles, or any structural elements.",
              materials: ["Buttons", "Zippers", "Webbing"],
              tools: ["Needle", "Sewing machine"],
            },
            {
              stepNumber: 7,
              title: "Final Touches",
              description: "Add decorative elements like embroidery, patches, or paint if desired.",
              materials: ["Embellishments", "Fabric paint"],
              tools: ["Brush", "Embroidery needle"],
            },
          ],
          estimatedTime: "6-10 hours",
          difficulty: "Medium",
          tips: [
            "Take photos of each step to document your creative journey",
            "Work in a clean, well-organized space with good lighting",
            "Test your technique on scrap fabric first if trying something new",
            "Take breaks to prevent fatigue while sewing",
            "Save leftover fabric scraps for future projects or patchwork",
          ],
        },
      })
    }
  } catch (error) {
    console.error("Error generating guide:", error)
    return Response.json({ error: "Failed to generate upcycling guide" }, { status: 500 })
  }
}
