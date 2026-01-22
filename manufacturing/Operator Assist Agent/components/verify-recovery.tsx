"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import {
  CheckCircle,
  Clock,
  TrendingUp,
  Shield,
  AlertTriangle,
  Eye,
  Activity,
  Thermometer,
  Droplets,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from "recharts"

interface VerifyRecoveryProps {
  alarm: any
  onResolved: () => void
  onEscalate: () => void
}

interface StabilityMetric {
  id: string
  name: string
  unit: string
  icon: React.ComponentType<any>
  currentValue: number
  targetRange: [number, number]
  trend: number[]
  isStable: boolean
}

const generateStabilityData = () => {
  const data = []
  const now = Date.now()
  for (let i = 90; i >= 0; i--) {
    const time = now - i * 1000 // 90 seconds ago to now
    data.push({
      time: new Date(time).toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }),
      spindlePower: 65 + Math.sin(i / 10) * 5 + Math.random() * 3, // Stabilizing around 65%
      vibration: 2.1 + Math.sin(i / 8) * 0.3 + Math.random() * 0.2, // Stabilizing around 2.1
      temperature: 45 + Math.sin(i / 12) * 2 + Math.random() * 1, // Stabilizing around 45°C
      coolantFlow: 1.8 + Math.sin(i / 15) * 0.1 + Math.random() * 0.05, // Stable around 1.8 L/min
    })
  }
  return data
}

