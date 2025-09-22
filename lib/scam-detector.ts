export interface RedFlag {
  type: "high" | "medium" | "low"
  category: string
  title: string
  description: string
  found: boolean
  evidence?: string[]
}

export interface CompanyInfo {
  name: string
  website?: string
  email?: string
  phone?: string
  address?: string
}

export interface AnalysisResult {
  riskScore: number
  riskLevel: "low" | "medium" | "high" | "critical"
  redFlags: RedFlag[]
  companyInfo: CompanyInfo
  recommendations: string[]
  summary: string
}

export class ScamDetector {
  private static readonly RED_FLAGS: Omit<RedFlag, "found" | "evidence">[] = [
    {
      type: "high",
      category: "Compensation",
      title: "Unrealistic Salary",
      description: "Salary significantly above market rate for the position level",
    },
    {
      type: "high",
      category: "Communication",
      title: "Personal Email Domain",
      description: "Contact email uses personal domains (Gmail, Yahoo, etc.) instead of company domain",
    },
    {
      type: "high",
      category: "Requirements",
      title: "No Experience Required",
      description: "High-paying position with no experience or qualifications required",
    },
    {
      type: "high",
      category: "Payment",
      title: "Upfront Payment Required",
      description: "Requests payment for training, equipment, or background checks",
    },
    {
      type: "medium",
      category: "Company",
      title: "Vague Company Information",
      description: "Limited or unclear company details and background",
    },
    {
      type: "medium",
      category: "Communication",
      title: "Urgent Response Required",
      description: "Pressures for immediate response or decision",
    },
    {
      type: "medium",
      category: "Description",
      title: "Poor Grammar/Spelling",
      description: "Multiple grammatical errors or spelling mistakes",
    },
    {
      type: "medium",
      category: "Contact",
      title: "No Phone Number",
      description: "Only provides email contact with no phone number",
    },
    {
      type: "low",
      category: "Description",
      title: "Vague Job Description",
      description: "Unclear or overly generic job responsibilities",
    },
    {
      type: "low",
      category: "Benefits",
      title: "Excessive Benefits",
      description: "Promises unusually generous benefits or perks",
    },
  ]

  static analyze(jobText: string): AnalysisResult {
    const text = jobText.toLowerCase()
    const originalText = jobText

    // Extract company information
    const companyInfo = this.extractCompanyInfo(originalText)

    // Check for red flags
    const redFlags = this.checkRedFlags(text, originalText)

    // Calculate risk score
    const riskScore = this.calculateRiskScore(redFlags)

    // Determine risk level
    const riskLevel = this.determineRiskLevel(riskScore)

    // Generate recommendations
    const recommendations = this.generateRecommendations(redFlags, riskLevel)

    // Generate summary
    const summary = this.generateSummary(riskScore, riskLevel, redFlags)

    return {
      riskScore,
      riskLevel,
      redFlags,
      companyInfo,
      recommendations,
      summary,
    }
  }

  private static extractCompanyInfo(text: string): CompanyInfo {
    // Simple extraction logic - in a real app, this would be more sophisticated
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g
    const phoneRegex = /(\+?1[-.\s]?)?$$?([0-9]{3})$$?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/g
    const websiteRegex = /(https?:\/\/)?(www\.)?[\w.-]+\.\w+/g

    const emails = text.match(emailRegex) || []
    const phones = text.match(phoneRegex) || []
    const websites = text.match(websiteRegex) || []

    // Extract company name (simplified - look for "Company:", "at ", etc.)
    let companyName = "Unknown Company"
    const companyPatterns = [
      /company:\s*([^\n\r]+)/i,
      /at\s+([A-Z][a-zA-Z\s&]+)(?:\s|,|\.)/,
      /join\s+([A-Z][a-zA-Z\s&]+)(?:\s|,|\.)/,
    ]

    for (const pattern of companyPatterns) {
      const match = text.match(pattern)
      if (match && match[1]) {
        companyName = match[1].trim()
        break
      }
    }

    return {
      name: companyName,
      email: emails[0],
      phone: phones[0],
      website: websites.find((w) => !w.includes("@")),
    }
  }

