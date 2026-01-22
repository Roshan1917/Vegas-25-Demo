"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Clock, BarChart3 } from "lucide-react"

interface AuditStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext?: () => void // onNext is optional
}

export function AuditStep({ claimData, setClaimData, onComplete, onNext }: AuditStepProps) {
  const timeline = [
    {
      step: "FNOL Intake",
      timestamp: "2024-03-12 09:15:00",
      duration: "3m 45s",
      status: "completed",
      details: "Email intake processed, entities extracted",
    },
    {
      step: "Document Extraction",
      timestamp: "2024-03-12 09:18:45",
      duration: "2m 12s",
      status: "completed",
      details: "4 documents processed, OCR completed",
    },
    {
      step: "Policy Check",
      timestamp: "2024-03-12 09:20:57",
      duration: "1m 33s",
      status: "completed",
      details: "Coverage verified, policy active",
    },
    {
      step: "Risk Assessment",
      timestamp: "2024-03-12 09:22:30",
      duration: "4m 18s",
      status: "completed",
      details: `Risk score: ${claimData.riskScore || 18} (${claimData.riskStatus || "clean"})`,
    },
    {
      step: "Triage & Routing",
      timestamp: "2024-03-12 09:26:48",
      duration: "1m 55s",
      status: "completed",
      details: `Routed to: ${claimData.recommendedRoute || "STP"}`,
    },
    {
      step: "Decision & Payout",
      timestamp: "2024-03-12 09:28:43",
      duration: "2m 07s",
      status: claimData.settlementComplete ? "completed" : "in-progress",
      details: claimData.decision
        ? `${claimData.decision}: $${claimData.settlementAmount?.toLocaleString() || "0"}`
        : "Processing...",
    },
  ]

  const kpiData = [
    { metric: "Avg Intake-to-Decision Time", value: "18m 32s", change: "-23%", trend: "down" },
    { metric: "STP Rate", value: "43%", change: "+8%", trend: "up" },
    { metric: "Suspect Rate", value: "6%", change: "0%", trend: "stable" },
    { metric: "Leakage Avoided", value: "$2.4M", change: "+15%", trend: "up" },
  ]

  const handleDownloadReport = () => {
    // Simulate PDF download
    const reportContent = `
ClaimWise 360 - AI Claim Report
Generated: ${new Date().toLocaleString()}

CLAIM SUMMARY
Claim ID: ${claimData.claimId}
Policy ID: ${claimData.policyId}
Status: ${claimData.status || "completed"}
Decision: ${claimData.decision || "Approved"}
Settlement: $${claimData.settlementAmount?.toLocaleString() || "0"}

PROCESSING TIMELINE
${timeline.map((t) => `${t.step}: ${t.duration} (${t.status})`).join("\n")}

RISK ASSESSMENT
Risk Score: ${claimData.riskScore || 0}
Risk Status: ${claimData.riskStatus || "clean"}
Fraud Signals: ${claimData.fraudSignals?.length || 0}

AI INSIGHTS
- Document processing: 4 documents, 98% accuracy
- Entity extraction: 12 entities identified
- Risk factors: ${claimData.riskFactors?.length || 0} analyzed
- Coverage validation: Passed

RECOMMENDATIONS
- Continue monitoring similar claim patterns
- Update risk model with new data points
- Review adjuster assignment algorithms
    `.trim()

    const blob = new Blob([reportContent], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `claim-report-${claimData.claimId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleExportCSV = () => {
    const csvContent = [
      "Field,Value,Confidence,Source",
      ...(claimData.extractedEntities || []).map(
        (entity: any) => `"${entity.field}","${entity.value}","${entity.confidence}","${entity.source}"`,
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `claim-entities-${claimData.claimId}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Audit & Reports</h2>
        <p className="text-slate-600 mt-1">Comprehensive claim analysis and operational insights</p>
      </div>

      {/* Claim Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Claim Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeline.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      item.status === "completed"
                        ? "bg-green-500"
                        : item.status === "in-progress"
                          ? "bg-blue-500"
                          : "bg-slate-300"
                    }`}
                  />
                  {index < timeline.length - 1 && <div className="w-px h-8 bg-slate-200 mt-2" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-medium text-sm">{item.step}</div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {item.duration}
                      </Badge>
                      <Badge
                        className={`text-xs ${
                          item.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : item.status === "in-progress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 mb-1">{item.timestamp}</div>
                  <div className="text-sm text-slate-700">{item.details}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Operational KPIs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-green-600" />
            Operational KPIs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData.map((kpi, index) => (
              <div key={index} className="p-4 bg-slate-50 rounded-lg">
                <div className="text-sm text-slate-600 mb-1">{kpi.metric}</div>
                <div className="text-2xl font-bold text-slate-900 mb-2">{kpi.value}</div>
                <div className="flex items-center gap-1">
                  {kpi.trend === "up" && <span className="text-green-600">↗</span>}
                  {kpi.trend === "down" && <span className="text-red-600">↘</span>}
                  {kpi.trend === "stable" && <span className="text-slate-600">→</span>}
                  <span
                    className={`text-xs ${
                      kpi.trend === "up" ? "text-green-600" : kpi.trend === "down" ? "text-red-600" : "text-slate-600"
                    }`}
                  >
                    {kpi.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Download Reports */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Download Reports
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button onClick={handleDownloadReport} variant="outline" className="w-full justify-start bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              AI Claim Report (PDF stub)
            </Button>
            <Button onClick={handleExportCSV} variant="outline" className="w-full justify-start bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export CSV (entities + risk + decision)
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Claim Processing Complete</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-blue-700 font-medium">Total Processing Time</div>
              <div className="text-2xl font-bold text-blue-900">
                {timeline
                  .reduce((total, item) => {
                    const [minutes, seconds] = item.duration.split("m ")
                    return total + Number.parseInt(minutes) + Number.parseInt(seconds.replace("s", "")) / 60
                  }, 0)
                  .toFixed(0)}
                m
              </div>
            </div>
            <div>
              <div className="text-blue-700 font-medium">Final Decision</div>
              <div className="text-2xl font-bold text-blue-900">{claimData.decision || "Approved"}</div>
            </div>
            <div>
              <div className="text-blue-700 font-medium">Settlement Amount</div>
              <div className="text-2xl font-bold text-blue-900">
                ${claimData.settlementAmount?.toLocaleString() || "3,250"}
              </div>
            </div>
          </div>

          {/* Button inside the summary card, bottom-right */}
          <div className="flex justify-end pt-4">
            <Button
              onClick={() => {
                onComplete()
                if (onNext) onNext()
              }}
              className="px-8 py-2 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              View Dashboard & Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
