"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  Legend,
  ReferenceLine,
} from "recharts"
import { TrendingUp, Info, BarChart3 } from "lucide-react"

interface ForecastProps {
  onGenerateReplenishmentPlan: () => void
}

const skuOptions = [
  { id: "SKU-1001", name: "8oz Sparkling Water", location: "DC-SJC" },
  { id: "SKU-1033", name: "Electrolyte Drink", location: "DC-SJC" },
  { id: "SKU-0871", name: "12oz Cola", location: "DC-PHX" },
  { id: "SKU-2050", name: "Energy Bar 6-pack", location: "DC-SJC" },
]

const chartData = [
  // Historical data (showing seasonal patterns and trends)
  { week: "W-24", historical: 420, forecast: null, type: "historical" },
  { week: "W-23", historical: 445, forecast: null, type: "historical" },
  { week: "W-22", historical: 465, forecast: null, type: "historical" },
  { week: "W-21", historical: 490, forecast: null, type: "historical" },
  { week: "W-20", historical: 510, forecast: null, type: "historical" },
  { week: "W-19", historical: 485, forecast: null, type: "historical" },
  { week: "W-18", historical: 520, forecast: null, type: "historical" },
  { week: "W-17", historical: 535, forecast: null, type: "historical" },
  { week: "W-16", historical: 515, forecast: null, type: "historical" },
  { week: "W-15", historical: 540, forecast: null, type: "historical" },
  { week: "W-14", historical: 525, forecast: null, type: "historical" },
  { week: "W-13", historical: 505, forecast: null, type: "historical" },
  { week: "W-12", historical: 480, forecast: null, type: "historical" },
  { week: "W-11", historical: 520, forecast: null, type: "historical" },
  { week: "W-10", historical: 510, forecast: null, type: "historical" },
  { week: "W-9", historical: 540, forecast: null, type: "historical" },
  { week: "W-8", historical: 495, forecast: null, type: "historical" },
  { week: "W-7", historical: 530, forecast: null, type: "historical" },
  { week: "W-6", historical: 515, forecast: null, type: "historical" },
  { week: "W-5", historical: 525, forecast: null, type: "historical" },
  { week: "W-4", historical: 505, forecast: null, type: "historical" },
  { week: "W-3", historical: 535, forecast: null, type: "historical" },
  { week: "W-2", historical: 520, forecast: null, type: "historical" },
  { week: "W-1", historical: 510, forecast: null, type: "historical" },
  // Forecast data with confidence intervals
  { week: "W+1", historical: null, forecast: 525, forecastLow: 415, forecastHigh: 635, type: "forecast" },
  { week: "W+2", historical: null, forecast: 530, forecastLow: 420, forecastHigh: 640, type: "forecast" },
  { week: "W+3", historical: null, forecast: 520, forecastLow: 410, forecastHigh: 630, type: "forecast" },
  { week: "W+4", historical: null, forecast: 535, forecastLow: 425, forecastHigh: 645, type: "forecast" },
  { week: "W+5", historical: null, forecast: 515, forecastLow: 405, forecastHigh: 625, type: "forecast" },
  { week: "W+6", historical: null, forecast: 540, forecastLow: 430, forecastHigh: 650, type: "forecast" },
  { week: "W+7", historical: null, forecast: 525, forecastLow: 415, forecastHigh: 635, type: "forecast" },
  { week: "W+8", historical: null, forecast: 530, forecastLow: 420, forecastHigh: 640, type: "forecast" },
  { week: "W+9", historical: null, forecast: 520, forecastLow: 410, forecastHigh: 630, type: "forecast" },
  { week: "W+10", historical: null, forecast: 535, forecastLow: 425, forecastHigh: 645, type: "forecast" },
  { week: "W+11", historical: null, forecast: 515, forecastLow: 405, forecastHigh: 625, type: "forecast" },
  { week: "W+12", historical: null, forecast: 540, forecastLow: 430, forecastHigh: 650, type: "forecast" },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900 mb-2">{`Week: ${label}`}</p>
        {payload.map((entry: any, index: number) => {
          if (entry.dataKey === "historical" && entry.value) {
            return (
              <p key={index} className="text-blue-600 font-medium">
                {`Historical: ${entry.value.toLocaleString()} units`}
              </p>
            )
          }
          if (entry.dataKey === "forecast" && entry.value) {
            return (
              <div key={index} className="space-y-1">
                <p className="text-purple-600 font-medium">{`Forecast: ${entry.value.toLocaleString()} units`}</p>
                <p className="text-gray-500 text-sm">
                  {`Range: ${payload.find((p: any) => p.dataKey === "forecastLow")?.value?.toLocaleString()} - ${payload.find((p: any) => p.dataKey === "forecastHigh")?.value?.toLocaleString()}`}
                </p>
              </div>
            )
          }
          return null
        })}
      </div>
    )
  }
  return null
}

const forecastTableData = [
  { week: "Week 1", units: 525 },
  { week: "Week 2", units: 530 },
  { week: "Week 3", units: 520 },
  { week: "Week 4", units: 535 },
  { week: "Week 5", units: 515 },
  { week: "Week 6", units: 540 },
  { week: "Week 7", units: 525 },
  { week: "Week 8", units: 530 },
  { week: "Week 9", units: 520 },
  { week: "Week 10", units: 535 },
  { week: "Week 11", units: 515 },
  { week: "Week 12", units: 540 },
]

