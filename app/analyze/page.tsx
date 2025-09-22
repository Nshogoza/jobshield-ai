"use client"
import { useState } from "react"
import { Shield, Upload, Castle as Paste, ArrowLeft, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileUpload } from "@/components/file-upload"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function AnalyzePage() {
  const [jobText, setJobText] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const router = useRouter()

  const handleTextAnalysis = async () => {
    if (!jobText.trim()) return

    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobText: jobText.trim(),
          fileName: null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze job posting")
      }

      const result = await response.json()

      // Navigate to results page with the analysis data
      const encodedText = encodeURIComponent(jobText)
      router.push(`/results?text=${encodedText}`)
    } catch (error) {
      console.error("Analysis failed:", error)
      // Handle error - could show a toast or error message
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleFileSelect = (file: File) => {
    setUploadedFile(file)
  }

  const handleFileRemove = () => {
    setUploadedFile(null)
  }

  const handleFileAnalysis = async () => {
    if (!uploadedFile) return

    setIsAnalyzing(true)
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobText: null,
          fileName: uploadedFile.name,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze uploaded file")
      }

      const result = await response.json()

      // Navigate to results page with file info
      router.push(`/results?file=${uploadedFile.name}`)
    } catch (error) {
      console.error("File analysis failed:", error)
      // Handle error - could show a toast or error message
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="sm" asChild className="text-gray-600 hover:text-gray-900">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">JobShield</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Shield className="h-4 w-4" />
            AI-Powered Job Scam Detection
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Analyze Job Posting
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get instant AI-powered analysis to detect potential job scams and protect your career. 
            Upload or paste any job posting for comprehensive risk assessment.
          </p>
        </div>

        {/* Analysis Interface */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white mb-2">Submit Job Posting</h2>
            <p className="text-blue-100">Choose your preferred method to analyze the job posting</p>
          </div>
          <div className="p-8">
            <Tabs defaultValue="text" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100 p-1 rounded-xl">
                <TabsTrigger value="text" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg py-3">
                  <Paste className="h-4 w-4" />
                  Paste Text
                </TabsTrigger>
                <TabsTrigger value="file" className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-lg py-3">
                  <Upload className="h-4 w-4" />
                  Upload File
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-6 mt-8">
                <div className="space-y-3">
                  <label htmlFor="job-text" className="text-lg font-semibold text-gray-900 block">
                    Job Posting Content
                  </label>
                  <Textarea
                    id="job-text"
                    placeholder="Paste the complete job posting here...\n\nInclude:\n• Job title and description\n• Company name and details\n• Salary and benefits\n• Requirements and qualifications\n• Contact information\n• Application process"
                    value={jobText}
                    onChange={(e) => setJobText(e.target.value)}
                    className="min-h-[350px] resize-none border-2 border-gray-200 focus:border-blue-500 rounded-xl p-4 text-base leading-relaxed"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      {jobText.length} characters • Include complete details for accurate analysis
                    </p>
                    {jobText.length > 100 && (
                      <span className="text-sm text-green-600 font-medium">✓ Good length for analysis</span>
                    )}
                  </div>
                </div>
                <Button
                  onClick={handleTextAnalysis}
                  disabled={!jobText.trim() || isAnalyzing}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                      Analyzing Job Posting...
                    </>
                  ) : (
                    <>
                      <Shield className="h-5 w-5 mr-3" />
                      Analyze Job Posting
                    </>
                  )}
                </Button>
              </TabsContent>

              <TabsContent value="file" className="space-y-6 mt-8">
                <div className="space-y-3">
                  <label className="text-lg font-semibold text-gray-900 block">
                    Upload Job Posting File
                  </label>
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    selectedFile={uploadedFile}
                    onFileRemove={handleFileRemove}
                    maxSize={10}
                  />
                  <p className="text-sm text-gray-500">
                    Supported formats: PDF, DOC, DOCX, TXT • Max size: 10MB
                  </p>
                </div>

                <Button
                  onClick={handleFileAnalysis}
                  disabled={!uploadedFile || isAnalyzing}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                      Processing File...
                    </>
                  ) : (
                    <>
                      <Shield className="h-5 w-5 mr-3" />
                      Analyze Uploaded File
                    </>
                  )}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">What We Analyze</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Company Verification</p>
                  <p className="text-sm text-gray-600">
                    Legitimacy checks and contact validation
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Compensation Analysis</p>
                  <p className="text-sm text-gray-600">Detection of unrealistic salary offers</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Job Description</p>
                  <p className="text-sm text-gray-600">Clarity and legitimacy assessment</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Contact Methods</p>
                  <p className="text-sm text-gray-600">Suspicious communication detection</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Privacy & Security</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">No Data Storage</p>
                  <p className="text-sm text-gray-600">Analyzed data is not permanently stored</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Encrypted Processing</p>
                  <p className="text-sm text-gray-600">
                    Secure, encrypted data transmission
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">Anonymous Analysis</p>
                  <p className="text-sm text-gray-600">
                    No personal information required
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">GDPR Compliant</p>
                  <p className="text-sm text-gray-600">Full regulatory compliance</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
              <Loader2 className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
                <div>
                  <p className="font-semibold text-gray-900">Submit Content</p>
                  <p className="text-sm text-gray-600">Paste text or upload job posting file</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
                <div>
                  <p className="font-semibold text-gray-900">AI Analysis</p>
                  <p className="text-sm text-gray-600">Advanced algorithms scan for red flags</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</div>
                <div>
                  <p className="font-semibold text-gray-900">Get Results</p>
                  <p className="text-sm text-gray-600">Receive detailed risk assessment</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</div>
                <div>
                  <p className="font-semibold text-gray-900">Stay Protected</p>
                  <p className="text-sm text-gray-600">Make informed career decisions</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16">
          <p className="text-gray-500 mb-6">Trusted by job seekers worldwide</p>
          <div className="flex items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="font-medium">10,000+ Analyses</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="font-medium">99.9% Accuracy</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="font-medium">Enterprise Security</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
