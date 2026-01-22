"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Clock,
  TrendingUp,
  Users,
  Eye,
  CheckCircle,
  FileText,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ClaimData {
  id: string
  lob: string
  lossType: string
  riskScore: number
  insured: string
  policy: string
  policyEffective: string
  incident: string
  location: string
  vehicle: string
  vin: string
  media: string[]
}

const claimData: ClaimData = {
  id: "CLM-A10234",
  lob: "Auto",
  lossType: "Collision",
  riskScore: 72,
  insured: "Sarah Johnson",
  policy: "POL-789456",
  policyEffective: "2025-07-30",
  incident: "2025-08-10 08:55–09:22",
  location: "San Jose, CA",
  vehicle: "2018 Honda Civic EX",
  vin: "****1234",
  media: ["3 photos", "1 estimate PDF", "FNOL transcript"],
}

const riskReasons = [
  {
    icon: AlertTriangle,
    title: "Photo EXIF time mismatch (−2h)",
    description: "photo1.jpg EXIF 07:10 vs reported 09:22; GPS 40.7 mi away",
    points: 20,
  },
  {
    icon: Clock,
    title: "Policy inception velocity (11 days)",
    description: "loss occurred 11 days after policy start",
    points: 20,
  },
  {
    icon: TrendingUp,
    title: "Repair estimate outlier (1.7× peer median)",
    description: "parts & labor exceed model-year median",
    points: 15,
  },
  {
    icon: Users,
    title: "Shared phone number across 3 prior claims",
    description: "entity reuse detected",
    points: 10,
  },
]

const scoreBreakdown = [
  { label: "Base", points: 0 },
  { label: "EXIF mismatch", points: 20 },
  { label: "Policy inception <14 days", points: 20 },
  { label: "Outlier estimate (>1.5× peers)", points: 15 },
  { label: "Shared PII across prior claims", points: 10 },
  { label: "Sequence anomaly (attorney contacted pre-FNOL)", points: 7 },
]

function getRiskBand(score: number) {
  if (score >= 60) return { label: "Suspect", color: "text-red-600 bg-red-50" }
  if (score >= 30) return { label: "Review", color: "text-yellow-600 bg-yellow-50" }
  return { label: "Clean", color: "text-green-600 bg-green-50" }
}

export default function ClaimDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [isScoreExpanded, setIsScoreExpanded] = useState(false)
  const [showApproveDialog, setShowApproveDialog] = useState(false)
  const [showRequestDocsDialog, setShowRequestDocsDialog] = useState(false)
  const [approveReason, setApproveReason] = useState("")
  const [requestDocsEmail, setRequestDocsEmail] = useState(
    "Please provide tow receipt, additional photos (uncompressed), and shop itemization.",
  )

  const riskBand = getRiskBand(claimData.riskScore)

  const handleViewEvidence = () => {
    router.push(`/evidence/${params.id}`)
  }

  const handleSendToSIU = () => {
    router.push(`/siu/${params.id}`)
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-foreground">Claim ID {claimData.id}</h2>
          <Badge variant="outline" className="text-sm">
            LOB {claimData.lob}
          </Badge>
          <Badge variant="outline" className="text-sm">
            Loss {claimData.lossType}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hero Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Risk Score Gauge */}
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Fraud Risk Score</h3>
                  <Badge className={cn("px-3 py-1", riskBand.color)}>{riskBand.label}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-foreground">{claimData.riskScore}</span>
                    <span className="text-lg text-muted-foreground">/ 100</span>
                  </div>
                  <Progress value={claimData.riskScore} className="h-3" />
                </div>

                {/* Top Reasons */}
                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">Top reasons:</h4>
                  {riskReasons.map((reason, index) => {
                    const Icon = reason.icon
                    return (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <Icon className="h-5 w-5 text-destructive mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{reason.title}</div>
                          <div className="text-sm text-muted-foreground">{reason.description}</div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          +{reason.points}
                        </Badge>
                      </div>
                    )
                  })}
                </div>

                {/* Explain Score */}
                <Collapsible open={isScoreExpanded} onOpenChange={setIsScoreExpanded}>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-0 h-auto">
                      <span className="font-medium text-foreground">How this score was calculated</span>
                      {isScoreExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2 mt-3">
                    {scoreBreakdown.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-1">
                        <span className="text-sm text-foreground">{item.label}</span>
                        <span className="text-sm font-medium text-foreground">
                          {item.points > 0 ? `+${item.points}` : item.points}
                        </span>
                      </div>
                    ))}
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between items-center font-semibold">
                        <span className="text-foreground">Total</span>
                        <span className="text-foreground">= {claimData.riskScore}</span>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </Card>

            {/* Claim Snapshot */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Claim Snapshot</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-black">Insured:</span>
                  <span className="ml-2 text-foreground font-medium">{claimData.insured}</span>
                </div>
                <div>
                  <span className="text-black">Policy:</span>
                  <span className="ml-2 text-foreground font-medium">
                    {claimData.policy} (effective {claimData.policyEffective})
                  </span>
                </div>
                <div>
                  <span className="text-black">Incident:</span>
                  <span className="ml-2 text-foreground font-medium">{claimData.incident} (window)</span>
                </div>
                <div>
                  <span className="text-black">Location:</span>
                  <span className="ml-2 text-foreground font-medium">{claimData.location}</span>
                </div>
                <div>
                  <span className="text-black">Vehicle:</span>
                  <span className="ml-2 text-foreground font-medium">
                    {claimData.vehicle}, VIN {claimData.vin}
                  </span>
                </div>
                <div>
                  <span className="text-black">Media:</span>
                  <span className="ml-2 text-foreground font-medium">{claimData.media.join(", ")} (all present)</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4 text-black">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Approve Claim</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Override reason:</label>
                        <Select value={approveReason} onValueChange={setApproveReason}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select reason" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="manual-review">Manual review completed</SelectItem>
                            <SelectItem value="additional-evidence">Additional evidence provided</SelectItem>
                            <SelectItem value="false-positive">False positive detection</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={() => setShowApproveDialog(false)}>Approve</Button>
                        <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={showRequestDocsDialog} onOpenChange={setShowRequestDocsDialog}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                      <FileText className="h-4 w-4" />
                      Request Docs
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Request Documents</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Email content:</label>
                        <Textarea
                          value={requestDocsEmail}
                          onChange={(e) => setRequestDocsEmail(e.target.value)}
                          className="mt-1"
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={() => setShowRequestDocsDialog(false)}>Send Request</Button>
                        <Button variant="outline" onClick={() => setShowRequestDocsDialog(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button onClick={handleSendToSIU} className="w-full justify-start gap-2">
                  <Shield className="h-4 w-4" />
                  Send to SIU
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* View Evidence CTA */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Evidence Analysis</h3>
              <p className="text-black">Review detailed evidence, media, and context</p>
            </div>
            <Button onClick={handleViewEvidence} className="gap-2">
              <Eye className="h-4 w-4" />
              View Evidence
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
