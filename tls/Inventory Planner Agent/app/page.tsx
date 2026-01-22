"use client"

import { useState } from "react"
import { AppLayout } from "@/components/layout/app-layout"
import { DataConnect } from "@/components/sections/data-connect"
import { Forecast } from "@/components/sections/forecast"
import { ReplenishmentPlan } from "@/components/sections/replenishment-plan"
import { Exceptions } from "@/components/sections/exceptions"
import { Analytics } from "@/components/sections/analytics"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function Home() {
  const [currentView, setCurrentView] = useState<"landing" | "app">("landing")
  const [activeSection, setActiveSection] = useState("data-connect")

  const landingTips = [
    "Follow the 5 steps on the left to complete a full planning cycle.",
    "All sources are already connected—open Data Connect to review.",
    "Use Ask AI Assist anytime for explanations or what-ifs.",
  ]

  const sectionTips: Record<string, string[]> = {
    "data-connect": [
      "Scope controls horizon and service level used in buffers.",
      "Sources are validated; click each to preview schemas.",
      "Next: we'll visualize history and compute a baseline forecast.",
    ],
    forecast: [
      "Hover the chart to see seasonality and clipping.",
      "Use the SKU dropdown to switch examples.",
      "Click Generate Replenishment Plan to compute buffers and orders.",
    ],
    "replenishment-plan": [
      "SS/ROP/EOQ are deterministic—hover to see the math.",
      "Order Qty respects MOQ and case packs.",
      "Use Create PO Draft to package orders by supplier.",
    ],
    exceptions: [
      "Focus on Days of Cover vs Lead Time for stockout risk.",
      "Overstock > 90 DOI: consider transfers before buying more.",
      "Fixes apply immediately to the plan.",
    ],
    analytics: [
      "Balance service level against inventory dollars.",
      "High lead-time σ inflates safety stock—work suppliers to reduce it.",
      "Drill from charts back into Forecast to refine items.",
    ],
  }

  if (currentView === "landing") {
    return (
      <div className="min-h-screen bg-background flex">
        {/* Main Landing Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-2xl text-center space-y-8">
            {/* Hero Section */}
            <div className="space-y-6">
              <div className="flex justify-center mb-6">
                <Image src="/trigent-logo.svg" alt="Trigent" width={180} height={60} className="h-12 w-auto" />
              </div>

              <h1 className="text-5xl font-bold text-black tracking-tight">Inventory Planner Agent</h1>

              {/* Stacked Taglines */}
              <div className="space-y-3">
                <p className="text-2xl font-medium text-black">Forecast demand. Replenish on time.</p>
                <p className="text-xl text-black">Avoid stockouts, overstock, and late shipments.</p>
                <p className="text-xl text-black">Plan what to buy, when, and where.</p>
              </div>

              {/* Value Chips */}
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Badge
                  variant="secondary"
                  className="px-6 py-3 text-base font-medium bg-accent/10 text-black border-accent/20"
                >
                  Forecast accuracy ↑ up to 15%
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-6 py-3 text-base font-medium bg-accent/10 text-black border-accent/20"
                >
                  Inventory cost ↓ 20–50%
                </Badge>
              </div>

              {/* Primary CTA */}
              <div className="pt-6">
                <Button
                  size="lg"
                  className="px-12 py-4 text-lg font-semibold bg-primary hover:bg-primary/90"
                  onClick={() => setCurrentView("app")}
                >
                  Start Planning
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Rail for Landing - Fixed positioning */}
        
      </div>
    )
  }

  return (
    <AppLayout
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      onHomeClick={() => setCurrentView("landing")}
      tips={sectionTips[activeSection] || []}
    >
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          {activeSection === "data-connect" && <DataConnect onReviewForecasts={() => setActiveSection("forecast")} />}

          {activeSection === "forecast" && (
            <Forecast onGenerateReplenishmentPlan={() => setActiveSection("replenishment-plan")} />
          )}

          {activeSection === "replenishment-plan" && (
            <ReplenishmentPlan onCreatePODraft={() => setActiveSection("exceptions")} />
          )}

          {activeSection === "exceptions" && <Exceptions onAnalytics={() => setActiveSection("analytics")} />}

          {activeSection === "analytics" && (
            <Analytics onDrillToForecast={(category) => setActiveSection("forecast")} />
          )}
        </div>
      </div>
    </AppLayout>
  )
}
