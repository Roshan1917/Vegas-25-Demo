"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Clock, Shield, AlertTriangle, ArrowRight, FileText } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const mockChartData = {
  auto: [
    { day: "Mon", claims: 24 },
    { day: "Tue", claims: 31 },
    { day: "Wed", claims: 28 },
    { day: "Thu", claims: 35 },
    { day: "Fri", claims: 42 },
    { day: "Sat", claims: 18 },
    { day: "Sun", claims: 15 },
  ],
  property: [
    { day: "Mon", claims: 12 },
    { day: "Tue", claims: 18 },
    { day: "Wed", claims: 15 },
    { day: "Thu", claims: 22 },
    { day: "Fri", claims: 28 },
    { day: "Sat", claims: 8 },
    { day: "Sun", claims: 6 },
  ],
  health: [
    { day: "Mon", claims: 45 },
    { day: "Tue", claims: 52 },
    { day: "Wed", claims: 48 },
    { day: "Thu", claims: 58 },
    { day: "Fri", claims: 62 },
    { day: "Sat", claims: 35 },
    { day: "Sun", claims: 28 },
  ],
  "workers-comp": [
    { day: "Mon", claims: 8 },
    { day: "Tue", claims: 12 },
    { day: "Wed", claims: 10 },
    { day: "Thu", claims: 15 },
    { day: "Fri", claims: 18 },
    { day: "Sat", claims: 3 },
    { day: "Sun", claims: 2 },
  ],
}

const domainMetrics = {
  auto: {
    claimsInQueue: { value: 28, change: "+12%" },
    avgTimeToDecision: { value: "2h 17m", change: "-23%" },
    stpRate: { value: "43%", change: "+8%" },
    suspectRate: { value: "6%", change: "0%" },
  },
  property: {
    claimsInQueue: { value: 15, change: "+5%" },
    avgTimeToDecision: { value: "4h 32m", change: "-18%" },
    stpRate: { value: "28%", change: "+12%" },
    suspectRate: { value: "9%", change: "+2%" },
  },
  health: {
    claimsInQueue: { value: 67, change: "+18%" },
    avgTimeToDecision: { value: "1h 45m", change: "-35%" },
    stpRate: { value: "62%", change: "+15%" },
    suspectRate: { value: "3%", change: "-1%" },
  },
  "workers-comp": {
    claimsInQueue: { value: 9, change: "-8%" },
    avgTimeToDecision: { value: "6h 15m", change: "-12%" },
    stpRate: { value: "18%", change: "+3%" },
    suspectRate: { value: "12%", change: "+4%" },
  },
}

interface OverviewStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onNext: () => void
}

export function OverviewStep({ claimData, setClaimData, onNext }: OverviewStepProps) {
  const currentDomain = claimData.domain || "auto"
  const currentMetrics = domainMetrics[currentDomain]
  const currentChartData = mockChartData[currentDomain]

  const handleDomainChange = (value: string) => {
    setClaimData({ ...claimData, domain: value })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Overview Dashboard</h2>
          <p className="text-slate-600 mt-1">
            Automated intake, validation, enrichment, triage, and decisioning powered by AI.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Select value={currentDomain} onValueChange={handleDomainChange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">Auto Insurance</SelectItem>
              <SelectItem value="property">Property Insurance</SelectItem>
              <SelectItem value="health">Health Insurance</SelectItem>
              <SelectItem value="workers-comp">Workers' Comp</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-blue-700">Claims In Queue</CardTitle>
              <FileText className="w-4 h-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900">{currentMetrics.claimsInQueue.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-xs text-green-600">{currentMetrics.claimsInQueue.change} from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-50 to-teal-100 border-teal-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-teal-700">Avg Time To Decision</CardTitle>
              <Clock className="w-4 h-4 text-teal-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-900">{currentMetrics.avgTimeToDecision.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-xs text-green-600">{currentMetrics.avgTimeToDecision.change} improvement</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-green-700">STP Rate</CardTitle>
              <Shield className="w-4 h-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-900">{currentMetrics.stpRate.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-600" />
              <span className="text-xs text-green-600">{currentMetrics.stpRate.change} this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-orange-700">Suspect Rate</CardTitle>
              <AlertTriangle className="w-4 h-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900">{currentMetrics.suspectRate.value}</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-slate-600">{currentMetrics.suspectRate.change} vs last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              7-Day Intake Volume - {currentDomain.charAt(0).toUpperCase() + currentDomain.slice(1).replace("-", " ")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentChartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="claims"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={{ fill: "#0ea5e9", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">CLM-240312-4567 Approved</div>
                <div className="text-xs text-slate-600">{currentDomain} claim processed via STP</div>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                2m ago
              </Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">CLM-240312-4566 Escalated</div>
                <div className="text-xs text-slate-600">High risk score - routed to SIU</div>
              </div>
              <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                5m ago
              </Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">CLM-240312-4565 In Review</div>
                <div className="text-xs text-slate-600">Assigned to adjuster J. Smith</div>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                12m ago
              </Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
              <div className="flex-1">
                <div className="text-sm font-medium">System Health Check</div>
                <div className="text-xs text-slate-600">All AI models operational</div>
              </div>
              <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                1h ago
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={onNext}
          size="lg"
          className="px-8 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Start New Claim
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
