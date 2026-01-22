import { FileText, Mail, BarChart3, DollarSign, Database, Map, Check } from 'lucide-react'
import Image from "next/image"

interface SidebarProps {
  currentStep: number
  onStepClick: (step: number) => void
}

export default function Sidebar({ currentStep, onStepClick }: SidebarProps) {
  const steps = [
    { id: 1, title: "Work Order Creation", icon: FileText },
    { id: 2, title: "Vendor Communication", icon: Mail },
    { id: 3, title: "Vendor Quotations & Comparison", icon: BarChart3 },
    { id: 4, title: "Finance Submission", icon: DollarSign },
    { id: 5, title: "ERP Sync", icon: Database },
    { id: 6, title: "Journey Map", icon: Map },
  ]

  return (
    <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
      <div className="mb-8">
        <Image
          src="/trigent-logo.svg"
          alt="Trigent"
          width={120}
          height={40}
          className="h-10 w-auto mb-4"
        />
        <h2 className="text-lg font-semibold text-gray-900">PO Processing Steps</h2>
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
              className={`w-full flex items-center gap-3 p-4 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                  : isCompleted
                  ? 'bg-green-50 text-green-700 hover:bg-green-100'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                isActive 
                  ? 'bg-blue-100' 
                  : isCompleted
                  ? 'bg-green-100'
                  : 'bg-gray-100'
              }`}>
                {isCompleted ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <Icon className={`h-5 w-5 ${
                    isActive ? 'text-blue-600' : 'text-gray-500'
                  }`} />
                )}
              </div>
              <div className="flex-1">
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
