"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Check,
  ChevronRight,
  Home,
  FileText,
  Search,
  Shield,
  Calculator,
  Route,
  CreditCard,
  BarChart3,
  Settings,
  TrendingUp,
} from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { OverviewStep } from "@/components/steps/overview-step"
import { FNOLIntakeStep } from "@/components/steps/fnol-intake-step"
import { DocExtractionStep } from "@/components/steps/doc-extraction-step"
import { PolicyCheckStep } from "@/components/steps/policy-check-step"
import { RiskScoreStep } from "@/components/steps/risk-score-step"
import { TriageStep } from "@/components/steps/triage-step"
import { DecisionStep } from "@/components/steps/decision-step"
import { AuditStep } from "@/components/steps/audit-step"
import { SettingsStep } from "@/components/steps/settings-step"

const steps = [
  { id: "fnol", title: "FNOL Intake", icon: FileText },
  { id: "extraction", title: "Doc & Evidence Extraction", icon: Search },
  { id: "policy", title: "Policy & Coverage Check", icon: Shield },
  { id: "risk", title: "Claim Normalization & Risk Score", icon: Calculator },
  { id: "triage", title: "Triage & Routing", icon: Route },
  { id: "decision", title: "Decision & Payout (Simulated)", icon: CreditCard },
  { id: "audit", title: "Audit & Reports", icon: BarChart3 },
  { id: "settings", title: "Settings", icon: Settings },
  { id: "dashboard", title: "Dashboard & Analytics", icon: TrendingUp },
]

export function ClaimWiseApp() {
  const [currentStep, setCurrentStep] = useState("fnol")
  const [completedSteps, setCompletedSteps] = useState<string[]>([])
  const [claimData, setClaimData] = useState({
    claimId: "", // Start empty
    policyId: `POL-${Math.floor(Math.random() * 999999)
      .toString()
      .padStart(6, "0")}`,
    testScenario: "clean",
    domain: "auto",
    riskScore: 0,
    status: "intake",
    documents: [],
    entities: [],
    decision: null,
    paymentId: null,
  })

  const completeStep = (stepId: string) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId])
    }
  }

  const navigateToStep = (stepId: string) => {
    setCurrentStep(stepId)
    // Auto-scroll to top when navigating
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Auto-scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [currentStep])

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "fnol":
        return (
          <FNOLIntakeStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("fnol")}
            onNext={() => navigateToStep("extraction")}
          />
        )
      case "extraction":
        return (
          <DocExtractionStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("extraction")}
            onNext={() => navigateToStep("policy")}
          />
        )
      case "policy":
        return (
          <PolicyCheckStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("policy")}
            onNext={() => navigateToStep("risk")}
          />
        )
      case "risk":
        return (
          <RiskScoreStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("risk")}
            onNext={() => navigateToStep("triage")}
          />
        )
      case "triage":
        return (
          <TriageStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("triage")}
            onNext={() => navigateToStep("decision")}
          />
        )
      case "decision":
        return (
          <DecisionStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("decision")}
            onNext={() => navigateToStep("audit")}
          />
        )
      case "audit":
        return (
          <AuditStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("audit")}
            onNext={() => navigateToStep("dashboard")}
          />
        )
      case "settings":
        return <SettingsStep />
      case "dashboard":
        return <OverviewStep claimData={claimData} setClaimData={setClaimData} onNext={() => navigateToStep("fnol")} />
      default:
        return (
          <FNOLIntakeStep
            claimData={claimData}
            setClaimData={setClaimData}
            onComplete={() => completeStep("fnol")}
            onNext={() => navigateToStep("extraction")}
          />
        )
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Navigation */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-slate-200">
          <div className="w-32 h-8 relative mb-2">
            <Image src="/trigent-logo.svg" alt="Company Logo" fill className="object-contain" />
          </div>
          <Button
            onClick={() => window.location.reload()}
            variant="ghost"
            size="sm"
            className="w-full justify-start mt-2 text-slate-600 hover:text-slate-900"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>

        {/* Navigation Steps */}
        <div className="flex-1 p-4 space-y-2">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = currentStep === step.id
            const isCompleted = completedSteps.includes(step.id)

            return (
              <button
                key={step.id}
                onClick={() => navigateToStep(step.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200",
                  isActive ? "bg-blue-50 text-blue-700 border border-blue-200" : "hover:bg-slate-50 text-slate-700",
                )}
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                    isCompleted
                      ? "bg-green-100 text-green-700"
                      : isActive
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-500",
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{step.title}</div>
                </div>
                {isActive && <ChevronRight className="w-4 h-4" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">ClaimWise 360</h1>
          </div>
          {claimData.claimId && (
            <div className="text-right">
              <p className="text-sm text-slate-600">Claim ID: {claimData.claimId}</p>
            </div>
          )}
        </div>

        {/* Step Content */}
        <div className="flex-1 p-6 overflow-auto">{renderCurrentStep()}</div>
      </div>
    </div>
  )
}
