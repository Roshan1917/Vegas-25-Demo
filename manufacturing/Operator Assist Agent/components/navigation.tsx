"use client"

import { cn } from "@/lib/utils"
import { AlertTriangle, Search, BookOpen, CheckCircle, Users, FileText, BarChart3, Check } from "lucide-react"

interface NavigationProps {
  currentView: string
  onNavigate: (view: string) => void
  className?: string
}

const navigationItems = [
  {
    id: "alarm-inbox",
    label: "Alarm Inbox",
    icon: AlertTriangle,
    completed: false,
  },
  {
    id: "alarm-detail",
    label: "Alarm Detail (AI Triage)",
    icon: Search,
    completed: false,
  },
  {
    id: "runbook-wizard",
    label: "Runbook Wizard",
    icon: BookOpen,
    completed: false,
  },
  {
    id: "verify-recovery",
    label: "Verify & Recovery",
    icon: CheckCircle,
    completed: false,
  },
  {
    id: "escalation-collaboration",
    label: "Escalation & Collaboration",
    icon: Users,
    completed: false,
  },
  {
    id: "incident-log",
    label: "Incident Log",
    icon: FileText,
    completed: false,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    completed: false,
  },
]

export function Navigation({ currentView, onNavigate, className }: NavigationProps) {
  return (
    <nav className={cn("flex flex-col", className)}>
      {/* Logo in Navigation */}
      <div className="p-4 border-b border-gray-200">
        <img src="/trigent-logo.svg" alt="Trigent" className="h-8 w-auto" />
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-4">
        {navigationItems.map((item, index) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          const isCompleted = item.completed

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-150",
                "hover:bg-gray-50",
                isActive && "bg-blue-50 border-r-2 border-blue-600 text-blue-700",
                !isActive && "text-gray-700",
              )}
            >
              {/* Step Number or Checkmark */}
              <div
                className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium",
                  isCompleted && "bg-green-100 text-green-700",
                  isActive && !isCompleted && "bg-blue-100 text-blue-700",
                  !isActive && !isCompleted && "bg-gray-100 text-gray-500",
                )}
              >
                {isCompleted ? <Check className="w-3 h-3" /> : <span>{index + 1}</span>}
              </div>

              {/* Icon */}
              <Icon className={cn("w-4 h-4", isActive && "text-blue-600", !isActive && "text-gray-500")} />

              {/* Label */}
              <span className={cn("text-sm font-medium", isActive && "text-blue-700", !isActive && "text-gray-700")}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
