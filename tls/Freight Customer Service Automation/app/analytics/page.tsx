"use client"

import { useState } from "react"
import Link from "next/link"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp, TrendingDown, Clock, Target, Star, BarChart3, MessageCircle, Mail, Phone } from "lucide-react"

const analyticsTips = [
  "Staff peak hours using Volume by Intent.",
  "Target <5 min first response.",
  "Track Agent Assist adoption to tune templates.",
]

const kpiData = [
  {
    title: "Avg First Response",
    value: "3m 40s",
    change: "-12%",
    trend: "down",
    icon: Clock,
    description: "Average time to first customer response",
  },
  {
    title: "Avg Resolution Time",
    value: "12m 05s",
    change: "-8%",
    trend: "down",
    icon: Target,
    description: "Average time to resolve tickets",
  },
  {
    title: "Deflection Rate",
    value: "37%",
    change: "+5%",
    trend: "up",
    icon: BarChart3,
    description: "Tickets resolved without human intervention",
  },
  {
    title: "CSAT Score",
    value: "4.7 / 5",
    change: "+0.2",
    trend: "up",
    icon: Star,
    description: "Customer satisfaction rating",
  },
]

const volumeByIntentData = [
  { hour: "6AM", Tracking: 12, Quote: 8, Billing: 4, Claims: 2, Documents: 6, Appointments: 3 },
  { hour: "8AM", Tracking: 28, Quote: 15, Billing: 8, Claims: 5, Documents: 12, Appointments: 7 },
  { hour: "10AM", Tracking: 45, Quote: 22, Billing: 12, Claims: 8, Documents: 18, Appointments: 11 },
  { hour: "12PM", Tracking: 52, Quote: 28, Billing: 15, Claims: 10, Documents: 22, Appointments: 14 },
  { hour: "2PM", Tracking: 48, Quote: 25, Billing: 18, Claims: 12, Documents: 20, Appointments: 13 },
  { hour: "4PM", Tracking: 35, Quote: 18, Billing: 14, Claims: 9, Documents: 15, Appointments: 10 },
  { hour: "6PM", Tracking: 18, Quote: 10, Billing: 6, Claims: 4, Documents: 8, Appointments: 5 },
]

const slaBreachesData = [
  { channel: "Email", breaches: 15, total: 120 },
  { channel: "Chat", breaches: 8, total: 85 },
  { channel: "Voice", breaches: 12, total: 65 },
]

const agentAssistUsageData = [
  { week: "Week 1", sentAsIs: 65, edited: 35 },
  { week: "Week 2", sentAsIs: 68, edited: 32 },
  { week: "Week 3", sentAsIs: 72, edited: 28 },
  { week: "Week 4", sentAsIs: 75, edited: 25 },
  { week: "Week 5", sentAsIs: 78, edited: 22 },
  { week: "Week 6", sentAsIs: 82, edited: 18 },
]

const chartConfig = {
  Tracking: { label: "Tracking", color: "#3b82f6" },
  Quote: { label: "Quote", color: "#10b981" },
  Billing: { label: "Billing", color: "#f59e0b" },
  Claims: { label: "Claims", color: "#ef4444" },
  Documents: { label: "Documents", color: "#8b5cf6" },
  Appointments: { label: "Appointments", color: "#06b6d4" },
  sentAsIs: { label: "Sent As-Is", color: "#10b981" },
  edited: { label: "Edited", color: "#f59e0b" },
}

const getChannelIcon = (channel: string) => {
  switch (channel) {
    case "Email":
      return <Mail className="h-4 w-4" />
    case "Chat":
      return <MessageCircle className="h-4 w-4" />
    case "Voice":
      return <Phone className="h-4 w-4" />
    default:
      return <Mail className="h-4 w-4" />
  }
}

export default function AnalyticsPage() {
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null)

  const handleBarClick = (data: any) => {
    // In a real app, this would filter the Inbox & Triage
    setSelectedIntent(data.activeLabel)
  }

  return (
    <AppLayout tips={analyticsTips}>
      <div className="p-6 space-y-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Monitor performance metrics and identify optimization opportunities.</p>
          {selectedIntent && (
            <div className="mt-2">
              <span className="text-sm text-muted-foreground">
                Selected filter: <strong>{selectedIntent}</strong> -
                <Link href="/inbox" className="text-primary hover:underline ml-1">
                  Apply to Inbox & Triage
                </Link>
              </span>
            </div>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={kpi.trend === "up" ? "text-green-500" : "text-red-500"}>{kpi.change}</span>
                  <span>from last month</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{kpi.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Volume by Intent */}
          <Card>
            <CardHeader>
              <CardTitle>Volume by Intent</CardTitle>
              <p className="text-sm text-muted-foreground">Ticket volume throughout the day by intent type</p>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeByIntentData} onClick={handleBarClick}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="Tracking" stackId="a" fill={chartConfig.Tracking.color} />
                    <Bar dataKey="Quote" stackId="a" fill={chartConfig.Quote.color} />
                    <Bar dataKey="Billing" stackId="a" fill={chartConfig.Billing.color} />
                    <Bar dataKey="Claims" stackId="a" fill={chartConfig.Claims.color} />
                    <Bar dataKey="Documents" stackId="a" fill={chartConfig.Documents.color} />
                    <Bar dataKey="Appointments" stackId="a" fill={chartConfig.Appointments.color} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* SLA Breaches by Channel */}
          <Card>
            <CardHeader>
              <CardTitle>SLA Breaches by Channel</CardTitle>
              <p className="text-sm text-muted-foreground">Percentage of tickets that exceeded SLA by channel</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {slaBreachesData.map((item) => {
                  const breachRate = Math.round((item.breaches / item.total) * 100)
                  return (
                    <div key={item.channel} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getChannelIcon(item.channel)}
                          <span className="font-medium">{item.channel}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {item.breaches}/{item.total} ({breachRate}%)
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: `${breachRate}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Agent Assist Usage */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Agent Assist Usage</CardTitle>
              <p className="text-sm text-muted-foreground">
                Percentage of AI-generated drafts sent as-is vs edited by agents
              </p>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={agentAssistUsageData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="sentAsIs"
                      stroke={chartConfig.sentAsIs.color}
                      strokeWidth={2}
                      dot={{ fill: chartConfig.sentAsIs.color }}
                    />
                    <Line
                      type="monotone"
                      dataKey="edited"
                      stroke={chartConfig.edited.color}
                      strokeWidth={2}
                      dot={{ fill: chartConfig.edited.color }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
