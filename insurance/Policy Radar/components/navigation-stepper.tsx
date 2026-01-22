"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface Step {
  id: number
  title: string
  status: "complete" | "current" | "upcoming"
}

interface NavigationStepperProps {
  currentStep: number
  onStepClick?: (step: number) => void
}

export function NavigationStepper({ currentStep, onStepClick }: NavigationStepperProps) {
  const steps: Step[] = [
    {
      id: 1,
      title: "Upload & Extract",
      status: currentStep > 1 ? "complete" : currentStep === 1 ? "current" : "upcoming",
    },
    {
      id: 2,
      title: "Audit Results",
      status: currentStep > 2 ? "complete" : currentStep === 2 ? "current" : "upcoming",
    },
    {
      id: 3,
      title: "Finding Detail (Redline)",
      status: currentStep > 3 ? "complete" : currentStep === 3 ? "current" : "upcoming",
    },
    {
      id: 4,
      title: "Report & Export",
      status: currentStep > 4 ? "complete" : currentStep === 4 ? "current" : "upcoming",
    },
  ]

  return (
    <nav className="w-80 bg-white border-r">
      <div className="p-6 border-b">
        <Image src="/trigent-logo.svg" alt="Trigent" width={120} height={40} className="h-10 w-auto" />
      </div>

      <div className="p-6">
        <div className="space-y-2">
          {steps.map((step) => (
            <div
              key={step.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                step.status === "current" && "bg-blue-50 border border-blue-200",
                step.status === "complete" && "bg-green-50",
                step.status === "upcoming" && "hover:bg-gray-50",
              )}
              onClick={() => onStepClick?.(step.id)}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-full text-sm font-medium",
                  step.status === "complete" && "bg-green-500 text-white",
                  step.status === "current" && "bg-blue-500 text-white",
                  step.status === "upcoming" && "bg-gray-200 text-gray-600",
                )}
              >
                {step.status === "complete" ? <Check className="w-4 h-4" /> : step.id}
              </div>
              <span
                className={cn(
                  "text-sm font-medium",
                  step.status === "current" && "text-blue-700",
                  step.status === "complete" && "text-green-700",
                  step.status === "upcoming" && "text-gray-600",
                )}
              >
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
