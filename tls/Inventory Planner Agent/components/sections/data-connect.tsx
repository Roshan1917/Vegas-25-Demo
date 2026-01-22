"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, FileText, Settings } from "lucide-react"

interface DataConnectProps {
  onReviewForecasts: () => void
}

const dataSources = [
  {
    name: "Sales_104w.csv",
    description: "104 weeks by SKU/Location",
    status: "connected",
    records: "52,000+ records",
  },
  {
    name: "OnHand_OnOrder.csv",
    description: "current on-hand & open POs",
    status: "connected",
    records: "1,200+ records",
  },
  {
    name: "LeadTimes.csv",
    description: "supplier/DC → store lead times (mean, σ)",
    status: "connected",
    records: "450+ records",
  },
  {
    name: "SupplierCaps.csv",
    description: "weekly caps by supplier and lane",
    status: "connected",
    records: "180+ records",
  },
]

const scopeSettings = [
  { label: "Business Unit", value: "Retail West" },
  { label: "Planning Horizon", value: "12 weeks" },
  { label: "Service Level Target", value: "95% (z=1.65)" },
  { label: "Case Pack Rounding", value: "Yes (round to pack size)" },
]

export function DataConnect({ onReviewForecasts }: DataConnectProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Data Connect</h2>
        <p className="text-lg text-black">Review your connected data sources and configure planning parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sources Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            <h3 className="text-xl font-semibold">Sources (already connected)</h3>
          </div>

          <div className="space-y-4">
            {dataSources.map((source, index) => (
              <Card key={index} className="border-l-4 border-l-accent text-black">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between text-black">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{source.name}</h4>
                        <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Connected
                        </Badge>
                      </div>
                      <p className="text-sm text-black">{source.description}</p>
                      <p className="text-xs font-medium text-black">{source.records}</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs bg-transparent">
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Scope Section */}
        <div className="space-y-6 text-black">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-accent" />
            <h3 className="text-xl font-semibold">Scope </h3>
          </div>

          <Card className="text-black">
            <CardHeader>
              <CardTitle className="text-lg">Planning Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {scopeSettings.map((setting, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b border-border last:border-b-0 text-black"
                >
                  <span className="font-medium text-foreground">{setting.label}:</span>
                  <span className="font-mono text-sm text-black">{setting.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Action Button */}
          <div className="pt-4">
            <Button
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={onReviewForecasts}
            >
              Review Forecasts
            </Button>
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <Card className="bg-accent/5 border-accent/20">
        <CardContent className="p-6 text-black">
          <div className="flex items-center justify-between text-black">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h4 className="font-semibold text-foreground">All Sources Validated</h4>
                <p className="text-sm text-black">
                  4 data sources connected • 54,830+ total records • Ready for forecasting
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
              Ready
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
