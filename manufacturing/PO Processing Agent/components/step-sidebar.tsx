import { Upload, FileText, Mail, CheckCircle, Database, Users, Check } from 'lucide-react'
import Image from "next/image"

interface StepSidebarProps {
  currentStep: number
  onStepClick: (step: number) => void
}

export default function StepSidebar({ currentStep, onStepClick }: StepSidebarProps) {
  const steps = [
    { id: 1, title: "Upload Vendor Quote", icon: Upload },
    { id: 2, title: "Upload Previous PO", icon: FileText },
    { id: 3, title: "Read Mail", icon: Mail },
    { id: 4, title: "Data Validation", icon: CheckCircle },
    { id: 5, title: "ERP Updates", icon: Database },
    { id: 6, title: "Approval Routing", icon: Users },
  ]

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <div className="mb-6">
        <Image
          src="/trigent-logo.svg"
          alt="Trigent Softwares"
          width={120}
          height={24}
          className="h-6 w-auto mb-4"
        />
        <h2 className="text-lg font-semibold text-gray-900">Processing Steps</h2>
      </div>
      
      <div className="space-y-2">
        {steps.map((step) => {
          const Icon = step.icon
          const isActive = currentStep === step.id
          const isCompleted = currentStep > step.id
          
          return (
            <button
              key={step.id}
              onClick={() => onStepClick(step.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : isCompleted
                  ? 'bg-green-50 text-green-700 hover:bg-green-100'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                isActive 
                  ? 'bg-blue-100' 
                  : isCompleted
                  ? 'bg-green-100'
                  : 'bg-gray-100'
              }`}>
                {isCompleted ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Icon className={`h-4 w-4 ${
                    isActive ? 'text-blue-600' : 'text-gray-500'
                  }`} />
                )}
              </div>
              <div>
                <div className="font-medium text-sm">{step.title}</div>
                <div className="text-xs opacity-75">Step {step.id}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
