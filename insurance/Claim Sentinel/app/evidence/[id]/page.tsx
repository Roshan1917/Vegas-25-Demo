"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Users, ImageIcon, ArrowLeft, FileText, AlertTriangle, CheckCircle } from "lucide-react"

const inconsistencies = [
  {
    id: "timestamp",
    type: "Timestamps",
    description: "Reported 09:22 vs EXIF 07:10 (Δ 2:12)",
    severity: "high",
    selected: false,
  },
  {
    id: "policy",
    type: "Policy velocity",
    description: "11 days from inception to loss",
    severity: "high",
    selected: false,
  },
  {
    id: "ip",
    type: "IP/Device",
    description: "FNOL submitted from IP geolocated Sacramento, CA (85 mi from incident)",
    severity: "medium",
    selected: false,
  },
  {
    id: "duplicates",
    type: "Duplicates",
    description: "Bank account ending …4421 appears on 2 other claims in last 18 months",
    severity: "medium",
    selected: false,
  },
]

const mediaFiles = [
  {
    name: "photo1.jpg",
    time: "07:10",
    gps: "37.78, -122.45",
    device: "iPhone 13",
    thumbnail: "/damaged-car-front.png",
  },
  {
    name: "photo2.jpg",
    time: "07:12",
    gps: "37.78, -122.46",
    device: "iPhone 13",
    thumbnail: "/damaged-car-side.png",
  },
  {
    name: "photo3.jpg",
    time: "07:13",
    gps: "37.78, -122.47",
    device: "iPhone 13",
    thumbnail: "/damaged-car-rear.png",
  },
]

const entities = [
  {
    type: "Phone",
    value: "(408) 555-0133",
    occurrences: "3 historical claims",
    risk: "high",
  },
  {
    type: "Email",
    value: "s.johnson@example.com",
    occurrences: "2 prior claims (paid)",
    risk: "medium",
  },
  {
    type: "Repair shop",
    value: "QuickFix Auto #227",
    occurrences: "4 claims (2 outlier estimates)",
    risk: "high",
  },
]

