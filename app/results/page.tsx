"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import {
  Shield,
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  TrendingUp,
  Building,
  Mail,
  Phone,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import type { AnalysisResult } from "@/lib/scam-detector"
import { cn } from "@/lib/utils"

function ResultsContent() {
  const searchParams = useSearchParams()
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const analyzeJob = async () => {
      try {
        const jobText = searchParams.get("text")
        const fileName = searchParams.get("file")

        if (!jobText && !fileName) {
          setError("No job posting data provided")
          setLoading(false)
          return
        }

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            jobText: jobText ? decodeURIComponent(jobText) : null,
            fileName: fileName || null,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to analyze job posting")
        }

        const result = await response.json()
        setAnalysis(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    analyzeJob()
  }, [searchParams])

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical":
        return "text-red-600 bg-red-50 border-red-200"
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "critical":
        return <XCircle className="h-6 w-6 text-red-600" />
      case "high":
        return <AlertTriangle className="h-6 w-6 text-orange-600" />
      case "medium":
        return <Info className="h-6 w-6 text-yellow-600" />
      case "low":
        return <CheckCircle className="h-6 w-6 text-green-600" />
      default:
        return <Info className="h-6 w-6 text-gray-600" />
    }
  }

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-red-500"
    if (score >= 60) return "bg-orange-500"
    if (score >= 30) return "bg-yellow-500"
    return "bg-green-500"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center animate-zoom-in">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-6"></div>
            <div className="absolute inset-0 rounded-full animate-ping border-2 border-blue-400 opacity-20"></div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 animate-fade-in-up">Analyzing Job Posting</h2>
          <p className="text-gray-600 animate-fade-in-up stagger-1 loading-dots">Processing with AI algorithms</p>
          <div className="mt-6 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <XCircle className="h-5 w-5" />
              Analysis Failed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">{error || "Unable to analyze the job posting"}</p>
            <Button asChild>
              <Link href="/analyze">Try Again</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="sm" asChild className="text-gray-600 hover:text-gray-900 hover-scale">
              <Link href="/analyze" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                New Analysis
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center animate-glow">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">JobShield</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-zoom-in">Analysis Results</h1>
          <p className="text-xl text-gray-600 animate-fade-in-up stagger-1">Comprehensive scam detection analysis for your job posting</p>
        </div>

        {/* Risk Score Overview */}
        <div className={cn("mb-12 border-2 rounded-2xl shadow-xl animate-zoom-in hover-lift", getRiskColor(analysis.riskLevel))}>
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="animate-bounce-custom">
                  {getRiskIcon(analysis.riskLevel)}
                </div>
                <div>
                  <h2 className="text-3xl font-bold animate-slide-in-left">
                    Risk Level: {analysis.riskLevel.charAt(0).toUpperCase() + analysis.riskLevel.slice(1)}
                  </h2>
                  <p className="text-lg mt-2 animate-slide-in-left stagger-1">Score: {analysis.riskScore}/100</p>
                </div>
              </div>
              <div className="text-right animate-fade-in-up">
                <div className="text-4xl font-bold mb-3 animate-glow">{analysis.riskScore}</div>
                <div className="w-40 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full animate-progress-fill", getProgressColor(analysis.riskScore))}
                    style={{width: `${analysis.riskScore}%`}}
                  ></div>
                </div>
              </div>
            </div>
            <p className="text-lg animate-fade-in-up stagger-2">{analysis.summary}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Red Flags */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 animate-slide-in-left hover-lift">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-orange-500 animate-wave" />
                  Detected Issues ({analysis.redFlags.filter((f) => f.found).length})
                </h3>
                <p className="text-gray-600 mt-2">Suspicious elements identified in the job posting</p>
              </div>
              <CardContent className="space-y-4">
                {analysis.redFlags.filter((f) => f.found).length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <p>No significant red flags detected</p>
                  </div>
                ) : (
                  analysis.redFlags
                    .filter((f) => f.found)
                    .map((flag, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl p-4 animate-fade-in-up hover-glow" style={{animationDelay: `${index * 0.1}s`}}>
                        <div className="flex items-start gap-3">
                          <Badge
                            variant={
                              flag.type === "high" ? "destructive" : flag.type === "medium" ? "default" : "secondary"
                            }
                            className="mt-1 animate-bounce-custom"
                          >
                            {flag.type.toUpperCase()}
                          </Badge>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">{flag.title}</h4>
                            <p className="text-gray-600 text-sm mb-2">{flag.description}</p>
                            {flag.evidence && flag.evidence.length > 0 && (
                              <div className="bg-muted rounded p-2">
                                <p className="text-xs font-medium text-muted-foreground mb-1">Evidence:</p>
                                <ul className="text-xs text-muted-foreground">
                                  {flag.evidence.map((evidence, i) => (
                                    <li key={i} className="truncate">
                                      • {evidence}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                )}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  Recommendations
                </CardTitle>
                <CardDescription>Actions to take based on this analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysis.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm">{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-secondary" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Company Name</p>
                  <p className="text-foreground">{analysis.companyInfo.name}</p>
                </div>

                {analysis.companyInfo.email && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      Email
                    </p>
                    <p className="text-foreground text-sm">{analysis.companyInfo.email}</p>
                  </div>
                )}

                {analysis.companyInfo.phone && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      Phone
                    </p>
                    <p className="text-foreground text-sm">{analysis.companyInfo.phone}</p>
                  </div>
                )}

                {analysis.companyInfo.website && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      Website
                    </p>
                    <p className="text-foreground text-sm">{analysis.companyInfo.website}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full">
                  <Link href="/analyze">Analyze Another Job</Link>
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Download Report
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Share Results
                </Button>
              </CardContent>
            </Card>

            {/* Risk Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {["high", "medium", "low"].map((type) => {
                  const count = analysis.redFlags.filter((f) => f.found && f.type === type).length
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-sm capitalize">{type} Risk</span>
                      <Badge variant={type === "high" ? "destructive" : type === "medium" ? "default" : "secondary"}>
                        {count}
                      </Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading results...</p>
          </div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  )
}
