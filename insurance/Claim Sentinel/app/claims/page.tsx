"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Claim {
  id: string
  lob: "Auto" | "Property"
  type: string
  reported: string
  amount: string
  risk: number
  status: "Open" | "SIU" | "Closed"
}

const claims: Claim[] = [
  {
    id: "CLM-A10234",
    lob: "Auto",
    type: "Collision",
    reported: "2025-08-10 09:22",
    amount: "$7,850",
    risk: 72,
    status: "Open",
  },
  {
    id: "CLM-H55891",
    lob: "Property",
    type: "Hail",
    reported: "2025-08-09 18:05",
    amount: "$12,400",
    risk: 58,
    status: "Open",
  },
  {
    id: "CLM-A10177",
    lob: "Auto",
    type: "Theft",
    reported: "2025-08-01 02:14",
    amount: "$3,100",
    risk: 24,
    status: "Open",
  },
  {
    id: "CLM-P22011",
    lob: "Property",
    type: "Water",
    reported: "2025-07-28 07:40",
    amount: "$18,900",
    risk: 65,
    status: "Open",
  },
  {
    id: "CLM-A10298",
    lob: "Auto",
    type: "Vandalism",
    reported: "2025-08-12 14:33",
    amount: "$4,200",
    risk: 41,
    status: "Open",
  },
  {
    id: "CLM-P22045",
    lob: "Property",
    type: "Fire",
    reported: "2025-08-11 22:15",
    amount: "$28,500",
    risk: 78,
    status: "Open",
  },
  {
    id: "CLM-A10301",
    lob: "Auto",
    type: "Collision",
    reported: "2025-08-11 16:45",
    amount: "$9,750",
    risk: 33,
    status: "Open",
  },
  {
    id: "CLM-H55923",
    lob: "Property",
    type: "Wind",
    reported: "2025-08-10 11:20",
    amount: "$15,600",
    risk: 19,
    status: "Open",
  },
  {
    id: "CLM-A10315",
    lob: "Auto",
    type: "Theft",
    reported: "2025-08-09 03:42",
    amount: "$22,100",
    risk: 84,
    status: "SIU",
  },
  {
    id: "CLM-P22067",
    lob: "Property",
    type: "Flood",
    reported: "2025-08-08 19:30",
    amount: "$31,200",
    risk: 52,
    status: "Open",
  },
  {
    id: "CLM-A10289",
    lob: "Auto",
    type: "Glass",
    reported: "2025-08-07 12:18",
    amount: "$850",
    risk: 12,
    status: "Closed",
  },
  {
    id: "CLM-H55834",
    lob: "Property",
    type: "Hail",
    reported: "2025-08-06 08:55",
    amount: "$8,900",
    risk: 29,
    status: "Open",
  },
]

function getRiskBand(risk: number): { label: string; color: string } {
  if (risk <= 29) return { label: "Clean", color: "bg-green-100 text-green-800" }
  if (risk <= 59) return { label: "Review", color: "bg-yellow-100 text-yellow-800" }
  return { label: "Suspect", color: "bg-red-100 text-red-800" }
}

export default function ClaimsQueuePage() {
  const router = useRouter()
  const [lobFilter, setLobFilter] = useState("All")
  const [riskFilter, setRiskFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")

  const filteredClaims = claims.filter((claim) => {
    if (lobFilter !== "All" && claim.lob !== lobFilter) return false
    if (riskFilter !== "All") {
      const riskBand = getRiskBand(claim.risk).label
      if (riskBand !== riskFilter) return false
    }
    if (statusFilter !== "All" && claim.status !== statusFilter) return false
    return true
  })

  const handleClaimClick = (claimId: string) => {
    router.push(`/claim/${claimId}`)
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Claims Queue section heading */}
        <div>
          <h1 className="text-2xl text-foreground font-bold">Claims Queue</h1>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground">LOB:</label>
              <Select value={lobFilter} onValueChange={setLobFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Auto">Auto</SelectItem>
                  <SelectItem value="Property">Property</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground">Risk band:</label>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Clean">Clean</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Suspect">Suspect</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground">Status:</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="SIU">SIU</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Claims Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-foreground">Claim ID</th>
                  <th className="text-left p-4 font-medium text-foreground">LOB & Type</th>
                  <th className="text-left p-4 font-medium text-foreground">Reported</th>
                  <th className="text-left p-4 font-medium text-foreground">Amount</th>
                  <th className="text-left p-4 font-medium text-foreground">Risk</th>
                  <th className="text-left p-4 font-medium text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredClaims.map((claim) => {
                  const riskBand = getRiskBand(claim.risk)
                  return (
                    <tr
                      key={claim.id}
                      className="border-b border-border hover:bg-muted/30 cursor-pointer transition-colors"
                      onClick={() => handleClaimClick(claim.id)}
                    >
                      <td className="p-4">
                        <span className="font-medium text-foreground">{claim.id}</span>
                      </td>
                      <td className="p-4">
                        <div className="text-foreground">
                          {claim.lob} – {claim.type}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-foreground">Reported {claim.reported}</div>
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-foreground">{claim.amount}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{claim.risk}</span>
                          <Badge className={cn("text-xs", riskBand.color)}>{riskBand.label}</Badge>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="text-foreground">
                          {claim.status}
                        </Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
