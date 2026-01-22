"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown, Clock, CheckCircle, AlertTriangle, Users, Target } from "lucide-react"

const kpiData = {
  mttr: { current: 8.2, previous: 12.4, unit: "min", trend: "down" },
  firstTimeResolution: { current: 78, previous: 65, unit: "%", trend: "up" },
  supervisorAssists: { current: 23, previous: 41, unit: "%", trend: "down" },
  totalIncidents: { current: 47, previous: 52, unit: "", trend: "down" },
}

const mttrTrendData = [
  { date: "Jan 8", mttr: 14.2 },
  { date: "Jan 9", mttr: 13.1 },
  { date: "Jan 10", mttr: 11.8 },
  { date: "Jan 11", mttr: 10.5 },
  { date: "Jan 12", mttr: 9.7 },
  { date: "Jan 13", mttr: 8.9 },
  { date: "Jan 14", mttr: 8.2 },
]

const paretoData = [
  { alarm: "Spindle Overload", count: 12, percentage: 25.5 },
  { alarm: "Cartoner Jam", count: 9, percentage: 19.1 },
  { alarm: "Short Shot", count: 7, percentage: 14.9 },
  { alarm: "High Temperature", count: 6, percentage: 12.8 },
  { alarm: "Tool Break", count: 5, percentage: 10.6 },
  { alarm: "Others", count: 8, percentage: 17.1 },
]

const nuisanceAlarms = [
  { alarm: "Vibration Alert IM-2", occurrences: 15, falsePositive: 87, recommendation: "Adjust sensitivity threshold" },
  { alarm: "Temperature Warning COMP-1", occurrences: 8, falsePositive: 75, recommendation: "Recalibrate sensor" },
  { alarm: "Flow Rate PKG-3", occurrences: 6, falsePositive: 67, recommendation: "Clean flow sensor" },
]

const COLORS = ["#dc2626", "#f59e0b", "#059669", "#3b82f6", "#8b5cf6", "#6b7280"]

export function Analytics() {
  const [timeRange, setTimeRange] = useState("7d")
  const [selectedAlarm, setSelectedAlarm] = useState<string>("")
  const [animatedBars, setAnimatedBars] = useState(false)
  const [animatedLine, setAnimatedLine] = useState(false)

  // Trigger animations on component mount
  useEffect(() => {
    const timer1 = setTimeout(() => setAnimatedBars(true), 500)
    const timer2 = setTimeout(() => setAnimatedLine(true), 1000)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const handleAlarmClick = (alarm: string) => {
    setSelectedAlarm(alarm)
    // In a real app, this would drill down to show recent incidents for this alarm
  }

  const getKpiIcon = (metric: string) => {
    switch (metric) {
      case "mttr":
        return Clock
      case "firstTimeResolution":
        return CheckCircle
      case "supervisorAssists":
        return Users
      case "totalIncidents":
        return AlertTriangle
      default:
        return Target
    }
  }

  const getKpiColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-600"
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? TrendingUp : TrendingDown
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          <p className="text-gray-600">Performance insights and improvement opportunities</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(kpiData).map(([key, data]) => {
          const Icon = getKpiIcon(key)
          const TrendIcon = getTrendIcon(data.trend)
          const isPositiveTrend =
            (key === "mttr" && data.trend === "down") ||
            (key === "firstTimeResolution" && data.trend === "up") ||
            (key === "supervisorAssists" && data.trend === "down") ||
            (key === "totalIncidents" && data.trend === "down")

          return (
            <Card key={key}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-gray-600" />
                  <TrendIcon className={`w-4 h-4 ${isPositiveTrend ? "text-green-600" : "text-red-600"}`} />
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold">
                    {data.current}
                    {data.unit}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, " $1").toLowerCase()}</p>
                  <p className={`text-xs ${isPositiveTrend ? "text-green-600" : "text-red-600"}`}>
                    {data.trend === "up" ? "+" : ""}
                    {(((data.current - data.previous) / data.previous) * 100).toFixed(1)}% vs last period
                  </p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* MTTR Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Mean Time to Resolution (MTTR) Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mttrTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} min`, "MTTR"]} />
                <Line
                  type="monotone"
                  dataKey="mttr"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                  animationDuration={animatedLine ? 2000 : 0}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pareto Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Alarms (Pareto Analysis)</CardTitle>
            <p className="text-sm text-gray-600">Click bars to drill down to recent incidents</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paretoData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="alarm" angle={-45} textAnchor="end" height={80} fontSize={12} />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}`, "Occurrences"]} />
                  <Bar
                    dataKey="count"
                    fill="#dc2626"
                    animationDuration={animatedBars ? 1500 : 0}
                    onClick={(data) => handleAlarmClick(data.alarm)}
                    style={{ cursor: "pointer" }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {selectedAlarm && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  Showing drill-down for: <strong>{selectedAlarm}</strong>
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2 bg-transparent"
                  onClick={() => setSelectedAlarm("")}
                >
                  Clear Selection
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Nuisance Alarms */}
        <Card>
          <CardHeader>
            <CardTitle>Nuisance Alarm Candidates</CardTitle>
            <p className="text-sm text-gray-600">High false-positive rate alarms requiring attention</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nuisanceAlarms.map((alarm, index) => (
                <div key={index} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{alarm.alarm}</h4>
                    <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                      {alarm.falsePositive}% false positive
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{alarm.occurrences} occurrences in last 7 days</div>
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Recommendation:</span> {alarm.recommendation}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Impact Summary */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-900">Impact Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">34%</div>
              <div className="text-sm text-green-800">Reduction in MTTR</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">20%</div>
              <div className="text-sm text-green-800">Improvement in First-Time Resolution</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">44%</div>
              <div className="text-sm text-green-800">Reduction in Supervisor Dependency</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
