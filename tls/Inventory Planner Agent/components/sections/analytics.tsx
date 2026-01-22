"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, Activity, Target, Clock, AlertCircle } from "lucide-react"

interface AnalyticsProps {
  onDrillToForecast: (category?: string) => void
}

// KPI data as specified in requirements
const kpiData = [
  {
    title: "Fill Rate",
    value: "96.2%",
    icon: Target,
    trend: "up",
    description: "Service level performance",
  },
  {
    title: "Turns",
    value: "8.3",
    icon: Activity,
    trend: "up",
    description: "Inventory turnover rate",
  },
  {
    title: "Days of Inventory",
    value: "44",
    icon: Clock,
    trend: "down",
    description: "Average inventory days",
  },
  {
    title: "Forecast Bias (MAD%)",
    value: "+1.8%",
    icon: TrendingUp,
    trend: "neutral",
    description: "Mean absolute deviation",
  },
  {
    title: "Forecast Accuracy (MAPE)",
    value: "87%",
    icon: Target,
    trend: "up",
    description: "Last 12 weeks performance",
  },
]

// Chart data
const forecastAccuracyData = [
  { category: "Beverages", accuracy: 89, color: "#3b82f6" },
  { category: "Snacks", accuracy: 82, color: "#8b5cf6" },
  { category: "Energy Drinks", accuracy: 91, color: "#10b981" },
]

const serviceLevelData = [
  { serviceLevel: 92, inventoryValue: 45000, category: "Beverages" },
  { serviceLevel: 94, inventoryValue: 52000, category: "Beverages" },
  { serviceLevel: 96, inventoryValue: 58000, category: "Beverages" },
  { serviceLevel: 88, inventoryValue: 38000, category: "Snacks" },
  { serviceLevel: 90, inventoryValue: 42000, category: "Snacks" },
  { serviceLevel: 93, inventoryValue: 48000, category: "Snacks" },
  { serviceLevel: 95, inventoryValue: 35000, category: "Energy Drinks" },
  { serviceLevel: 97, inventoryValue: 41000, category: "Energy Drinks" },
  { serviceLevel: 98, inventoryValue: 46000, category: "Energy Drinks" },
]

const leadTimeVariabilityData = [
  { supplier: "S-HydraBeverages", sigma: 0.8, color: "#ef4444" },
  { supplier: "S-FizzCo", sigma: 0.5, color: "#3b82f6" },
  { supplier: "S-MacroFoods", sigma: 0.3, color: "#10b981" },
  { supplier: "S-HealthySnacks", sigma: 0.6, color: "#8b5cf6" },
]

export function Analytics({ onDrillToForecast }: AnalyticsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category)
    onDrillToForecast(category)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Analytics</h2>
        <p className="text-lg text-black">
          Monitor key performance indicators and analyze inventory optimization opportunities.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-black">{kpi.title}</p>
                    <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                    <p className="text-xs text-black">{kpi.description}</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Icon className="h-5 w-5 text-accent" />
                    {kpi.trend === "up" && <TrendingUp className="h-3 w-3 text-green-500" />}
                    {kpi.trend === "down" && <TrendingDown className="h-3 w-3 text-red-500" />}
                    {kpi.trend === "neutral" && <div className="h-3 w-3 rounded-full bg-amber-400" />}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Forecast Accuracy by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              Forecast Accuracy by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={forecastAccuracyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis domain={[75, 95]} />
                  <Tooltip
                    formatter={(value) => [`${value}%`, "Accuracy"]}
                    labelFormatter={(label) => `Category: ${label}`}
                  />
                  <Bar
                    dataKey="accuracy"
                    radius={[4, 4, 0, 0]}
                    cursor="pointer"
                    onClick={(data) => handleCategoryClick(data.category)}
                  >
                    {forecastAccuracyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-black mt-2">Click bars to drill down to forecast details</p>
          </CardContent>
        </Card>

        {/* Service Level vs Inventory $ */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent" />
              Service Level vs Inventory $
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={serviceLevelData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    type="number"
                    dataKey="inventoryValue"
                    name="Inventory Value"
                    domain={[30000, 65000]}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <YAxis type="number" dataKey="serviceLevel" name="Service Level" domain={[85, 100]} />
                  <Tooltip
                    formatter={(value, name) => [
                      name === "serviceLevel" ? `${value}%` : `$${value.toLocaleString()}`,
                      name === "serviceLevel" ? "Service Level" : "Inventory Value",
                    ]}
                    labelFormatter={() => ""}
                  />
                  <Scatter dataKey="serviceLevel" fill="#8b5cf6" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-black mt-2">Optimal balance: high service level with lower inventory</p>
          </CardContent>
        </Card>

        {/* Lead Time Variability */}
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-accent" />
              Lead Time Variability by Supplier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadTimeVariabilityData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[0, 1]} />
                  <YAxis dataKey="supplier" type="category" width={120} />
                  <Tooltip
                    formatter={(value) => [`${value} weeks`, "Standard Deviation"]}
                    labelFormatter={(label) => `Supplier: ${label}`}
                  />
                  <Bar dataKey="sigma" radius={[0, 4, 4, 0]}>
                    {leadTimeVariabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <Badge variant="secondary" className="bg-red-50 text-red-700 border-red-200">
                <AlertCircle className="h-3 w-3 mr-1" />
                S-HydraBeverages: High variability (σ=0.8)
              </Badge>
              <p className="text-xs text-black">Higher σ increases safety stock requirements</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selected Category Filter */}
      {selectedCategory && (
        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-accent" />
                <div>
                  <h4 className="font-semibold text-foreground">Category Filter Applied</h4>
                  <p className="text-sm text-muted-foreground">
                    Showing data for: <span className="font-medium">{selectedCategory}</span>
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedCategory(null)} className="bg-transparent">
                Clear Filter
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold text-green-800">Performance Highlights</h4>
                <ul className="text-sm text-green-700 mt-2 space-y-1">
                  <li>• Fill rate exceeds 95% target</li>
                  <li>• Energy Drinks category shows highest forecast accuracy</li>
                  <li>• Inventory turns are above industry average</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-1" />
              <div>
                <h4 className="font-semibold text-amber-800">Improvement Opportunities</h4>
                <ul className="text-sm text-amber-700 mt-2 space-y-1">
                  <li>• Work with S-HydraBeverages to reduce lead time variability</li>
                  <li>• Optimize Snacks category forecast accuracy</li>
                  <li>• Consider reducing safety stock for stable suppliers</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
