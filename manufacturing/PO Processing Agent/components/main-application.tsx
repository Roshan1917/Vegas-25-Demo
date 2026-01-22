"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import WorkOrderCreation from "@/components/steps/work-order-creation"
import VendorCommunication from "@/components/steps/vendor-communication"
import VendorQuotations from "@/components/steps/vendor-quotations"
import FinanceSubmission from "@/components/steps/finance-submission"
import ERPSync from "@/components/steps/erp-sync"
import JourneyMap from "@/components/steps/journey-map"
import { WorkOrderProvider } from "@/contexts/work-order-context"

export default function MainApplication() {
  const [currentStep, setCurrentStep] = useState(1)

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <WorkOrderCreation onNext={() => setCurrentStep(2)} />
      case 2:
        return <VendorCommunication onNext={() => setCurrentStep(3)} />
      case 3:
        return <VendorQuotations onNext={() => setCurrentStep(4)} />
      case 4:
        return <FinanceSubmission onNext={() => setCurrentStep(5)} />
      case 5:
        return <ERPSync onNext={() => setCurrentStep(6)} />
      case 6:
        return <JourneyMap />
      default:
        return <WorkOrderCreation onNext={() => setCurrentStep(2)} />
    }
  }

  return (
    <WorkOrderProvider>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar currentStep={currentStep} onStepClick={setCurrentStep} />
        <div className="flex-1 p-8 overflow-y-auto">
          {renderStep()}
        </div>
      </div>
    </WorkOrderProvider>
  )
}
