"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Shield,
  Clock,
  Camera,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Pause,
  ChevronDown,
  ChevronRight,
  Save,
  Users,
} from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface RunbookWizardProps {
  alarm: any
  onComplete: () => void
  onExit: () => void
}

interface RunbookStep {
  id: string
  title: string
  purpose: string
  howTo: string
  expectedValue: string
  hasTimer?: boolean
  timerDuration?: number
  hasPhoto?: boolean
  hasSimulatedAction?: boolean
  actionType?: "pause" | "clear-fault" | "reset-drive" | "reduce-feed" | "trial-cut"
  status: "pending" | "in-progress" | "passed" | "failed"
  alternativePath?: {
    title: string
    steps: string[]
  }
}

const runbookTemplates = {
  "CNC-001-204": {
    title: "RB-CNC-204 · Spindle Overload (CNC-001)",
    steps: [
      {
        id: "check-tool",
        title: "Check Tool Condition",
        purpose: "Verify cutting tool integrity and wear condition",
        howTo: "Inspect cutting tool for visible wear, chipping, or damage. Take photo of tool condition.",
        expectedValue: "No visible damage, wear within acceptable limits",
        hasPhoto: true,
        status: "pending" as const,
        alternativePath: {
          title: "Tool Replacement Required",
          steps: [
            "Stop spindle and engage tool change position",
            "Remove damaged tool using proper tool holder",
            "Install new tool of same specification",
            "Perform tool offset measurement and update program",
          ],
        },
      },
      {
        id: "coolant-chips",
        title: "Coolant & Chip Evacuation",
        purpose: "Ensure adequate cooling and chip removal",
        howTo: "Verify coolant flow rate and clear any chip buildup from work area",
        expectedValue: "Flow > 1.5 L/min, chips cleared",
        hasTimer: true,
        timerDuration: 60,
        status: "pending" as const,
        alternativePath: {
          title: "Coolant System Issue",
          steps: [
            "Check coolant tank level and refill if needed",
            "Inspect coolant lines for blockages",
            "Clean coolant nozzles and filters",
            "Test coolant pump operation",
          ],
        },
      },
      {
        id: "reduce-feed",
        title: "Reduce Feed by 10%",
        purpose: "Lower cutting forces to prevent overload",
        howTo: "Apply feed rate override to reduce cutting load",
        expectedValue: "Power < 80% rated for 30 seconds",
        hasSimulatedAction: true,
        actionType: "reduce-feed",
        status: "pending" as const,
      },
      {
        id: "trial-cut",
        title: "Trial Cut",
        purpose: "Test machining stability under reduced load",
        howTo: "Run 20-second test cut while monitoring power and vibration trends",
        expectedValue: "Stable power and vibration within normal range",
        hasTimer: true,
        timerDuration: 20,
        hasSimulatedAction: true,
        actionType: "trial-cut",
        status: "pending" as const,
        alternativePath: {
          title: "Still Experiencing Overload",
          steps: [
            "Swap cutting tool for fresh tool",
            "Re-zero tool offsets in program",
            "Proceed to Verify & Recovery phase",
            "Monitor for 5 minutes before full production",
          ],
        },
      },
    ],
  },
  "PKG-3-E32": {
    title: "RB-PKG-E32 · Cartoner Infeed Jam (PKG-3)",
    steps: [
      {
        id: "stop-guard",
        title: "Stop & Guard Open",
        purpose: "Safely access jammed area",
        howTo: "Confirm machine stop and safety interlock engagement before opening guard",
        expectedValue: "Interlock confirmed, safe access achieved",
        status: "pending" as const,
      },
      {
        id: "guide-rails",
        title: "Guide Rail Alignment",
        purpose: "Ensure proper product guidance",
        howTo: "Align guide rails to 500ml recipe marks and verify positioning",
        expectedValue: "Rails aligned to specification marks",
        hasPhoto: true,
        status: "pending" as const,
      },
      {
        id: "sensor-check",
        title: "Sensor Check",
        purpose: "Verify infeed detection system",
        howTo: "Test infeed photoeye by blocking and unblocking sensor",
        expectedValue: "ON/OFF detection confirmed",
        status: "pending" as const,
      },
      {
        id: "restart-sequence",
        title: "Restart Sequence",
        purpose: "Restore normal operation in proper order",
        howTo: "Start conveyor, then cartoner, then packer in sequence",
        expectedValue: "All systems running smoothly",
        hasTimer: true,
        timerDuration: 90,
        hasSimulatedAction: true,
        actionType: "restart-sequence",
        status: "pending" as const,
        alternativePath: {
          title: "Jam Recurs",
          steps: [
            "Reduce line speed by 15% for 5 minutes",
            "Monitor for recurring jams",
            "Proceed to Verify & Recovery if stable",
            "Escalate if jams continue",
          ],
        },
      },
    ],
  },
}