  private static checkRedFlags(text: string, originalText: string): RedFlag[] {
    const flags: RedFlag[] = []

    // Check for unrealistic salary
    const salaryMatches = text.match(/\$[\d,]+(?:k|\d{3})/g)
    if (salaryMatches) {
      const salaries = salaryMatches.map((s) => {
        const num = s.replace(/[$,k]/g, "")
        return s.includes("k") ? Number.parseInt(num) * 1000 : Number.parseInt(num)
      })
      const maxSalary = Math.max(...salaries)
      if (maxSalary > 200000) {
        flags.push({
          ...this.RED_FLAGS[0],
          found: true,
          evidence: salaryMatches,
        })
      }
    }

    // Check for personal email domains
    const personalDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com"]
    const emailMatch = originalText.match(/[\w.-]+@([\w.-]+\.\w+)/g)
    if (emailMatch) {
      const hasPersonalEmail = emailMatch.some((email) =>
        personalDomains.some((domain) => email.toLowerCase().includes(domain)),
      )
      if (hasPersonalEmail) {
        flags.push({
          ...this.RED_FLAGS[1],
          found: true,
          evidence: emailMatch.filter((email) =>
            personalDomains.some((domain) => email.toLowerCase().includes(domain)),
          ),
        })
      }
    }

    // Check for no experience required with high pay
    const noExpRequired = /no experience|entry level|no qualifications/i.test(text)
    const highPay =
      salaryMatches &&
      Math.max(
        ...salaryMatches.map((s) => {
          const num = s.replace(/[$,k]/g, "")
          return s.includes("k") ? Number.parseInt(num) * 1000 : Number.parseInt(num)
        }),
      ) > 80000

    if (noExpRequired && highPay) {
      flags.push({
        ...this.RED_FLAGS[2],
        found: true,
        evidence: ["No experience required with high salary"],
      })
    }

    // Check for upfront payment requests
    const paymentKeywords = ["pay for", "payment required", "training fee", "equipment fee", "background check fee"]
    const hasPaymentRequest = paymentKeywords.some((keyword) => text.includes(keyword))
    if (hasPaymentRequest) {
      flags.push({
        ...this.RED_FLAGS[3],
        found: true,
        evidence: paymentKeywords.filter((keyword) => text.includes(keyword)),
      })
    }

    // Check for vague company information
    const companyKeywords = ["company", "corporation", "inc", "llc", "ltd"]
    const hasCompanyInfo = companyKeywords.some((keyword) => text.includes(keyword))
    if (!hasCompanyInfo || text.length < 200) {
      flags.push({
        ...this.RED_FLAGS[4],
        found: true,
        evidence: ["Limited company information provided"],
      })
    }

    // Check for urgency
    const urgencyKeywords = ["urgent", "immediate", "asap", "right away", "must respond"]
    const hasUrgency = urgencyKeywords.some((keyword) => text.includes(keyword))
    if (hasUrgency) {
      flags.push({
        ...this.RED_FLAGS[5],
        found: true,
        evidence: urgencyKeywords.filter((keyword) => text.includes(keyword)),
      })
    }

    // Check for poor grammar (simplified check)
    const grammarIssues = []
    if (originalText.match(/\b(there|their|they're)\b/gi)) {
      const matches = originalText.match(/\bthere\s+are\s+\w+\s+positions?\b/gi)
      if (matches) grammarIssues.push("Potential grammar issues detected")
    }

    // Count spelling errors (very basic)
    const commonMisspellings = ["recieve", "seperate", "occured", "neccessary"]
    const foundMisspellings = commonMisspellings.filter((word) => text.includes(word))
    if (foundMisspellings.length > 0 || grammarIssues.length > 0) {
      flags.push({
        ...this.RED_FLAGS[6],
        found: true,
        evidence: [...foundMisspellings, ...grammarIssues],
      })
    }

    // Check for missing phone number
    const hasPhone = /$$?([0-9]{3})$$?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/.test(originalText)
    if (!hasPhone) {
      flags.push({
        ...this.RED_FLAGS[7],
        found: true,
        evidence: ["No phone number provided"],
      })
    }

    // Check for vague job description
    const vagueKeywords = ["various duties", "other tasks", "as needed", "flexible role"]
    const hasVagueDescription = vagueKeywords.some((keyword) => text.includes(keyword)) || text.length < 300
    if (hasVagueDescription) {
      flags.push({
        ...this.RED_FLAGS[8],
        found: true,
        evidence: vagueKeywords.filter((keyword) => text.includes(keyword)),
      })
    }

    // Check for excessive benefits
    const benefitKeywords = ["unlimited vacation", "free car", "luxury", "first class travel"]
    const hasExcessiveBenefits = benefitKeywords.some((keyword) => text.includes(keyword))
    if (hasExcessiveBenefits) {
      flags.push({
        ...this.RED_FLAGS[9],
        found: true,
        evidence: benefitKeywords.filter((keyword) => text.includes(keyword)),
      })
    }

    return flags
  }

  private static calculateRiskScore(redFlags: RedFlag[]): number {
    const weights = { high: 30, medium: 15, low: 5 }
    const totalScore = redFlags.reduce((score, flag) => {
      return score + (flag.found ? weights[flag.type] : 0)
    }, 0)

    return Math.min(100, totalScore)
  }

  private static determineRiskLevel(score: number): "low" | "medium" | "high" | "critical" {
    if (score >= 80) return "critical"
    if (score >= 60) return "high"
    if (score >= 30) return "medium"
    return "low"
  }

  private static generateRecommendations(redFlags: RedFlag[], riskLevel: string): string[] {
    const recommendations: string[] = []

    if (riskLevel === "critical" || riskLevel === "high") {
      recommendations.push("❌ Do not proceed with this job opportunity")
      recommendations.push("🚨 Report this posting to the job board administrators")
    }

    if (redFlags.some((f) => f.found && f.category === "Payment")) {
      recommendations.push("💰 Never pay upfront fees for job opportunities")
    }

    if (redFlags.some((f) => f.found && f.category === "Communication")) {
      recommendations.push("📧 Verify company email addresses and contact information")
      recommendations.push("🔍 Research the company independently online")
    }

    if (redFlags.some((f) => f.found && f.category === "Company")) {
      recommendations.push("🏢 Verify company legitimacy through official business registries")
      recommendations.push("🌐 Check if the company has an official website and social media presence")
    }

    if (riskLevel === "medium") {
      recommendations.push("⚠️ Proceed with caution and additional verification")
      recommendations.push("📞 Request a phone interview to verify legitimacy")
    }

    if (riskLevel === "low") {
      recommendations.push("✅ This appears to be a legitimate job posting")
      recommendations.push("📋 Still verify company details before sharing personal information")
    }

    return recommendations
  }

  private static generateSummary(score: number, level: string, redFlags: RedFlag[]): string {
    const flagCount = redFlags.filter((f) => f.found).length

    if (level === "critical") {
      return `This job posting shows critical warning signs with a risk score of ${score}/100. ${flagCount} red flags detected. This is likely a scam - avoid at all costs.`
    }

    if (level === "high") {
      return `This job posting has significant red flags with a risk score of ${score}/100. ${flagCount} warning signs detected. Exercise extreme caution.`
    }

    if (level === "medium") {
      return `This job posting has some concerning elements with a risk score of ${score}/100. ${flagCount} potential issues identified. Additional verification recommended.`
    }

    return `This job posting appears relatively safe with a low risk score of ${score}/100. ${flagCount} minor concerns noted. Proceed with normal caution.`
  }
}
