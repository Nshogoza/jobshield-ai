import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "JobShield - Protect Yourself from Job Scams",
  description: "AI-powered job scam detection to help you identify fake job postings and protect your career search.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Prevent MetaMask connection errors
              if (typeof window !== 'undefined') {
                window.addEventListener('error', function(e) {
                  if (e.message && e.message.includes('MetaMask')) {
                    e.preventDefault();
                    console.warn('MetaMask error suppressed:', e.message);
                    return false;
                  }
                });
                
                window.addEventListener('unhandledrejection', function(e) {
                  if (e.reason && e.reason.message && e.reason.message.includes('MetaMask')) {
                    e.preventDefault();
                    console.warn('MetaMask promise rejection suppressed:', e.reason.message);
                  }
                });
              }
            `,
          }}
        />
      </head>
      <body className={`font-sans ${inter.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