const forecastExplanation = [
  "Recent promo spike clipped to prevent forecast inflation",
  "Weekly seasonality preserved showing typical demand patterns",
  "Light upward trend applied based on 3-month growth trajectory",
]

export function Forecast({ onGenerateReplenishmentPlan }: ForecastProps) {
  const [selectedSku, setSelectedSku] = useState("SKU-1001")

  const currentSku = skuOptions.find((sku) => sku.id === selectedSku) || skuOptions[0]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Forecast</h2>
        <p className="text-lg text-black">Review demand forecasts and seasonality patterns for your selected SKU.</p>
      </div>

      {/* SKU Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-accent" />
            SKU Selection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <label className="font-medium text-foreground">Selected SKU:</label>
            <Select value={selectedSku} onValueChange={setSelectedSku}>
              <SelectTrigger className="w-[400px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {skuOptions.map((sku) => (
                  <SelectItem key={sku.id} value={sku.id}>
                    {sku.id} — {sku.name} ({sku.location})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="xl:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>History & Forecast Chart</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Seasonality: ON</Badge>
                  <Badge variant="outline">Outlier clipping: ON</Badge>
                  <Badge variant="outline">Model: Moving Avg (w=8)</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <defs>
                      <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="week"
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: "#6b7280" }}
                      axisLine={{ stroke: "#6b7280" }}
                    />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      tickLine={{ stroke: "#6b7280" }}
                      axisLine={{ stroke: "#6b7280" }}
                      label={{ value: "Units", angle: -90, position: "insideLeft" }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="line" />

                    {/* Reference line to separate historical from forecast */}
                    <ReferenceLine x="W-1" stroke="#6b7280" strokeDasharray="2 2" />

                    {/* Confidence interval area */}
                    <Area
                      type="monotone"
                      dataKey="forecastHigh"
                      stackId="1"
                      stroke="none"
                      fill="url(#forecastGradient)"
                      name="Forecast Range"
                    />
                    <Area
                      type="monotone"
                      dataKey="forecastLow"
                      stackId="1"
                      stroke="none"
                      fill="#ffffff"
                      fillOpacity={1}
                    />

                    {/* Historical demand line */}
                    <Line
                      type="monotone"
                      dataKey="historical"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: "#2563eb", strokeWidth: 2 }}
                      name="Historical Demand"
                      connectNulls={false}
                    />

                    {/* Forecast line */}
                    <Line
                      type="monotone"
                      dataKey="forecast"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      strokeDasharray="8 4"
                      dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: "#8b5cf6", strokeWidth: 2 }}
                      name="Forecast"
                      connectNulls={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-0.5 bg-blue-600"></div>
                      <span className="text-black">Historical (104 weeks)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-0.5 bg-purple-600 border-dashed border-t-2"></div>
                      <span className="text-black">Forecast (12 weeks)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-3 bg-purple-200 rounded-sm"></div>
                      <span className="text-black">95% Confidence Interval</span>
                    </div>
                  </div>
                  <span className="text-gray-600">Avg: 520 units/week</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Forecast Table */}
          <Card>
            <CardHeader>
              <CardTitle>12-Week Forecast Table</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Period</TableHead>
                    <TableHead className="text-right">Forecast Units</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forecastTableData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{row.week}</TableCell>
                      <TableCell className="text-right font-mono">{row.units.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Stats and Actions */}
        <div className="space-y-6">
          {/* Forecast Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Forecast Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-black">Avg weekly demand:</span>
                  <span className="font-mono font-medium">520</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-black">σ (weekly):</span>
                  <span className="font-mono font-medium">110</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-black">Trend:</span>
                  <span className="font-mono font-medium text-green-600">+1.2%/qtr</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between">
                  <span className="text-sm text-black">Lead time:</span>
                  <span className="font-mono font-medium">3.5 weeks (σ 0.8)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-black">Supplier:</span>
                  <span className="font-medium">S-HydraBeverages</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Explain Forecast */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-accent" />
                Forecast Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {forecastExplanation.map((explanation, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-black">{explanation}</p>
                  </div>
                ))}
              </div>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Explain Forecast
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Forecast Explanation</SheetTitle>
                    <SheetDescription>
                      Detailed breakdown of how this forecast was generated for {currentSku.id}
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-4">
                    {forecastExplanation.map((explanation, index) => (
                      <div key={index} className="p-4 rounded-lg bg-neutral-300">
                        <p className="text-sm">{explanation}</p>
                      </div>
                    ))}
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-medium mb-2">Model Parameters:</h4>
                      <ul className="text-sm space-y-1 text-black">
                        <li>• Moving average window: 8 weeks</li>
                        <li>• Seasonality detection: Weekly patterns</li>
                        <li>• Outlier threshold: 2.5 standard deviations</li>
                        <li>• Trend calculation: Linear regression on last 12 weeks</li>
                      </ul>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </CardContent>
          </Card>

          {/* Action Button */}
          <Button
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onGenerateReplenishmentPlan}
          >
            Generate Replenishment Plan
          </Button>
        </div>
      </div>
    </div>
  )
}
