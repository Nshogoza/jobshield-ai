import { type NextRequest, NextResponse } from "next/server"
import { ScamDetector } from "@/lib/scam-detector"

export async function POST(request: NextRequest) {
  try {
    const { jobText, fileName } = await request.json()

    if (!jobText && !fileName) {
      return NextResponse.json({ error: "Job text or file name is required" }, { status: 400 })
    }

    // For file uploads, we would typically extract text using OCR
    // For now, we'll simulate this with a placeholder
    let textToAnalyze = jobText

    if (fileName && !jobText) {
      // Simulate OCR extraction for demo purposes
      textToAnalyze = `
        Software Engineer Position
        
        Join our growing tech company as a Software Engineer! We're looking for talented developers to work on exciting projects.
        
        Requirements:
        - Bachelor's degree in Computer Science or related field
        - 2+ years of experience with JavaScript, React, and Node.js
        - Strong problem-solving skills
        
        Compensation:
        - Competitive salary: $80,000 - $120,000
        - Health insurance
        - 401k matching
        - Flexible work arrangements
        
        Contact: hr@techcompany.com
        Phone: (555) 123-4567
        
        Apply now to join our innovative team!
      `
    }

    // Analyze the job posting
    const analysis = ScamDetector.analyze(textToAnalyze)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze job posting" }, { status: 500 })
  }
}
