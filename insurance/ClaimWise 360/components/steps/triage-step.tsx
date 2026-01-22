"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Route, Users, Clock, CheckCircle, ArrowRight, Search } from "lucide-react"

interface TriageStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function TriageStep({ claimData, setClaimData, onComplete, onNext }: TriageStepProps) {
  const [selectedAssignee, setSelectedAssignee] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const riskStatus = claimData.riskStatus || "clean"
  const eligibilityStatus = claimData.eligibilityStatus || "pass"

  const getRecommendedRoute = () => {
    if (eligibilityStatus === "fail") {
      return {
        route: "Deny - No Coverage",
        reason: "Policy was not active at time of loss",
        color: "red",
        bgColor: "bg-red-50",
        textColor: "text-red-700",
        borderColor: "border-red-200",
      }
    }

    if (riskStatus === "suspect" || claimData.riskScore >= 60) {
      return {
        route: "Escalate to SIU",
        reason: "High fraud risk detected - requires investigation",
        color: "red",
        bgColor: "bg-red-50",
        textColor: "text-red-700",
        borderColor: "border-red-200",
      }
    }

    if (riskStatus === "review" || eligibilityStatus === "review") {
      return {
        route: "Adjuster Assignment",
        reason: "Manual review required for coverage or risk factors",
        color: "yellow",
        bgColor: "bg-yellow-50",
        textColor: "text-yellow-700",
        borderColor: "border-yellow-200",
      }
    }

    return {
      route: "STP (Straight-Through Processing)",
      reason: "Clean claim with active coverage - auto-approve eligible",
      color: "green",
      bgColor: "bg-green-50",
      textColor: "text-green-700",
      borderColor: "border-green-200",
    }
  }

  const recommendedRoute = getRecommendedRoute()

  const adjusters = [
    { id: "adj001", name: "Sarah Johnson", speciality: "Auto Claims", workload: 12, sla: "3 days" },
    { id: "adj002", name: "Mike Chen", speciality: "Property Claims", workload: 8, sla: "2 days" },
    { id: "adj003", name: "Lisa Rodriguez", speciality: "Complex Claims", workload: 15, sla: "5 days" },
    { id: "adj004", name: "David Kim", speciality: "Auto Claims", workload: 10, sla: "3 days" },
  ]

  const siuInvestigators = [
    { id: "siu001", name: "Robert Martinez", speciality: "Fraud Investigation", workload: 6, sla: "10 days" },
    { id: "siu002", name: "Jennifer Wong", speciality: "Medical Fraud", workload: 4, sla: "14 days" },
    { id: "siu003", name: "Thomas Brown", speciality: "Auto Fraud", workload: 8, sla: "12 days" },
  ]

  const getAssigneeList = () => {
    if (recommendedRoute.route.includes("SIU")) {
      return siuInvestigators
    }
    if (recommendedRoute.route.includes("Adjuster")) {
      return adjusters
    }
    return []
  }

