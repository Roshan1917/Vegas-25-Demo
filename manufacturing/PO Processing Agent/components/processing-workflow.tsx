"use client"

import { useState } from "react"
import StepSidebar from "@/components/step-sidebar"
import Step1UploadVendorQuote from "@/components/steps/step1-upload-vendor-quote"
import Step2UploadPreviousPO from "@/components/steps/step2-upload-previous-po"
import Step3ReadMail from "@/components/steps/step3-read-mail"
import Step4DataValidation from "@/components/steps/step4-data-validation"
import Step5ERPUpdates from "@/components/steps/step5-erp-updates"
import Step6ApprovalRouting from "@/components/steps/step6-approval-routing"

interface ProcessingWorkflowProps {
  onComplete: () => void
}

export default function ProcessingWorkflow({ onComplete }: ProcessingWorkflowProps) {
  const [currentStep, setCurrentStep] = useState(1)

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1UploadVendorQuote onNext={() => setCurrentStep(2)} />
      case 2:
        return <Step2UploadPreviousPO onNext={() => setCurrentStep(3)} />
      case 3:
        return <Step3ReadMail onNext={() => setCurrentStep(4)} />
      case 4:
        return <Step4DataValidation onNext={() => setCurrentStep(5)} />
      case 5:
        return <Step5ERPUpdates onNext={() => setCurrentStep(6)} />
      case 6:
        return <Step6ApprovalRouting onNext={onComplete} />
      default:
        return <Step1UploadVendorQuote onNext={() => setCurrentStep(2)} />
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 p-8 overflow-y-auto">
        {renderStep()}
      </div>
      <StepSidebar currentStep={currentStep} onStepClick={setCurrentStep} />
    </div>
  )
}
