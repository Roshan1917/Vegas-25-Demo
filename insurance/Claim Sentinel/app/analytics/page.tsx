"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { TrendingDown, TrendingUp, DollarSign, Clock, AlertTriangle, Users, FileText, Car } from "lucide-react"

const kpiData = [
  {
    title: "Suspect rate (7d)",
    value: "18%",
    change: "+2.3%",
    trend: "up",
    icon: AlertTriangle,
    color: "text-red-600 bg-red-50",
  },
  {
    title: "SIU hit rate (month-to-date)",
    value: "41%",
    change: "+5.1%",
    trend: "up",
    icon: Users,
    color: "text-green-600 bg-green-50",
  },
  {
    title: "Avoided payout (YTD)",
    value: "$1.26M",
    change: "+12.4%",
    trend: "up",
    icon: DollarSign,
    color: "text-green-600 bg-green-50",
  },
  {
    title: "Avg time to flag (FNOL→flag)",
    value: "7m 30s",
    change: "-45s",
    trend: "down",
    icon: Clock,
    color: "text-green-600 bg-green-50",
  },
]

const topRedFlagsData = [
  { name: "EXIF mismatch", count: 45, percentage: 32 },
  { name: "Policy velocity", count: 38, percentage: 27 },
  { name: "Outlier estimate", count: 28, percentage: 20 },
  { name: "Shared PII", count: 18, percentage: 13 },
  { name: "Attorney pre-FNOL", count: 11, percentage: 8 },
]

const suspectRateTrendData = [
  { date: "Jan 1", rate: 15 },
  { date: "Jan 3", rate: 16 },
  { date: "Jan 5", rate: 14 },
  { date: "Jan 7", rate: 18 },
  { date: "Jan 9", rate: 19 },
  { date: "Jan 11", rate: 17 },
  { date: "Jan 13", rate: 20 },
  { date: "Jan 15", rate: 18 },
  { date: "Jan 17", rate: 16 },
  { date: "Jan 19", rate: 19 },
  { date: "Jan 21", rate: 21 },
  { date: "Jan 23", rate: 18 },
  { date: "Jan 25", rate: 17 },
  { date: "Jan 27", rate: 19 },
  { date: "Jan 29", rate: 18 },
]

const chartConfig = {
  count: {
    label: "Count",
    color: "hsl(220, 70%, 50%)", // Changed to blue color for Pareto chart
  },
  rate: {
    label: "Suspect Rate %",
    color: "hsl(0, 70%, 50%)", // Changed to red color for line chart
  },
}