  const assigneeList = getAssigneeList()
  const filteredAssignees = assigneeList.filter(
    (assignee) =>
      assignee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignee.speciality.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const autoTasks = {
    clean: [
      { task: "Order repair estimate", status: "pending", eta: "1 day" },
      { task: "Schedule vehicle inspection", status: "pending", eta: "2 days" },
      { task: "Verify rental coverage", status: "completed", eta: "immediate" },
    ],
    review: [
      { task: "Order police report", status: "pending", eta: "3 days" },
      { task: "Schedule adjuster inspection", status: "pending", eta: "2 days" },
      { task: "Verify policy details", status: "completed", eta: "immediate" },
      { task: "Contact insured for statement", status: "pending", eta: "1 day" },
    ],
    suspect: [
      { task: "Order comprehensive investigation", status: "pending", eta: "5 days" },
      { task: "Request surveillance", status: "pending", eta: "7 days" },
      { task: "Analyze claim patterns", status: "pending", eta: "3 days" },
      { task: "Interview all parties", status: "pending", eta: "10 days" },
    ],
  }

  const currentTasks = autoTasks[riskStatus] || autoTasks.clean

  const handleProceed = () => {
    const assigneeData = selectedAssignee ? assigneeList.find((a) => a.id === selectedAssignee) : null

    setClaimData({
      ...claimData,
      recommendedRoute: recommendedRoute.route,
      assignedTo: assigneeData,
      autoTasks: currentTasks,
      triageComplete: true,
    })
    onComplete()
    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Triage & Routing</h2>
        <p className="text-slate-600 mt-1">Intelligent claim routing and resource assignment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommended Route */}
        <Card className={`${recommendedRoute.borderColor} ${recommendedRoute.bgColor}`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="w-5 h-5 text-blue-600" />
              Recommended Route
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`p-4 bg-white rounded-lg border ${recommendedRoute.borderColor}`}>
              <div className="flex items-center gap-3 mb-2">
                <Badge className={`${recommendedRoute.bgColor} ${recommendedRoute.textColor}`}>
                  {recommendedRoute.route}
                </Badge>
                {recommendedRoute.route.includes("STP") && <CheckCircle className="w-5 h-5 text-green-600" />}
              </div>
              <p className="text-sm text-slate-700">{recommendedRoute.reason}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Risk Score:</span>
                <span className="font-medium">{claimData.riskScore || 0}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Coverage Status:</span>
                <Badge
                  variant={
                    eligibilityStatus === "pass"
                      ? "default"
                      : eligibilityStatus === "review"
                        ? "secondary"
                        : "destructive"
                  }
                >
                  {eligibilityStatus}
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Estimated SLA:</span>
                <span className="font-medium">
                  {recommendedRoute.route.includes("STP")
                    ? "Same day"
                    : recommendedRoute.route.includes("SIU")
                      ? "10-14 days"
                      : "3-5 days"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assignment Panel */}
        {!recommendedRoute.route.includes("STP") && !recommendedRoute.route.includes("Deny") && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-green-600" />
                Assignment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input
                  placeholder={`Search ${recommendedRoute.route.includes("SIU") ? "investigators" : "adjusters"}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredAssignees.map((assignee) => (
                  <div
                    key={assignee.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedAssignee === assignee.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                    onClick={() => setSelectedAssignee(assignee.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm">{assignee.name}</div>
                      <Badge variant="outline" className="text-xs">
                        {assignee.workload} active
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-600 mb-1">{assignee.speciality}</div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">SLA: {assignee.sla}</span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedAssignee && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="text-sm font-medium text-green-900">
                    Selected: {assigneeList.find((a) => a.id === selectedAssignee)?.name}
                  </div>
                  <div className="text-xs text-green-700">
                    Service Level Target: {assigneeList.find((a) => a.id === selectedAssignee)?.sla}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Auto-Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Auto-Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      task.status === "completed"
                        ? "bg-green-500"
                        : task.status === "pending"
                          ? "bg-yellow-500"
                          : "bg-slate-400"
                    }`}
                  ></div>
                  <div>
                    <div className="font-medium text-sm">{task.task}</div>
                    <div className="text-xs text-slate-600">ETA: {task.eta}</div>
                  </div>
                </div>
                <Badge variant={task.status === "completed" ? "default" : "secondary"} className="text-xs">
                  {task.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Integration Endpoints */}
      <Card className="bg-slate-50">
        <CardHeader>
          <CardTitle className="text-sm text-slate-700">Integration Endpoints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                POST
              </Badge>
              <span className="text-slate-600">/hooks/queue/assign</span>
              <Badge className="bg-green-100 text-green-700 text-xs">Ready</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                POST
              </Badge>
              <span className="text-slate-600">/hooks/siu/escalate</span>
              <Badge className="bg-green-100 text-green-700 text-xs">Ready</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={handleProceed}
          disabled={
            !recommendedRoute.route.includes("STP") && !recommendedRoute.route.includes("Deny") && !selectedAssignee
          }
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Proceed → Decision & Payout
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
