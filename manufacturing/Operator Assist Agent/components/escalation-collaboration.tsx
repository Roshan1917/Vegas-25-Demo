"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertTriangle,
  Clock,
  Users,
  Wrench,
  MessageSquare,
  Package,
  ArrowLeft,
  FileText,
  CheckCircle,
  Timer,
} from "lucide-react"

interface EscalationCollaborationProps {
  alarm: any
  onComplete: () => void
}

interface EscalationAction {
  id: string
  title: string
  description: string
  icon: React.ComponentType<any>
  status: "pending" | "in-progress" | "completed"
  slaMinutes?: number
  timeStarted?: Date
}

const generateWorkOrderId = () => {
  const year = new Date().getFullYear().toString().slice(-2)
  const month = (new Date().getMonth() + 1).toString().padStart(2, "0")
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0")
  return `WO-${year}${month}${random}`
}

const mockContext = {
  alarmMeta: {
    asset: "CNC-001",
    code: "Alarm 204",
    description: "Spindle Overload",
    severity: "Critical",
    firstOccurrence: "14:22",
    duration: "00:07",
  },
  stepsAttempted: [
    { step: "Check Tool Condition", result: "Passed", notes: "Tool wear within limits" },
    { step: "Coolant & Chip Evacuation", result: "Passed", notes: "Flow rate 1.8 L/min" },
    { step: "Reduce Feed by 10%", result: "Failed", notes: "Power still exceeding 80%" },
    { step: "Trial Cut", result: "Failed", notes: "Overload persists after 20s" },
  ],
  hypotheses: [
    { cause: "Tool Wear/Damage", confidence: 0.87, citations: ["Haas VF-2 Manual p.132"] },
    { cause: "Spindle Bearing Wear", confidence: 0.61, citations: ["Vibration Analysis Report VA-2024-Q2"] },
  ],
  trendData: "5-min power trend: 65% → 95% (exceeded threshold at 14:22)",
}

