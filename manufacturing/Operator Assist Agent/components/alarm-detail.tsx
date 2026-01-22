"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Clock, TrendingUp, BookOpen, CheckCircle, Brain } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from "recharts"

interface AlarmDetailProps {
  alarm: any
  onRunbookStart: () => void
  onNavigate: (view: string) => void
}

const generateTrendData = () => {
  const data = []
  const now = Date.now()
  for (let i = 120; i >= 0; i--) {
    const time = now - i * 60000 // 120 minutes ago to now
    data.push({
      time: new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      spindlePower: 65 + Math.sin(i / 10) * 15 + (i < 30 ? (30 - i) * 2 : 0), // Power spike in last 30 min
      vibration: 2.1 + Math.sin(i / 8) * 0.8 + (i < 30 ? (30 - i) * 0.1 : 0), // Vibration increase
      coolantFlow: 1.8 - (i < 40 ? (40 - i) * 0.01 : 0), // Coolant flow decrease
    })
  }
  return data
}

const aiHypotheses = [
  {
    cause: "Tool Wear/Damage",
    confidence: 0.87,
    citations: ["Haas VF-2 Manual p.132", "SOP-CNC-A-17 §3.2"],
    description: "Excessive cutting forces due to worn or damaged cutting tool",
  },
  {
    cause: "Inadequate Coolant Flow",
    confidence: 0.72,
    citations: ["Maintenance Log ML-2024-0847", "SOP-CNC-B-04 §2.1"],
    description: "Reduced coolant flow causing increased friction and heat buildup",
  },
  {
    cause: "Spindle Bearing Wear",
    confidence: 0.61,
    citations: ["Spindle Service Manual p.89", "Vibration Analysis Report VA-2024-Q2"],
    description: "Bearing degradation leading to increased vibration and power draw",
  },
]

const testAlarmPatterns = [
  { id: "tool-break", label: "Tool Break", description: "Sudden catastrophic tool failure" },
  { id: "gradual-wear", label: "Gradual Wear", description: "Progressive tool degradation over time" },
  { id: "bearing-defect", label: "Bearing Defect", description: "Spindle bearing deterioration" },
  { id: "nuisance-chatter", label: "Nuisance/Chatter", description: "Vibration-induced false alarm" },
]

export function AlarmDetail({ alarm, onRunbookStart, onNavigate }: AlarmDetailProps) {
  const [trendData, setTrendData] = useState(generateTrendData())
  const [selectedPattern, setSelectedPattern] = useState<string>("")

  if (!alarm) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Select an alarm to view details</p>
      </div>
    )
  }

  const handleTestPattern = (patternId: string) => {
    setSelectedPattern(patternId)
    // Simulate pattern injection by modifying trend data
    setTrendData(generateTrendData())
  }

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {alarm.asset} · {alarm.code} — {alarm.description}
            </h2>
            <Badge className={getSeverityColor(alarm.severity)}>{alarm.severity}</Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              First exceedance: {alarm.age}
            </div>
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              Status: {alarm.status}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={onRunbookStart} className="bg-blue-600 hover:bg-blue-700">
            <BookOpen className="w-4 h-4 mr-2" />
            Open Runbook
          </Button>
          <Button variant="outline" onClick={() => onNavigate("verify-recovery")}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Jump to Verify
          </Button>
          <Button variant="outline">Acknowledge</Button>
        </div>
      </div>

      {/* AI Hypotheses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            AI Hypotheses
          </CardTitle>
          <p className="text-sm text-gray-600">
            AI ranked these causes by similarity to past incidents and manual procedures.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {aiHypotheses.map((hypothesis, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{hypothesis.cause}</h4>
                <span className="text-sm text-gray-600">{Math.round(hypothesis.confidence * 100)}% confidence</span>
              </div>
              <Progress value={hypothesis.confidence * 100} className="h-2" />
              <p className="text-sm text-gray-600">{hypothesis.description}</p>
              <div className="flex flex-wrap gap-2">
                {hypothesis.citations.map((citation, citIndex) => (
                  <Badge key={citIndex} variant="outline" className="text-xs">
                    {citation}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Trends & Correlation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Trends & Correlation (Last 120 min)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Spindle Power Chart */}
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Spindle Power (%)</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="time" hide />
                    <YAxis domain={[40, 120]} hide />
                    <Line type="monotone" dataKey="spindlePower" stroke="#dc2626" strokeWidth={2} dot={false} />
                    <ReferenceLine y={80} stroke="#ef4444" strokeDasharray="2 2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-gray-600">Threshold: 80% (red line)</p>
            </div>

            {/* Vibration Chart */}
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Vibration RMS (mm/s)</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="time" hide />
                    <YAxis domain={[1, 4]} hide />
                    <Line type="monotone" dataKey="vibration" stroke="#f59e0b" strokeWidth={2} dot={false} />
                    <ReferenceLine y={3.0} stroke="#f59e0b" strokeDasharray="2 2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-gray-600">Threshold: 3.0 mm/s (yellow line)</p>
            </div>

            {/* Coolant Flow Chart */}
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Coolant Flow (L/min)</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="time" hide />
                    <YAxis domain={[1, 2.5]} hide />
                    <Line type="monotone" dataKey="coolantFlow" stroke="#059669" strokeWidth={2} dot={false} />
                    <ReferenceLine y={1.5} stroke="#059669" strokeDasharray="2 2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-gray-600">Minimum: 1.5 L/min (green line)</p>
            </div>
          </div>

          {/* Insight Callout */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-900">Correlation Insight</h4>
                <p className="text-sm text-amber-800">
                  Power ↑ with Vibration ↑ since 10:14 — tool wear likely. Coolant flow declining may be contributing
                  factor.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Alarm Patterns (Demo) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-gray-700">Test Alarm Patterns (Demo)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {testAlarmPatterns.map((pattern) => (
              <Button
                key={pattern.id}
                variant={selectedPattern === pattern.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleTestPattern(pattern.id)}
                className="text-xs"
              >
                {pattern.label}
              </Button>
            ))}
          </div>
          {selectedPattern && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">
                Injected pattern: {testAlarmPatterns.find((p) => p.id === selectedPattern)?.description}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
