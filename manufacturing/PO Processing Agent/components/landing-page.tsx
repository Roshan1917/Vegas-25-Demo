import { Button } from "@/components/ui/button"
import Image from "next/image"

interface LandingPageProps {
  onStart: () => void
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Centered Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src="/trigent-logo.svg"
            alt="Trigent"
            width={400}
            height={80}
            className="h-20 w-auto"
          />
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Trigent | PO Processing Agent
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            AI-powered automation for vendor procurement
          </p>
        </div>

        {/* Start Button */}
        <div className="pt-8">
          <Button 
            onClick={onStart}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-xl font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Start Processing
          </Button>
        </div>
      </div>
    </div>
  )
}