export function EscalationCollaboration({ alarm, onComplete }: EscalationCollaborationProps) {
  const [selectedAction, setSelectedAction] = useState<string>("")
  const [escalationActions, setEscalationActions] = useState<EscalationAction[]>([
    {
      id: "andon",
      title: "Raise Andon",
      description: "Alert floor supervisors and start SLA timer",
      icon: AlertTriangle,
      status: "pending",
      slaMinutes: 5,
    },
    {
      id: "workorder",
      title: "Create CMMS Work Order",
      description: "Generate maintenance work order for technical support",
      icon: Wrench,
      status: "pending",
    },
    {
      id: "notify",
      title: "Notify Supervisor",
      description: "Send summary to supervisor chat channel",
      icon: MessageSquare,
      status: "pending",
    },
  ])

  const [workOrderDetails, setWorkOrderDetails] = useState({
    category: "",
    downtimeCode: "",
    priority: "",
    assignee: "",
    dueBy: "",
    description: "",
  })

  const [notificationDetails, setNotificationDetails] = useState({
    recipient: "",
    urgency: "",
    message: "",
  })

  const handleActionStart = (actionId: string) => {
    setEscalationActions((prev) =>
      prev.map((action) =>
        action.id === actionId ? { ...action, status: "in-progress", timeStarted: new Date() } : action,
      ),
    )

    // Simulate API calls and completion
    setTimeout(() => {
      setEscalationActions((prev) =>
        prev.map((action) => (action.id === actionId ? { ...action, status: "completed" } : action)),
      )

      // Show success toast
      if (actionId === "andon") {
        // Simulate Andon SLA timer
        console.log("Andon raised - SLA timer started")
      }
    }, 2000)

    setSelectedAction("")
  }

  const getActionStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTimeElapsed = (startTime?: Date) => {
    if (!startTime) return ""
    const elapsed = Math.floor((Date.now() - startTime.getTime()) / 1000)
    const minutes = Math.floor(elapsed / 60)
    const seconds = elapsed % 60
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Escalation & Collaboration</h2>
          <p className="text-gray-600">Package context and involve additional support</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => {}}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Runbook
          </Button>
          <Button onClick={onComplete}>
            <FileText className="w-4 h-4 mr-2" />
            Go to Incident Log
          </Button>
        </div>
      </div>

      {/* Context Package Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Auto-Packaged Context
          </CardTitle>
          <p className="text-sm text-gray-600">Complete troubleshooting context ready for escalation</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Alarm Meta */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">Asset</h4>
              <p className="text-sm text-gray-600">{mockContext.alarmMeta.asset}</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Alarm</h4>
              <p className="text-sm text-gray-600">
                {mockContext.alarmMeta.code} - {mockContext.alarmMeta.description}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Severity</h4>
              <Badge className="bg-red-100 text-red-800 border-red-200">{mockContext.alarmMeta.severity}</Badge>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Duration</h4>
              <p className="text-sm text-gray-600">{mockContext.alarmMeta.duration}</p>
            </div>
          </div>

          {/* Steps Attempted */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Steps Attempted</h4>
            <div className="space-y-2">
              {mockContext.stepsAttempted.map((step, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">{step.step}</span>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        step.result === "Passed"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : "bg-red-100 text-red-800 border-red-200"
                      }
                    >
                      {step.result}
                    </Badge>
                    <span className="text-xs text-gray-500">{step.notes}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Hypotheses */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">AI Hypotheses</h4>
            <div className="space-y-2">
              {mockContext.hypotheses.map((hypothesis, index) => (
                <div key={index} className="p-2 bg-gray-50 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{hypothesis.cause}</span>
                    <span className="text-xs text-gray-600">{Math.round(hypothesis.confidence * 100)}% confidence</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {hypothesis.citations.map((citation, citIndex) => (
                      <Badge key={citIndex} variant="outline" className="text-xs">
                        {citation}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trend Data */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Trend Snapshot</h4>
            <p className="text-sm text-gray-600 p-2 bg-gray-50 rounded">{mockContext.trendData}</p>
          </div>
        </CardContent>
      </Card>

      {/* Escalation Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-600" />
            Escalation Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {escalationActions.map((action) => {
            const Icon = action.icon
            const isActive = selectedAction === action.id

            return (
              <div key={action.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">{action.title}</h4>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {action.status === "in-progress" && action.timeStarted && (
                      <div className="flex items-center gap-1 text-sm text-blue-600">
                        <Timer className="w-4 h-4" />
                        {getTimeElapsed(action.timeStarted)}
                      </div>
                    )}
                    <Badge className={getActionStatusColor(action.status)}>
                      {action.status === "completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                      {action.status.charAt(0).toUpperCase() + action.status.slice(1)}
                    </Badge>
                  </div>
                </div>

                {/* Action-specific forms */}
                {isActive && action.id === "workorder" && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={workOrderDetails.category}
                          onValueChange={(value) => setWorkOrderDetails((prev) => ({ ...prev, category: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mechanical">Mechanical</SelectItem>
                            <SelectItem value="electrical">Electrical</SelectItem>
                            <SelectItem value="software">Software</SelectItem>
                            <SelectItem value="tooling">Tooling</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="downtime">Downtime Code</Label>
                        <Select
                          value={workOrderDetails.downtimeCode}
                          onValueChange={(value) => setWorkOrderDetails((prev) => ({ ...prev, downtimeCode: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select code" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="DT001">DT001 - Equipment Failure</SelectItem>
                            <SelectItem value="DT002">DT002 - Tool Change</SelectItem>
                            <SelectItem value="DT003">DT003 - Maintenance</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="priority">Priority</Label>
                        <Select
                          value={workOrderDetails.priority}
                          onValueChange={(value) => setWorkOrderDetails((prev) => ({ ...prev, priority: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="urgent">Urgent</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="normal">Normal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="assignee">Assignee</Label>
                        <Select
                          value={workOrderDetails.assignee}
                          onValueChange={(value) => setWorkOrderDetails((prev) => ({ ...prev, assignee: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Assign to" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="maint-team-a">Maintenance Team A</SelectItem>
                            <SelectItem value="maint-team-b">Maintenance Team B</SelectItem>
                            <SelectItem value="specialist">CNC Specialist</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="due">Due By</Label>
                        <Input
                          type="datetime-local"
                          value={workOrderDetails.dueBy}
                          onChange={(e) => setWorkOrderDetails((prev) => ({ ...prev, dueBy: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Additional Description</Label>
                      <Textarea
                        placeholder="Additional details for maintenance team..."
                        value={workOrderDetails.description}
                        onChange={(e) => setWorkOrderDetails((prev) => ({ ...prev, description: e.target.value }))}
                      />
                    </div>
                  </div>
                )}

                {isActive && action.id === "notify" && (
                  <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="recipient">Recipient</Label>
                        <Select
                          value={notificationDetails.recipient}
                          onValueChange={(value) => setNotificationDetails((prev) => ({ ...prev, recipient: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select recipient" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="shift-supervisor">Shift Supervisor</SelectItem>
                            <SelectItem value="production-manager">Production Manager</SelectItem>
                            <SelectItem value="maintenance-lead">Maintenance Lead</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="urgency">Urgency</Label>
                        <Select
                          value={notificationDetails.urgency}
                          onValueChange={(value) => setNotificationDetails((prev) => ({ ...prev, urgency: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select urgency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="immediate">Immediate</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="normal">Normal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message">Custom Message</Label>
                      <Textarea
                        placeholder="Additional message for supervisor..."
                        value={notificationDetails.message}
                        onChange={(e) => setNotificationDetails((prev) => ({ ...prev, message: e.target.value }))}
                      />
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 mt-3">
                  {action.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => setSelectedAction(isActive ? "" : action.id)}
                        variant={isActive ? "secondary" : "outline"}
                      >
                        {isActive ? "Cancel" : "Configure"}
                      </Button>
                      {(action.id !== "workorder" && action.id !== "notify") || isActive ? (
                        <Button
                          size="sm"
                          onClick={() => handleActionStart(action.id)}
                          className="bg-orange-600 hover:bg-orange-700"
                        >
                          Execute
                        </Button>
                      ) : null}
                    </>
                  )}
                  {action.status === "completed" && action.id === "workorder" && (
                    <Badge variant="outline" className="text-xs">
                      WO ID: {generateWorkOrderId()}
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* SLA Timer for Andon */}
      {escalationActions.find((a) => a.id === "andon")?.status === "completed" && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-600" />
              <div>
                <h4 className="font-medium text-amber-900">Andon SLA Active</h4>
                <p className="text-sm text-amber-800">
                  Response expected within 5 minutes. Timer will escalate to red if exceeded.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Success Message */}
      {escalationActions.some((a) => a.status === "completed") && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <h4 className="font-medium text-green-900">Context packaged and sent</h4>
                <p className="text-sm text-green-800">
                  SLA timer started. Support team has been notified with complete troubleshooting context.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