export function RunbookWizard({ alarm, onComplete, onExit }: RunbookWizardProps) {
  const [safetyGateCompleted, setSafetyGateCompleted] = useState(false)
  const [safetyChecks, setSafetyChecks] = useState({
    ppe: false,
    loto: false,
    area: false,
  })
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [steps, setSteps] = useState<RunbookStep[]>([])
  const [runbookTitle, setRunbookTitle] = useState("")
  const [timers, setTimers] = useState<{ [key: string]: number }>({})
  const [activeTimers, setActiveTimers] = useState<{ [key: string]: boolean }>({})
  const [expandedAlternatives, setExpandedAlternatives] = useState<{ [key: string]: boolean }>({})
  const [actionStates, setActionStates] = useState<{
    [key: string]: "idle" | "command" | "confirm" | "complete"
  }>({})

  // Initialize runbook based on alarm
  useEffect(() => {
    if (alarm) {
      const template = runbookTemplates[alarm.id as keyof typeof runbookTemplates]
      if (template) {
        setRunbookTitle(template.title)
        setSteps(template.steps)
      }
    }
  }, [alarm])

  // Timer management
  useEffect(() => {
    const intervals: { [key: string]: NodeJS.Timeout } = {}

    Object.keys(activeTimers).forEach((stepId) => {
      if (activeTimers[stepId] && timers[stepId] > 0) {
        intervals[stepId] = setInterval(() => {
          setTimers((prev) => {
            const newTime = prev[stepId] - 1
            if (newTime <= 0) {
              setActiveTimers((prevActive) => ({ ...prevActive, [stepId]: false }))
              return { ...prev, [stepId]: 0 }
            }
            return { ...prev, [stepId]: newTime }
          })
        }, 1000)
      }
    })

    return () => {
      Object.values(intervals).forEach(clearInterval)
    }
  }, [activeTimers, timers])

  const handleSafetyCheck = (check: keyof typeof safetyChecks) => {
    setSafetyChecks((prev) => ({ ...prev, [check]: !prev[check] }))
  }

  const canProceedFromSafety = () => {
    return Object.values(safetyChecks).every(Boolean)
  }

  const handleSafetyGateComplete = () => {
    if (canProceedFromSafety()) {
      setSafetyGateCompleted(true)
    }
  }

  const handleStepAction = (stepId: string, action: "pass" | "fail" | "start-timer" | "execute-action") => {
    if (action === "start-timer") {
      const step = steps.find((s) => s.id === stepId)
      if (step?.hasTimer && step.timerDuration) {
        setTimers((prev) => ({ ...prev, [stepId]: step.timerDuration! }))
        setActiveTimers((prev) => ({ ...prev, [stepId]: true }))
      }
    } else if (action === "execute-action") {
      setActionStates((prev) => ({ ...prev, [stepId]: "command" }))

      setTimeout(() => setActionStates((prev) => ({ ...prev, [stepId]: "confirm" })), 1000)
      setTimeout(() => setActionStates((prev) => ({ ...prev, [stepId]: "complete" })), 2000)
      setTimeout(() => setActionStates((prev) => ({ ...prev, [stepId]: "idle" })), 3000)
    } else {
      setSteps((prev) =>
        prev.map((step) => (step.id === stepId ? { ...step, status: action === "pass" ? "passed" : "failed" } : step)),
      )

      if (action === "fail") {
        setExpandedAlternatives((prev) => ({ ...prev, [stepId]: true }))
      }
    }
  }

  const getActionButtonText = (actionType: string) => {
    switch (actionType) {
      case "pause":
        return "Pause Machine"
      case "clear-fault":
        return "Clear Fault"
      case "reset-drive":
        return "Reset Drive"
      case "reduce-feed":
        return "Reduce Feed 10%"
      case "trial-cut":
        return "Start Trial Cut"
      case "restart-sequence":
        return "Restart Sequence"
      default:
        return "Execute Action"
    }
  }

  const getActionProgress = (stepId: string) => {
    const state = actionStates[stepId] || "idle"
    switch (state) {
      case "command":
        return { progress: 33, text: "Command" }
      case "confirm":
        return { progress: 66, text: "Confirm" }
      case "complete":
        return { progress: 100, text: "Complete" }
      default:
        return { progress: 0, text: "Ready" }
    }
  }

  if (!safetyGateCompleted) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Safety Gate</h2>
          <Button variant="outline" onClick={onExit}>
            <Save className="w-4 h-4 mr-2" />
            Save & Exit
          </Button>
        </div>

        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-800">
              <Shield className="w-5 h-5" />
              Safety Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-red-100 border border-red-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-900">Important Safety Notice</h4>
                  <p className="text-sm text-red-800">Never bypass interlocks. If uncertain, escalate.</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox id="ppe" checked={safetyChecks.ppe} onCheckedChange={() => handleSafetyCheck("ppe")} />
                <label htmlFor="ppe" className="text-sm font-medium">
                  PPE verified (safety glasses, gloves, appropriate footwear)
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox id="loto" checked={safetyChecks.loto} onCheckedChange={() => handleSafetyCheck("loto")} />
                <label htmlFor="loto" className="text-sm font-medium">
                  LOTO procedures completed (if applicable)
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox id="area" checked={safetyChecks.area} onCheckedChange={() => handleSafetyCheck("area")} />
                <label htmlFor="area" className="text-sm font-medium">
                  Work area secured and clear of personnel
                </label>
              </div>
            </div>

            <Button
              onClick={handleSafetyGateComplete}
              disabled={!canProceedFromSafety()}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              <Shield className="w-4 h-4 mr-2" />I have secured the area
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Runbook Wizard</h2>
          <p className="text-gray-600">{runbookTitle}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onExit}>
            <Save className="w-4 h-4 mr-2" />
            Save & Exit
          </Button>
          <Button variant="outline" onClick={() => {}}>
            <Users className="w-4 h-4 mr-2" />
            Escalate
          </Button>
        </div>
      </div>

      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-gray-600">
              {steps.filter((s) => s.status === "passed").length} of {steps.length} steps completed
            </span>
          </div>
          <Progress value={(steps.filter((s) => s.status === "passed").length / steps.length) * 100} />
        </CardContent>
      </Card>

      {/* Runbook Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => (
          <Card
            key={step.id}
            className={`${step.status === "passed" ? "border-green-200 bg-green-50" : step.status === "failed" ? "border-red-200 bg-red-50" : ""}`}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step.status === "passed"
                        ? "bg-green-100 text-green-700"
                        : step.status === "failed"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {step.status === "passed" ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : step.status === "failed" ? (
                      <XCircle className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span>{step.title}</span>
                </div>
                <Badge variant={step.status === "passed" ? "default" : "secondary"}>
                  {step.status === "passed" ? "Passed" : step.status === "failed" ? "Failed" : "Pending"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Purpose</h4>
                  <p className="text-gray-600">{step.purpose}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">How-to</h4>
                  <p className="text-gray-600">{step.howTo}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Expected</h4>
                  <p className="text-gray-600">{step.expectedValue}</p>
                </div>
              </div>

              {/* Timer */}
              {step.hasTimer && (
                <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Timer</span>
                      <span className="text-sm text-gray-600">
                        {Math.floor((timers[step.id] || 0) / 60)}:
                        {((timers[step.id] || 0) % 60).toString().padStart(2, "0")}
                      </span>
                    </div>
                    <Progress
                      value={
                        step.timerDuration
                          ? ((step.timerDuration - (timers[step.id] || 0)) / step.timerDuration) * 100
                          : 0
                      }
                    />
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleStepAction(step.id, "start-timer")}
                    disabled={activeTimers[step.id]}
                  >
                    {activeTimers[step.id] ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                </div>
              )}

              {/* Control Action */}
              {step.hasSimulatedAction && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Control Action</span>
                    <Button
                      size="sm"
                      onClick={() => handleStepAction(step.id, "execute-action")}
                      disabled={actionStates[step.id] !== "idle" && actionStates[step.id] !== undefined}
                    >
                      {getActionButtonText(step.actionType || "")}
                    </Button>
                  </div>
                  {actionStates[step.id] && actionStates[step.id] !== "idle" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Progress</span>
                        <span>{getActionProgress(step.id).text}</span>
                      </div>
                      <Progress value={getActionProgress(step.id).progress} />
                    </div>
                  )}
                </div>
              )}

              {/* Photo Proof */}
              {step.hasPhoto && (
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Camera className="w-5 h-5 text-gray-600" />
                  <span className="text-sm">Photo proof required</span>
                  <Button size="sm" variant="outline">
                    Take Photo
                  </Button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => handleStepAction(step.id, "pass")}
                  disabled={step.status !== "pending"}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark Passed
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleStepAction(step.id, "fail")}
                  disabled={step.status !== "pending"}
                  className="border-red-200 text-red-700 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Fail & Branch
                </Button>
              </div>

              {/* Alternative Path */}
              {step.alternativePath && (
                <Collapsible
                  open={expandedAlternatives[step.id]}
                  onOpenChange={(open) => setExpandedAlternatives((prev) => ({ ...prev, [step.id]: open }))}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-0 h-auto">
                      <span className="text-sm font-medium text-amber-700">{step.alternativePath.title}</span>
                      {expandedAlternatives[step.id] ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-2">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <ol className="list-decimal list-inside space-y-1 text-sm text-amber-800">
                        {step.alternativePath.steps.map((altStep, altIndex) => (
                          <li key={altIndex}>{altStep}</li>
                        ))}
                      </ol>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Complete Button */}
      {steps.every((s) => s.status === "passed") && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-medium text-green-900 mb-2">All Steps Completed</h3>
            <p className="text-sm text-green-800 mb-4">Ready to proceed to verification phase</p>
            <Button onClick={onComplete} className="bg-green-600 hover:bg-green-700">
              Proceed to Verify & Recovery
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
