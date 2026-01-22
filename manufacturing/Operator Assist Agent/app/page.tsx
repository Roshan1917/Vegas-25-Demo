"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { TopBar } from "@/components/top-bar"
import { AlarmInbox } from "@/components/alarm-inbox"
import { AlarmDetail } from "@/components/alarm-detail"
import { RunbookWizard } from "@/components/runbook-wizard"
import { VerifyRecovery } from "@/components/verify-recovery"
import { EscalationCollaboration } from "@/components/escalation-collaboration"
import { IncidentLog } from "@/components/incident-log"
import { Analytics } from "@/components/analytics"

export default function Home() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentView, setCurrentView] = useState("alarm-inbox")
  const [currentAlarm, setCurrentAlarm] = useState(null)
  const [runbookInProgress, setRunbookInProgress] = useState(false)

  const handleStart = () => {
    setIsStarted(true)
    setCurrentView("alarm-inbox")
  }

  const handleHome = () => {
    if (runbookInProgress) {
      const confirmed = window.confirm("Leave runbook? Progress will be saved in Incident Log.")
      if (!confirmed) return
    }
    setIsStarted(false)
    setCurrentView("alarm-inbox")
    setCurrentAlarm(null)
    setRunbookInProgress(false)
  }

  const handleNavigation = (view: string) => {
    setCurrentView(view)
  }

  const handleAlarmSelect = (alarm: any) => {
    setCurrentAlarm(alarm)
    setCurrentView("alarm-detail")
  }

  const handleRunbookStart = () => {
    setRunbookInProgress(true)
    setCurrentView("runbook-wizard")
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Company Logo */}
          <div className="flex justify-center mb-8">
            <img src="/trigent-logo.svg" alt="Trigent" className="h-16 w-auto" />
          </div>

          {/* App Name and Tagline */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">Operator Assist</h1>
            <p className="text-xl text-gray-600">Faster fixes with AI-guided troubleshooting.</p>
          </div>

          {/* KPI Chips */}
          <div className="flex flex-wrap justify-center gap-4 py-6">
            <Badge variant="secondary" className="px-4 py-2 text-sm bg-green-100 text-green-800 border-green-200">
              First-Time Resolution +50–60% (target)
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm bg-blue-100 text-blue-800 border-blue-200">
              Supervisor Reliance −40–55% (target)
            </Badge>
          </div>

          {/* Start Button */}
          <Button
            onClick={handleStart}
            size="lg"
            className="px-12 py-4 text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Start
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Navigation */}
      <Navigation currentView={currentView} onNavigate={handleNavigation} className="w-64 bg-white shadow-lg" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <TopBar onHome={handleHome} />

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {currentView === "alarm-inbox" && <AlarmInbox onAlarmSelect={handleAlarmSelect} />}
          {currentView === "alarm-detail" && (
            <AlarmDetail alarm={currentAlarm} onRunbookStart={handleRunbookStart} onNavigate={handleNavigation} />
          )}
          {currentView === "runbook-wizard" && (
            <RunbookWizard
              alarm={currentAlarm}
              onComplete={() => {
                setRunbookInProgress(false)
                setCurrentView("verify-recovery")
              }}
              onExit={() => {
                setRunbookInProgress(false)
                setCurrentView("incident-log")
              }}
            />
          )}
          {currentView === "verify-recovery" && (
            <VerifyRecovery
              alarm={currentAlarm}
              onResolved={() => setCurrentView("incident-log")}
              onEscalate={() => setCurrentView("escalation-collaboration")}
            />
          )}
          {currentView === "escalation-collaboration" && (
            <EscalationCollaboration alarm={currentAlarm} onComplete={() => setCurrentView("incident-log")} />
          )}
          {currentView === "incident-log" && <IncidentLog />}
          {currentView === "analytics" && <Analytics />}
        </main>
      </div>
    </div>
  )
}