export function VerifyRecovery({ alarm, onResolved, onEscalate }: VerifyRecoveryProps) {
  const [monitoringTime, setMonitoringTime] = useState(90) // 90 seconds countdown
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [stabilityData, setStabilityData] = useState(generateStabilityData())
  const [resumeChecks, setResumeChecks] = useState({
    guards: false,
    interlocks: false,
    alarms: false,
  })
  const [overallStatus, setOverallStatus] = useState<"watching" | "ok" | "failed">("watching")

  const stabilityMetrics: StabilityMetric[] = [
    {
      id: "power",
      name: "Spindle Power",
      unit: "%",
      icon: Activity,
      currentValue: stabilityData[stabilityData.length - 1]?.spindlePower || 0,
      targetRange: [50, 80],
      trend: stabilityData.slice(-30).map((d) => d.spindlePower),
      isStable: true,
    },
    {
      id: "vibration",
      name: "Vibration RMS",
      unit: "mm/s",
      icon: TrendingUp,
      currentValue: stabilityData[stabilityData.length - 1]?.vibration || 0,
      targetRange: [1.5, 3.0],
      trend: stabilityData.slice(-30).map((d) => d.vibration),
      isStable: true,
    },
    {
      id: "temperature",
      name: "Temperature",
      unit: "°C",
      icon: Thermometer,
      currentValue: stabilityData[stabilityData.length - 1]?.temperature || 0,
      targetRange: [35, 55],
      trend: stabilityData.slice(-30).map((d) => d.temperature),
      isStable: true,
    },
    {
      id: "coolant",
      name: "Coolant Flow",
      unit: "L/min",
      icon: Droplets,
      currentValue: stabilityData[stabilityData.length - 1]?.coolantFlow || 0,
      targetRange: [1.5, 2.5],
      trend: stabilityData.slice(-30).map((d) => d.coolantFlow),
      isStable: true,
    },
  ]

  // Monitoring countdown timer
  useEffect(() => {
    if (isMonitoring && monitoringTime > 0) {
      const timer = setTimeout(() => {
        setMonitoringTime((prev) => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (monitoringTime === 0 && isMonitoring) {
      setIsMonitoring(false)
      setOverallStatus("ok")
    }
  }, [isMonitoring, monitoringTime])

  // Simulate real-time data updates
  useEffect(() => {
    if (isMonitoring) {
      const interval = setInterval(() => {
        setStabilityData((prev) => {
          const newData = [...prev.slice(1)] // Remove first element
          const lastPoint = prev[prev.length - 1]
          const now = Date.now()
          newData.push({
            time: new Date(now).toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }),
            spindlePower: lastPoint.spindlePower + (Math.random() - 0.5) * 2,
            vibration: lastPoint.vibration + (Math.random() - 0.5) * 0.1,
            temperature: lastPoint.temperature + (Math.random() - 0.5) * 0.5,
            coolantFlow: lastPoint.coolantFlow + (Math.random() - 0.5) * 0.02,
          })
          return newData
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isMonitoring])

  const handleResumeCheck = (check: keyof typeof resumeChecks) => {
    setResumeChecks((prev) => ({ ...prev, [check]: !prev[check] }))
  }

  const canMarkResolved = () => {
    return overallStatus === "ok" && Object.values(resumeChecks).every(Boolean)
  }

  const isMetricInRange = (value: number, range: [number, number]) => {
    return value >= range[0] && value <= range[1]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "watching":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "ok":
        return "bg-green-100 text-green-800 border-green-200"
      case "failed":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Verify & Recovery</h2>
          <p className="text-gray-600">Monitoring equipment stability after fix implementation</p>
        </div>
        <Badge className={getStatusColor(overallStatus)}>
          {overallStatus === "watching" && "Watching"}
          {overallStatus === "ok" && (
            <>
              <CheckCircle className="w-4 h-4 mr-1" />
              OK
            </>
          )}
          {overallStatus === "failed" && "Failed"}
        </Badge>
      </div>

      {/* Success Banner */}
      {overallStatus === "ok" && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="font-medium text-green-900">Signals stable. Safe to resume.</h3>
                <p className="text-sm text-green-800">All monitored parameters are within acceptable ranges.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stability Monitor */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              Stability Monitor
            </div>
            {isMonitoring && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                {Math.floor(monitoringTime / 60)}:{(monitoringTime % 60).toString().padStart(2, "0")} remaining
              </div>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Monitoring Progress</span>
              <span>{Math.round(((90 - monitoringTime) / 90) * 100)}%</span>
            </div>
            <Progress
              value={((90 - monitoringTime) / 90) * 100}
              className={`h-3 ${overallStatus === "ok" ? "bg-green-100" : ""}`}
            />
          </div>

          {/* Stability Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stabilityMetrics.map((metric) => {
              const Icon = metric.icon
              const inRange = isMetricInRange(metric.currentValue, metric.targetRange)

              return (
                <div key={metric.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-gray-600" />
                      <span className="font-medium text-gray-900">{metric.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {metric.currentValue.toFixed(1)} {metric.unit}
                      </span>
                      <div
                        className={`w-3 h-3 rounded-full ${inRange ? "bg-green-500" : "bg-red-500"} ${
                          overallStatus === "ok" ? "animate-pulse" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Mini Trend Chart */}
                  <div className="h-16 bg-gray-50 rounded">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={metric.trend.map((value, index) => ({ index, value }))}>
                        <XAxis dataKey="index" hide />
                        <YAxis domain={[metric.targetRange[0] - 5, metric.targetRange[1] + 5]} hide />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={inRange ? "#059669" : "#dc2626"}
                          strokeWidth={2}
                          dot={false}
                        />
                        <ReferenceLine y={metric.targetRange[0]} stroke="#6b7280" strokeDasharray="2 2" />
                        <ReferenceLine y={metric.targetRange[1]} stroke="#6b7280" strokeDasharray="2 2" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="text-xs text-gray-600">
                    Target: {metric.targetRange[0]} - {metric.targetRange[1]} {metric.unit}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Resume Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Resume Checklist
          </CardTitle>
          <p className="text-sm text-gray-600">Verify safety conditions before returning to normal operation</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox id="guards" checked={resumeChecks.guards} onCheckedChange={() => handleResumeCheck("guards")} />
              <label htmlFor="guards" className="text-sm font-medium">
                All guards closed and secured
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="interlocks"
                checked={resumeChecks.interlocks}
                onCheckedChange={() => handleResumeCheck("interlocks")}
              />
              <label htmlFor="interlocks" className="text-sm font-medium">
                Safety interlocks OK and functional
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox id="alarms" checked={resumeChecks.alarms} onCheckedChange={() => handleResumeCheck("alarms")} />
              <label htmlFor="alarms" className="text-sm font-medium">
                No lingering alarms or warnings
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={onResolved} disabled={!canMarkResolved()} className="flex-1 bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          Mark Resolved
        </Button>
        <Button
          onClick={onEscalate}
          variant="outline"
          className="flex-1 border-red-200 text-red-700 hover:bg-red-50 bg-transparent"
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Still Failing
        </Button>
      </div>

      {/* Status Messages */}
      {isMonitoring && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="font-medium text-blue-900">Monitoring in Progress</h4>
                <p className="text-sm text-blue-800">
                  Watching equipment stability. Please wait for monitoring period to complete.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {overallStatus === "failed" && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <div>
                <h4 className="font-medium text-red-900">Stability Issues Detected</h4>
                <p className="text-sm text-red-800">
                  Equipment parameters are not stable. Consider escalation or additional troubleshooting.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
