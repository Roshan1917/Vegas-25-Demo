import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function LandingContent() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Logo Section */}
      <div className="flex justify-center pb-0.5 pt-[100px]">
        <img src="/trigent-logo.svg" alt="Trigent Logo" className="h-16 w-auto" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-4xl mx-auto p-8">
          <div className="text-center space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-gray-900">EDI Documentation Agent</h1>

              <div className="space-y-2 text-lg text-gray-600">
                <p>Automate onboarding paperwork.</p>
                <p>Catch missing info before go-live.</p>
                <p>Generate EDI checklists your carriers can follow.</p>
                <p>Onboard partners in days, not weeks.</p>
              </div>
            </div>

            <div className="flex justify-center gap-6">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-700">↓ 40%</div>
                  <div className="text-sm text-green-600">Data errors</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-700">↓ 50%</div>
                  <div className="text-sm text-blue-600">Onboarding time</div>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" asChild>
              <Link href="/carrier-profile">Start Onboarding</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
