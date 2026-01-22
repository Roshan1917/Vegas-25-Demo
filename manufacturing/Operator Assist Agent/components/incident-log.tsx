"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Save, AlertTriangle, Camera, Download, Tag, CheckCircle, Clock } from "lucide-react"

interface IncidentLogEntry {
  id: string
  timestamp: string
  asset: string
  alarmCode: string
  description: string
  cause: string
  resolution: string
  duration: string
  operator: string
  tags: string[]
}

const mockIncidentLog: IncidentLogEntry[] = [
  {
    id: "INC-2024-0847",
    timestamp: "2024-01-15 14:22",
    asset: "CNC-001",
    alarmCode: "Alarm 204",
    description: "Spindle Overload",
    cause: "Tool wear",
    resolution: "Tool replacement and feed rate adjustment",
    duration: "00:07",
    operator: "J. Smith",
    tags: ["CNC", "Spindle", "Tool Wear", "Critical"],
  },
  {
    id: "INC-2024-0846",
    timestamp: "2024-01-15 11:45",
    asset: "PKG-3",
    alarmCode: "Jam E32",
    description: "Cartoner Infeed Blocked",
    cause: "Guide rail misalignment",
    resolution: "Guide rail adjustment and sensor calibration",
    duration: "00:12",
    operator: "M. Johnson",
    tags: ["Packaging", "Jam", "Alignment", "Critical"],
  },
  {
    id: "INC-2024-0845",
    timestamp: "2024-01-15 09:30",
    asset: "IM-2",
    alarmCode: "Short Shot",
    description: "Cavity 3 incomplete fill",
    cause: "Injection pressure low",
    resolution: "Pressure adjustment and nozzle cleaning",
    duration: "00:05",
    operator: "R. Davis",
    tags: ["Injection Molding", "Pressure", "Warning"],
  },
]

export function IncidentLog() {
  const [currentIncident, setCurrentIncident] = useState({
    summary:
      "Alarm 204 on CNC-001 at 14:22. Likely cause: Tool wear. Actions: coolant check ✓, feed −10% ✓, trial cut ✓. Resolved at 14:29.",
    whatFixed: "",
    partsUsed: "",
    additionalNotes: "",
    tags: ["Alarm 204", "CNC-001", "Tool Wear"],
  })

  const [showNewIncident, setShowNewIncident] = useState(true)

  const handleSaveLog = () => {
    // Simulate saving the incident log
    console.log("Incident log saved:", currentIncident)
    setShowNewIncident(false)
    // Show success message
  }

  const handleExportPDF = () => {
    // Simulate PDF export
    console.log("Exporting incident log to PDF...")
  }

  const getTagColor = (tag: string) => {
    if (tag.includes("Critical") || tag.includes("Alarm")) return "bg-red-100 text-red-800 border-red-200"
    if (tag.includes("Warning")) return "bg-amber-100 text-amber-800 border-amber-200"
    if (tag.includes("CNC") || tag.includes("Asset")) return "bg-blue-100 text-blue-800 border-blue-200"
    return "bg-gray-100 text-gray-800 border-gray-200"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Incident Log</h2>
          <p className="text-gray-600">Capture fix notes and grow the knowledge base</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button onClick={() => setShowNewIncident(true)}>
            <AlertTriangle className="w-4 h-4 mr-2" />
            Open Next Alarm
          </Button>
        </div>
      </div>

      {/* Current Incident Entry */}
      {showNewIncident && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              New Incident Entry
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Auto-generated Summary */}
            <div>
              <Label htmlFor="summary">Auto-Generated Summary</Label>
              <Textarea
                id="summary"
                value={currentIncident.summary}
                onChange={(e) => setCurrentIncident((prev) => ({ ...prev, summary: e.target.value }))}
                className="mt-1 bg-white"
                rows={3}
              />
            </div>

            {/* What Fixed It */}
            <div>
              <Label htmlFor="whatFixed">What fixed it? *</Label>
              <Textarea
                id="whatFixed"
                placeholder="Describe the root cause and solution that resolved the issue..."
                value={currentIncident.whatFixed}
                onChange={(e) => setCurrentIncident((prev) => ({ ...prev, whatFixed: e.target.value }))}
                className="mt-1 bg-white"
                rows={3}
              />
            </div>

            {/* Parts Used */}
            <div>
              <Label htmlFor="partsUsed">Parts Used</Label>
              <Input
                id="partsUsed"
                placeholder="List any parts or consumables used (e.g., Tool T-204, Coolant 5L)"
                value={currentIncident.partsUsed}
                onChange={(e) => setCurrentIncident((prev) => ({ ...prev, partsUsed: e.target.value }))}
                className="mt-1 bg-white"
              />
            </div>

            {/* Photo Attachments */}
            <div className="flex items-center gap-4 p-3 bg-white rounded border">
              <Camera className="w-5 h-5 text-gray-600" />
              <div className="flex-1">
                <span className="text-sm font-medium">Photo Attachments</span>
                <p className="text-xs text-gray-600">2 photos attached from runbook steps</p>
              </div>
              <Button size="sm" variant="outline">
                Add More
              </Button>
            </div>

            {/* Additional Notes */}
            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                placeholder="Any additional observations or recommendations..."
                value={currentIncident.additionalNotes}
                onChange={(e) => setCurrentIncident((prev) => ({ ...prev, additionalNotes: e.target.value }))}
                className="mt-1 bg-white"
                rows={2}
              />
            </div>

            {/* Auto-Generated Tags */}
            <div>
              <Label>Auto-Generated Tags</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {currentIncident.tags.map((tag, index) => (
                  <Badge key={index} className={getTagColor(tag)}>
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Auto-tagged by Alarm Code, Asset, and identified cause. Linked to runbook RB-CNC-204 and citations.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button onClick={handleSaveLog} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Save Log
              </Button>
              <Button variant="outline" onClick={() => setShowNewIncident(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Success Message */}
      {!showNewIncident && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <h4 className="font-medium text-green-900">Fix note captured. Thanks for teaching the system.</h4>
                <p className="text-sm text-green-800">
                  Your incident log has been saved and will help improve AI recommendations for similar issues.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Incident History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Incident History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockIncidentLog.map((incident) => (
              <div key={incident.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-xs">
                      {incident.id}
                    </Badge>
                    <span className="font-medium">
                      {incident.asset} · {incident.alarmCode}
                    </span>
                    <span className="text-gray-600">— {incident.description}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    {incident.duration}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Cause:</span> {incident.cause}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Resolution:</span> {incident.resolution}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Operator:</span> {incident.operator}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {incident.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="text-xs text-gray-500 mt-2">{incident.timestamp}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
