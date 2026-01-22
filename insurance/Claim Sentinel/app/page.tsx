"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AppLayout } from "@/components/app-layout"
import { TrendingDown, Clock } from "lucide-react"

export default function LandingPage() {
  const router = useRouter()
  const [isStarted, setIsStarted] = useState(false)

  const handleStart = () => {
    setIsStarted(true)
    router.push("/claims")
  }

  if (isStarted) {
    return null // Will redirect to claims queue
  }

  return (
    <AppLayout showSidebar={false}>
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-2xl mx-auto text-center space-y-8 p-8 text-4xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image src="/trigent-logo.svg" alt="Trigent Logo" width={200} height={67} className="h-16 w-auto" />
          </div>

          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground">ClaimSentinel</h1>
            <p className="text-xl text-black">Detect fraud early. Explain every flag.</p>
          </div>

          {/* KPI Chips */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Card className="px-6 py-4 bg-card">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-destructive/10 rounded-full">
                  <TrendingDown className="h-5 w-5 text-destructive" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-black">Fraudulent payouts</div>
                  <div className="font-semibold text-destructive">{"↓ up to 45%"}</div>
                </div>
              </div>
            </Card>

            <Card className="px-6 py-4 bg-card">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-full">
                  <Clock className="h-5 w-5 text-secondary" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-black">Investigation time</div>
                  <div className="font-semibold text-secondary">{"↓ 60–70%"}</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Start Button */}
          <div className="pt-8">
            <Button size="lg" onClick={handleStart} className="px-8 py-3 text-lg font-semibold text-white bg-blue-600">
              Start
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