export default function EvidenceAnalysisPage() {
  const router = useRouter()
  const params = useParams()
  const [selectedInconsistencies, setSelectedInconsistencies] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("inconsistencies")

  const handleInconsistencyToggle = (id: string) => {
    setSelectedInconsistencies((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const handleBackToClaim = () => {
    router.push(`/claim/${params.id}`)
  }

  const handleComposeSIU = () => {
    router.push(`/siu/${params.id}`)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600 bg-red-50"
      case "medium":
        return "text-yellow-600 bg-yellow-50"
      default:
        return "text-green-600 bg-green-50"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "text-red-600 bg-red-50"
      case "medium":
        return "text-yellow-600 bg-yellow-50"
      default:
        return "text-green-600 bg-green-50"
    }
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-foreground">Evidence Analysis</h2>
          <Badge variant="outline" className="text-sm">
            CLM-A10234
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              {/* Inconsistencies Tab */}
              <TabsContent value="inconsistencies" className="space-y-4">
                <Card className="p-6 shadow-sm border-l-4 border-l-red-500">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <h3 className="text-xl font-semibold text-foreground">Detected Inconsistencies</h3>
                  </div>
                  <div className="space-y-3">
                    {inconsistencies.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <Checkbox
                          checked={selectedInconsistencies.includes(item.id)}
                          onCheckedChange={() => handleInconsistencyToggle(item.id)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-foreground">{item.type}:</span>
                            <Badge className={getSeverityColor(item.severity)} variant="secondary">
                              {item.severity}
                            </Badge>
                          </div>
                          <p className="text-sm leading-relaxed text-black">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <Button
                      disabled={selectedInconsistencies.length === 0}
                      className="gap-2 bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        console.log("Adding to SIU memo:", selectedInconsistencies)
                      }}
                    >
                      <FileText className="h-4 w-4" />
                      Add to SIU memo ({selectedInconsistencies.length})
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* Media Tab */}
              <TabsContent value="media" className="space-y-4">
                <Card className="p-6 shadow-sm border-l-4 border-l-blue-500">
                  <div className="flex items-center gap-2 mb-4">
                    <ImageIcon className="h-5 w-5 text-blue-600" />
                    <h3 className="text-xl font-semibold text-foreground">Media Files</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {mediaFiles.map((file) => (
                      <div
                        key={file.name}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <img
                          src={file.thumbnail || "/placeholder.svg"}
                          alt={file.name}
                          className="w-full h-24 object-cover rounded mb-3"
                        />
                        <p className="font-medium text-foreground text-sm">{file.name}</p>
                      </div>
                    ))}
                  </div>

                  <h4 className="font-semibold text-foreground mb-3 text-lg">EXIF Data</h4>
                  <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr className="border-b border-gray-200">
                          <th className="text-left p-4 font-semibold text-foreground">File</th>
                          <th className="text-left p-4 font-semibold text-foreground">Time</th>
                          <th className="text-left p-4 font-semibold text-foreground">GPS</th>
                          <th className="text-left p-4 font-semibold text-foreground">Device</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mediaFiles.map((file) => (
                          <tr key={file.name} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="p-4 text-foreground font-medium">{file.name}</td>
                            <td className="p-4 text-foreground">{file.time}</td>
                            <td className="p-4 text-foreground">{file.gps}</td>
                            <td className="p-4 text-foreground">{file.device}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-foreground">
                      <strong>Forensics notes:</strong> No copy-move artifacts detected; metadata intact.
                    </p>
                  </div>
                </Card>
              </TabsContent>

              {/* Context Tab */}
              <TabsContent value="context" className="space-y-4">
                <Card className="p-6 shadow-sm border-l-4 border-l-green-500">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-5 w-5 text-green-600" />
                    <h3 className="text-xl font-semibold text-foreground">Contextual Information</h3>
                  </div>
                  <div className="space-y-6">
                    {/* Map Panel */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Location Analysis
                      </h4>
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <img
                          src="/map-two-locations.png"
                          alt="Location map"
                          className="w-full h-48 object-cover rounded mb-3"
                        />
                        <p className="text-sm text-foreground">
                          <strong>Distance discrepancy:</strong> Claimed spot vs EXIF cluster (distance 40.7 mi)
                        </p>
                      </div>
                    </div>

                    {/* Weather Check */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Weather Conditions</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-gray-200 rounded-lg bg-green-50">
                          <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-semibold text-foreground">No precipitation</span>
                          </div>
                          <p className="text-xs text-muted-foreground">No hail/precipitation near claimed time</p>
                        </div>
                        <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
                          <div className="text-sm text-foreground">
                            <strong>Conditions:</strong> 68°F, wind 6 mph
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Traffic Note */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Traffic Analysis</h4>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-sm text-foreground">Minor congestion; no CHP incident logged within 5 mi.</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Entities Tab */}
              <TabsContent value="entities" className="space-y-4">
                <Card className="p-6 shadow-sm border-l-4 border-l-purple-500">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-purple-600" />
                    <h3 className="text-xl font-semibold text-foreground">Shared Identifiers</h3>
                  </div>
                  <div className="space-y-3">
                    {entities.map((entity, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-foreground">{entity.type}:</span>
                            <code className="text-sm bg-white px-3 py-1 rounded border text-foreground">
                              {entity.value}
                            </code>
                          </div>
                          <p className="text-sm text-muted-foreground">{entity.occurrences}</p>
                        </div>
                        <Badge className={getRiskColor(entity.risk)} variant="secondary">
                          {entity.risk} risk
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-2">
            <Card className="p-4 sticky top-6 bg-stone-200">
              <h4 className="font-semibold text-black mb-4 text-center">Analysis Sections</h4>
              <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="w-full">
                <TabsList className="grid w-full grid-rows-4 h-auto bg-gray-50 gap-2">
                  <TabsTrigger
                    value="inconsistencies"
                    className="flex items-center justify-start gap-3 p-4 h-auto data-[state=active]:bg-white data-[state=active]:text-black text-black"
                  >
                    <AlertTriangle className="h-4 w-4 text-black flex-shrink-0" />
                    <div className="text-left flex-1">
                      <div className="font-medium text-black">Inconsistencies</div>
                      <div className="text-xs text-black">Timeline & policy issues</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger
                    value="media"
                    className="flex items-center justify-start gap-3 p-4 h-auto data-[state=active]:bg-white data-[state=active]:text-black text-black"
                  >
                    <ImageIcon className="h-4 w-4 text-black flex-shrink-0" />
                    <div className="text-left flex-1">
                      <div className="font-medium text-black">Media</div>
                      <div className="text-xs text-black">Photos & EXIF data</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger
                    value="context"
                    className="flex items-center justify-start gap-3 p-4 h-auto data-[state=active]:bg-white data-[state=active]:text-black text-black"
                  >
                    <MapPin className="h-4 w-4 text-black flex-shrink-0" />
                    <div className="text-left flex-1">
                      <div className="font-medium text-black">Context</div>
                      <div className="text-xs text-black">Location & weather</div>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger
                    value="entities"
                    className="flex items-center justify-start gap-3 p-4 h-auto data-[state=active]:bg-white data-[state=active]:text-black text-black"
                  >
                    <Users className="h-4 w-4 text-black flex-shrink-0" />
                    <div className="text-left flex-1">
                      <div className="font-medium text-black">Entities</div>
                      <div className="text-xs text-black">Shared identifiers</div>
                    </div>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <Card className="p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={handleBackToClaim} className="gap-2 bg-transparent hover:bg-gray-50">
              <ArrowLeft className="h-4 w-4" />
              Back to Claim
            </Button>
            <Button onClick={handleComposeSIU} className="gap-2 bg-blue-600 hover:bg-blue-700">
              <FileText className="h-4 w-4" />
              Compose SIU Packet
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
