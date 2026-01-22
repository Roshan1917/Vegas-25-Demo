"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Clock, ChevronRight } from "lucide-react"

interface Alarm {
  id: string
  asset: string
  code: string
  description: string
  severity: "Critical" | "Warning"
  age: string
  status: "New" | "Ack" | "Working" | "Resolved"
}

const mockAlarms: Alarm[] = [
  {
    id: "CNC-001-204",
    asset: "CNC-001",
    code: "Alarm 204",
    description: "Spindle Overload",
    severity: "Critical",
    age: "00:32 ago",
    status: "New",
  },
  {
    id: "PKG-3-E32",
    asset: "PKG-3",
    code: "Jam E32",
    description: "Cartoner Infeed Blocked",
    severity: "Critical",
    age: "01:11 ago",
    status: "New",
  },
  {
    id: "IM-2-SS3",
    asset: "IM-2",
    code: "Short Shot",
    description: "Cavity 3",
    severity: "Warning",
    age: "04:05 ago",
    status: "Ack",
  },
  {
    id: "COMP-1-HT",
    asset: "COMP-1",
    code: "High Temperature",
    description: "Compressor Overheating",
    severity: "Warning",
    age: "06:48 ago",
    status: "Working",
  },
]

interface AlarmInboxProps {
  onAlarmSelect: (alarm: Alarm) => void
}

export function AlarmInbox({ onAlarmSelect }: AlarmInboxProps) {
  const [alarms, setAlarms] = useState<Alarm[]>(mockAlarms)
  const [severityFilter, setSeverityFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedAlarms, setSelectedAlarms] = useState<string[]>([])
  const [selectedForAnalysis, setSelectedForAnalysis] = useState<Alarm | null>(null)

  // Simulate new alarms arriving
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new alarms (demo pace)
      if (Math.random() < 0.3) {
        const newAlarm: Alarm = {
          id: `NEW-${Date.now()}`,
          asset: `ASSET-${Math.floor(Math.random() * 10)}`,
          code: `Code ${Math.floor(Math.random() * 999)}`,
          description: "New Alarm Description",
          severity: Math.random() > 0.5 ? "Critical" : "Warning",
          age: "00:01 ago",
          status: "New",
        }
        setAlarms((prev) => [newAlarm, ...prev])
      }
    }, 30000) // Every 30 seconds for demo

    return () => clearInterval(interval)
  }, [])

  const filteredAlarms = alarms.filter((alarm) => {
    const severityMatch = severityFilter === "all" || alarm.severity === severityFilter
    const statusMatch = statusFilter === "all" || alarm.status === statusFilter
    return severityMatch && statusMatch
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "Warning":
        return "bg-amber-100 text-amber-800 border-amber-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Ack":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Working":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const handleAlarmClick = (alarm: Alarm) => {
    setSelectedForAnalysis(alarm)
  }

  const handleAnalyzeAlarm = (alarm: Alarm, e: React.MouseEvent) => {
    e.stopPropagation()
    onAlarmSelect(alarm)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Alarm Inbox</h2>
        <div className="flex items-center gap-4">
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
              <SelectItem value="Warning">Warning</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="New">New</SelectItem>
              <SelectItem value="Ack">Acknowledged</SelectItem>
              <SelectItem value="Working">Working</SelectItem>
              <SelectItem value="Resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedAlarms.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{selectedAlarms.length} alarm(s) selected</span>
              <Button variant="outline" size="sm">
                Acknowledge
              </Button>
              <Button variant="outline" size="sm">
                Assign to Me
              </Button>
              <Button variant="outline" size="sm">
                Mute 10 min
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alarm List */}
      <div className="space-y-3">
        {filteredAlarms.map((alarm) => (
          <Card
            key={alarm.id}
            className={`cursor-pointer hover:shadow-md transition-all duration-200 animate-in slide-in-from-top-2 ${
              selectedForAnalysis?.id === alarm.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => handleAlarmClick(alarm)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="rounded"
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedAlarms((prev) => [...prev, alarm.id])
                      } else {
                        setSelectedAlarms((prev) => prev.filter((id) => id !== alarm.id))
                      }
                    }}
                  />

                  <div className="flex items-center gap-2">
                    <AlertTriangle
                      className={`w-5 h-5 ${alarm.severity === "Critical" ? "text-red-600" : "text-amber-600"}`}
                    />
                    <span className="font-medium text-gray-900">{alarm.asset}</span>
                  </div>

                  <div className="text-gray-600">
                    {alarm.code} — {alarm.description}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={getSeverityColor(alarm.severity)}>{alarm.severity}</Badge>

                  <Badge className={getStatusColor(alarm.status)}>{alarm.status}</Badge>

                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    {alarm.age}
                  </div>

                  {selectedForAnalysis?.id === alarm.id && (
                    <Button
                      onClick={(e) => handleAnalyzeAlarm(alarm, e)}
                      className="bg-blue-600 hover:bg-blue-700 ml-2"
                      size="sm"
                    >
                      <ChevronRight className="w-4 h-4 mr-1" />
                      Analyze
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAlarms.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No alarms match the current filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