export default function AnalyticsPage() {
  const router = useRouter()
  const [selectedFlag, setSelectedFlag] = useState<string | null>(null)

  const handleFlagClick = (flagName: string) => {
    setSelectedFlag(flagName)
    // Navigate to filtered claims queue
    router.push(`/claims?filter=${encodeURIComponent(flagName)}`)
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Analytics Dashboard</h2>
          <Badge variant="outline" className="text-sm">
            Last updated: {new Date().toLocaleString()}
          </Badge>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon
            const TrendIcon = kpi.trend === "up" ? TrendingUp : TrendingDown
            return (
              <Card key={index} className="p-4 text-black">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-full ${kpi.color}`}>
                    <Icon className="h-4 font-normal w-9" />
                  </div>
                  <div
                    className={`flex items-center gap-1 leading-3 text-2xl ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}
                  >
                    <TrendIcon className="h-3 w-3" />
                    {kpi.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground leading-none">{kpi.value}</p>
                  <p className="text-xs leading-tight text-black">{kpi.title}</p>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Red Flags Chart */}
          <Card className="p-6 text-black">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Top Red Flags (Pareto)</h3>
                <Badge variant="outline" className="text-xs">
                  Last 30 days
                </Badge>
              </div>

              <div className="w-full h-[250px] flex items-center justify-center">
                <div className="w-[90%] h-full">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topRedFlagsData} margin={{ top: 10, right: 10, left: 10, bottom: 60 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 10 }}
                          angle={-45}
                          textAnchor="end"
                          height={60}
                          interval={0}
                          label={{
                            value: "Fraud Indicators",
                            position: "insideBottom",
                            offset: -5,
                            style: { textAnchor: "middle", fontSize: "12px" },
                          }}
                        />
                        <YAxis
                          tick={{ fontSize: 10 }}
                          label={{
                            value: "Occurrences",
                            angle: -90,
                            position: "insideLeft",
                            style: { textAnchor: "middle", fontSize: "12px" },
                          }}
                        />
                        <ChartTooltip
                          content={
                            <ChartTooltipContent formatter={(value, name) => [`${value} occurrences`, "Count"]} />
                          }
                        />
                        <Bar
                          dataKey="count"
                          fill="var(--color-count)"
                          radius={[4, 4, 0, 0]}
                          cursor="pointer"
                          onClick={(data) => handleFlagClick(data.name)}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </div>

              <div className="text-xs text-black">Click on a bar to view filtered claims in the Claims Queue</div>
            </div>
          </Card>

          {/* Suspect Rate Trend */}
          <Card className="p-6 text-black">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Suspect Rate Trend (30d)</h3>
                <Badge variant="outline" className="text-xs">
                  Daily average
                </Badge>
              </div>

              <div className="w-full h-[250px] flex items-center justify-center text-black">
                <div className="w-[90%] h-full">
                  <ChartContainer config={chartConfig} className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={suspectRateTrendData} margin={{ top: 10, right: 10, left: 10, bottom: 50 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="date"
                          tick={{ fontSize: 10 }}
                          angle={-45}
                          textAnchor="end"
                          height={50}
                          label={{
                            value: "Date",
                            position: "insideBottom",
                            offset: -5,
                            style: { textAnchor: "middle", fontSize: "12px" },
                          }}
                        />
                        <YAxis
                          tick={{ fontSize: 10 }}
                          label={{
                            value: "Suspect Rate (%)",
                            angle: -90,
                            position: "insideLeft",
                            style: { textAnchor: "middle", fontSize: "12px" },
                          }}
                        />
                        <ChartTooltip
                          content={<ChartTooltipContent formatter={(value, name) => [`${value}%`, "Suspect Rate"]} />}
                        />
                        <Line
                          type="monotone"
                          dataKey="rate"
                          stroke="var(--color-rate)"
                          strokeWidth={3}
                          dot={{ fill: "var(--color-rate)", strokeWidth: 2, r: 4 }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Additional Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 rounded-full">
                <FileText className="h-4 w-4 text-blue-600" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Case Processing</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Cases reviewed today</span>
                <span className="text-lg font-bold text-foreground">47</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Avg review time</span>
                <span className="text-lg font-bold text-foreground">12m 45s</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">SIU referrals</span>
                <span className="text-lg font-bold text-foreground">8</span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-50 rounded-full">
                <Car className="h-4 w-4 text-green-600" />
              </div>
              <h3 className="text-base font-semibold text-foreground">LOB Performance</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Auto claims</span>
                <span className="text-lg font-bold text-foreground">68% clean</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Property claims</span>
                <span className="text-lg font-bold text-foreground">74% clean</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Highest risk LOB</span>
                <span className="text-lg font-bold text-foreground">Auto</span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-50 rounded-full">
                <Users className="h-4 w-4 text-purple-600" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Team Metrics</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Active adjusters</span>
                <span className="text-lg font-bold text-foreground">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Top performer</span>
                <span className="text-lg font-bold text-foreground">J. Smith</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-black">Accuracy rate</span>
                <span className="text-lg font-bold text-foreground">94.2%</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
              <p className="text-black">Navigate to key areas of the application</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => router.push("/claims")} className="bg-transparent">
                View All Claims
              </Button>
              <Button onClick={() => router.push("/claims?status=SIU")}>SIU Cases</Button>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  )
}
