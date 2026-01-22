import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Download, CheckCircle, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"

const transactions = [
  {
    name: "204 Load Tender",
    status: "complete",
    description: "Outbound load tender with pickup and delivery details",
    segments: [
      "ISA/GS (IDs, version)",
      "ST/SE",
      "B2/B2A",
      "N1(SH,CN)",
      "G62",
      "L11/REF (PO/BOL)",
      "S5 stops",
      "L5 items",
    ],
  },
  {
    name: "214 Status",
    status: "complete",
    description: "Transportation carrier shipment status message",
    segments: ["B10", "LX loop", "AT7 events (PU/DLV/EX)", "MS1/MS2 geolocation"],
  },
  {
    name: "210 Freight Invoice",
    status: "pending",
    description: "Motor carrier freight details and invoice",
    segments: ["BIG header", "REF*BOL/PO", "IT1 lines", "SAC accessorials", "TDS totals"],
  },
  {
    name: "997/999 Acks",
    status: "warning",
    description: "Functional acknowledgment for transaction validation",
    segments: ["Send/require logic", "negative ack handling"],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "complete":
      return <CheckCircle className="w-4 h-4 text-green-600" />
    case "pending":
      return <Clock className="w-4 h-4 text-yellow-600" />
    case "warning":
      return <AlertCircle className="w-4 h-4 text-red-600" />
    default:
      return null
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "complete":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Complete</Badge>
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    case "warning":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Needs Review</Badge>
    default:
      return null
  }
}

export function ChecklistManifestContent() {
  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <Card className="border-l-4 border-l-blue-600">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Trading Partner Configuration</CardTitle>
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Active</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-0 bg-slate-200">
              <CardContent className="p-4 space-y-3">
                <h4 className="font-semibold text-gray-900">Connection Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Trading Partner:</span>
                    <span className="font-medium">Shipper XYZ ↔ RRNL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transport:</span>
                    <span className="font-medium">AS2 (TLS cert pending)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fallback:</span>
                    <span className="font-medium">SFTP</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-slate-200">
              <CardContent className="p-4 space-y-3">
                <h4 className="font-semibold text-gray-900">Protocol Settings</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">X12 Version:</span>
                    <span className="font-medium">004010</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Acknowledgments:</span>
                    <span className="font-medium">997/999 required</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timeout:</span>
                    <span className="font-medium">15 min (4hr retry)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">EDI Transaction Types</h2>
        <div className="grid gap-4">
          {transactions.map((transaction, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <Collapsible>
                <CollapsibleTrigger className="w-full">
                  <CardHeader className="hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(transaction.status)}
                        <div className="text-left">
                          <CardTitle className="text-lg">{transaction.name}</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">{transaction.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(transaction.status)}
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="pt-0">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">Required Segments</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {transaction.segments.map((segment, segIndex) => (
                          <div key={segIndex} className="flex items-center gap-2 text-sm">
                            <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                            <span className="text-gray-700">{segment}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Export Documentation</h3>
              <p className="text-sm text-gray-600">Download comprehensive EDI documentation and shipping manifests</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="bg-white">
                <Download className="w-4 h-4 mr-2" />
                EDI Checklist (PDF)
              </Button>
              <Button variant="outline" className="bg-white">
                <Download className="w-4 h-4 mr-2" />
                Shipping Manifest (CSV)
              </Button>
              <Button size="lg" asChild>
                <Link href="/send-track">Continue to Send & Track</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
