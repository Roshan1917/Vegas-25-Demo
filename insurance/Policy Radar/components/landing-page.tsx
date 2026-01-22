"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { memo, Suspense } from "react"

const LandingPage = memo(function LandingPage() {
  const router = useRouter()

  const handleStart = () => {
    router.push("/upload-preview")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="flex items-center justify-center min-h-screen p-6">
        <Card className="max-w-2xl w-full p-12 text-center space-y-8">
          <div className="space-y-6">
            <div className="flex justify-center">
              <Suspense fallback={<div className="h-10 w-48 bg-gray-200 animate-pulse rounded" />}>
                <Image 
                  src="/trigent-logo.svg" 
                  alt="Trigent Logo" 
                  width={200} 
                  height={40} 
                  className="h-10 w-auto"
                  priority
                  loading="eager"
                />
              </Suspense>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Policy Radar</h1>
              <p className="text-xl text-muted-foreground">Instant policy audits. Clear fixes.</p>
            </div>

            <div className="flex justify-center gap-4">
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                Review time ↓ 65–75%
              </div>
              <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                Fines/disputes ↓ up to 40%
              </div>
            </div>
          </div>

          <Button
            onClick={handleStart}
            size="lg"
            className="px-8 py-3 text-lg bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
          >
            Start
          </Button>
        </Card>
      </main>
    </div>
  )
})

export { LandingPage }
