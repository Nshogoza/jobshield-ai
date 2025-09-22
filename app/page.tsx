import { Shield, Upload, FileText, AlertTriangle, CheckCircle, TrendingUp, ArrowRight, Code, Database, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">JobShield</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
              How It Works
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
              Pricing
            </Link>
          </nav>
          <Button asChild className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 text-sm font-medium">
            <Link href="/analyze">Get Started</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        {/* Animated Background Particles */}
        <div className="particles">
          <div className="particle w-4 h-4 top-10" style={{animationDelay: '0s'}}></div>
          <div className="particle w-6 h-6 top-20" style={{animationDelay: '1s'}}></div>
          <div className="particle w-3 h-3 top-32" style={{animationDelay: '2s'}}></div>
          <div className="particle w-5 h-5 top-16" style={{animationDelay: '3s'}}></div>
          <div className="particle w-4 h-4 top-24" style={{animationDelay: '4s'}}></div>
          <div className="particle w-2 h-2 top-40" style={{animationDelay: '5s'}}></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-bounce-custom hover-glow">
            <Shield className="h-4 w-4 animate-wave" />
            AI-Powered Job Scam Detection
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight animate-zoom-in">
            Protect Your Career from
            <span className="text-blue-600 gradient-text animate-glow"> Job Scams</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-in-left">
            Advanced AI technology analyzes job postings to detect potential scams, 
            protecting you from fraudulent opportunities and keeping your career safe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-4">
            <Button size="lg" asChild className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-base font-medium transition-all duration-200 hover-lift hover-glow animate-pulse-subtle">
              <Link href="/analyze" className="flex items-center gap-2 group">
                Start Free Analysis
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-2 animate-bounce-custom" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-base font-medium transition-all duration-200 hover-scale hover-rotate">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
        <div className="text-center p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Code className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Machine Learning</h3>
          <p className="text-gray-600 text-sm">Advanced NLP models trained on millions of job postings</p>
        </div>
        <div className="text-center p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Database className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Analysis</h3>
          <p className="text-gray-600 text-sm">Instant processing with sub-second response times</p>
        </div>
        <div className="text-center p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Zap className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Enterprise Security</h3>
          <p className="text-gray-600 text-sm">Bank-grade encryption and privacy protection</p>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gray-50 relative">
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/20 rounded-full animate-float"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-purple-200/20 rounded-full animate-float-reverse"></div>
        <div className="absolute bottom-10 left-1/4 w-12 h-12 bg-green-200/20 rounded-full animate-float"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-1 hover-bounce">
              <div className="text-4xl font-bold text-blue-600 mb-2 animate-glow">10,000+</div>
              <div className="text-gray-600">Job Postings Analyzed</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-2 hover-bounce">
              <div className="text-4xl font-bold text-blue-600 mb-2 animate-glow">99.2%</div>
              <div className="text-gray-600">Accuracy Rate</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-3 hover-bounce">
              <div className="text-4xl font-bold text-blue-600 mb-2 animate-glow">5,000+</div>
              <div className="text-gray-600">Scams Prevented</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">Key Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
              Comprehensive protection powered by advanced AI algorithms
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-2 hover-glow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-rotate animate-pulse-subtle">
                <Shield className="h-8 w-8 text-blue-600 animate-wave" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI-Powered Detection</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced machine learning algorithms analyze job postings for suspicious patterns and red flags.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-3 hover-glow">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-rotate animate-pulse-subtle">
                <CheckCircle className="h-8 w-8 text-green-600 animate-bounce-custom" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Instant Results</h3>
              <p className="text-gray-600 leading-relaxed">
                Get comprehensive analysis results within seconds, helping you make informed decisions quickly.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover-lift animate-zoom-in stagger-4 hover-glow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 hover-rotate animate-pulse-subtle">
                <TrendingUp className="h-8 w-8 text-purple-600 animate-float" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Reports</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive detailed breakdowns of potential risks with actionable recommendations for your safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in-up stagger-1">
              Simple, fast, and reliable job scam detection in three easy steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center animate-zoom-in stagger-2">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 hover-bounce animate-glow">
                <span className="text-2xl font-bold text-white animate-bounce-custom">1</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Submit Job Posting</h3>
              <p className="text-gray-600 leading-relaxed">
                Copy and paste the job posting text or upload a document containing the job details.
              </p>
            </div>
            <div className="text-center animate-zoom-in stagger-3">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 hover-bounce animate-glow">
                <span className="text-2xl font-bold text-white animate-bounce-custom">2</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">AI Analysis</h3>
              <p className="text-gray-600 leading-relaxed">
                Our advanced AI algorithms analyze the content for suspicious patterns, unrealistic offers, and red flags.
              </p>
            </div>
            <div className="text-center animate-zoom-in stagger-4">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 hover-bounce animate-glow">
                <span className="text-2xl font-bold text-white animate-bounce-custom">3</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Get Results</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive a comprehensive risk assessment with detailed explanations and actionable recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-blue-600">

        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Ready to Protect Your Career?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who trust JobShield to keep their career search safe and secure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 text-base font-medium transition-colors duration-200">
              <Link href="/analyze" className="flex items-center gap-2">
                Start Free Analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-4 text-base font-medium transition-colors duration-200">
              View API Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Shield className="h-5 w-5 text-gray-900" />
              </div>
              <span className="text-xl font-semibold text-white">JobShield</span>
            </div>
            <div className="text-gray-400 text-sm">© 2024 JobShield. Protecting careers from scams.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
