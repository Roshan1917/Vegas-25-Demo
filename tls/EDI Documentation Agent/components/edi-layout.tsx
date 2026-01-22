"use client"

import type React from "react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Home, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { ChatDrawer } from "./chat-drawer"

const steps = [
  { id: "carrier-profile", label: "Carrier Profile & Uploads", href: "/carrier-profile" },
  { id: "extract-validate", label: "Extract & Validate", href: "/extract-validate" },
  { id: "checklist-manifest", label: "EDI Checklist & Manifest", href: "/checklist-manifest" },
  { id: "send-track", label: "Send & Track", href: "/send-track" },
  { id: "analytics", label: "Analytics", href: "/analytics" },
]

const rightRailTips = {
  "carrier-profile": [
    "Check SCAC, DOT, and MC at a glance—this page shows them together.",
    "Insurance expiry dates matter: we'll flag anything within 30 days.",
    "Click Extract with AI to parse IDs, limits, and expiries from the PDFs.",
  ],
  "extract-validate": [
    "Use the badges to spot blockers: Fail must be resolved; Warn is advisory.",
    "Open sources from the Entities table to verify a value on the original PDF.",
    "Next step builds your X12 204/214/210 checklist from these results.",
  ],
  "checklist-manifest": [
    "Confirm your ISA/GS IDs and 004010 version here.",
    "Make sure AT7 events include pickup, delivery, and exceptions.",
    "Share the PDF and CSV with the carrier as your source of truth.",
  ],
  "send-track": [
    "Use this page to drive the timeline to 'Onboarded'.",
    "Keep the email short and action-oriented—missing items first.",
    "After smoke test, lock in the cadence for 214 status updates.",
  ],
  analytics: [
    "Target <6 days average to onboard.",
    "If 214 errors spike, verify AT7 and MS1/MS2 mappings.",
    "Use the funnel to spot document bottlenecks.",
  ],
}

interface EDILayoutProps {
  children: React.ReactNode
  currentStep: string
}

export function EDILayout({ children, currentStep }: EDILayoutProps) {
  const [isRightRailOpen, setIsRightRailOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  const currentStepIndex = steps.findIndex((step) => step.id === currentStep)
  const tips = rightRailTips[currentStep as keyof typeof rightRailTips] || []

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-60 bg-white border-r border-gray-200 flex flex-col">
        {/* Brand Strip */}
        <div className="p-6 border-b border-gray-200">
          <div className="h-10 w-auto">
            <Image src="/trigent-logo.svg" alt="Trigent" width={120} height={40} className="h-8 w-auto" />
          </div>
        </div>

        {/* Navigation Steps */}
        <nav className="flex-1 p-4 space-y-2">
          {steps.map((step, index) => (
            <Link
              key={step.id}
              href={step.href}
              className={cn(
                "block px-4 py-3 text-sm font-medium rounded-lg transition-colors relative",
                currentStep === step.id
                  ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50",
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold",
                    currentStep === step.id
                      ? "bg-blue-600 text-white"
                      : index < currentStepIndex
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-600",
                  )}
                >
                  {index + 1}
                </div>
                {step.label}
              </div>
            </Link>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 flex items-center justify-between py-7">
          <h1 className="text-gray-900 font-bold text-2xl">EDI Documentation Agent</h1>
          <Button variant="outline" size="sm" asChild>
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Link>
          </Button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>

      {/* Right Rail */}
      <div
        className={cn(
          "bg-white border-l border-gray-200 transition-all duration-300 flex flex-col",
          isRightRailOpen ? "w-80" : "w-0",
        )}
      >
        {isRightRailOpen && (
          <>
            <div className="flex-1 p-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">How to use this page</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{tip}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
            <div className="p-6 border-t border-gray-200">
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white" onClick={() => setIsChatOpen(true)}>
                <Search className="w-4 h-4 mr-2" />
                Ask AI Assist
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Right Rail Toggle */}
      <Button
        variant="outline"
        size="sm"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-10 bg-transparent"
        onClick={() => setIsRightRailOpen(!isRightRailOpen)}
      >
        {isRightRailOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </Button>

      {/* Chat Drawer */}
      <ChatDrawer isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}
