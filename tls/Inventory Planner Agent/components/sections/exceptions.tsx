"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import {
  AlertTriangle,
  TrendingDown,
  Settings,
  ArrowRightLeft,
  ArrowLeft,
  CheckCircle,
  Download,
  Printer,
} from "lucide-react"

interface ExceptionsProps {
  onAnalytics: () => void
}

// Prefilled stockout risk data
const stockoutRiskData = [
  {
    sku: "SKU-1001",
    location: "DC-SJC",
    daysOfCover: 18,
    leadTimeWeeks: 3.5,
    risk: "High" as const,
    suggestedAction: "Place order now (2,300) to reach ROP+EOQ.",
    currentMin: 1500,
    currentMax: 3000,
  },
  {
    sku: "SKU-2050",
    location: "DC-SJC",
    daysOfCover: 12,
    leadTimeWeeks: 3.0,
    risk: "Medium" as const,
    suggestedAction: "Advance order by 3 days.",
    currentMin: 300,
    currentMax: 800,
  },
]

// Prefilled overstock data
const overstockData = [
  {
    sku: "SKU-0871",
    location: "DC-PHX",
    daysOfInventory: 94,
    forecastPerWeek: 180,
    excessUnits: 1700,
    suggestedAction: "Slow ordering; consider inter-DC transfer to DC-SJC.",
  },
]

const getRiskBadge = (risk: "High" | "Medium" | "Low") => {
  const variants = {
    High: "bg-red-50 text-red-700 border-red-200",
    Medium: "bg-amber-50 text-amber-700 border-amber-200",
    Low: "bg-green-50 text-green-700 border-green-200",
  }

  return (
    <Badge variant="secondary" className={variants[risk]}>
      {risk}
    </Badge>
  )
}

export function Exceptions({ onAnalytics }: ExceptionsProps) {
  const [activeTab, setActiveTab] = useState("stockout")
  const [showTransferDraft, setShowTransferDraft] = useState(false)
  const [selectedOverstockItem, setSelectedOverstockItem] = useState<(typeof overstockData)[0] | null>(null)
  const [showTransferSuccess, setShowTransferSuccess] = useState(false)
  const [generatedTransferOrder, setGeneratedTransferOrder] = useState<{
    orderNumber: string
    fromLocation: string
    toLocation: string
    sku: string
    quantity: number
    transferDate: string
    estimatedArrival: string
  } | null>(null)

  const handleAdjustMinMax = (sku: string, newMin: number, newMax: number) => {
    toast({
      title: "Min/Max updated",
      description: `Updated ${sku}: Min=${newMin}, Max=${newMax}`,
    })
  }

  const handleCreateTransferDraft = (item: (typeof overstockData)[0]) => {
    setSelectedOverstockItem(item)
    setShowTransferDraft(true)
  }

  const handleBackToExceptions = () => {
    setShowTransferSuccess(false)
    setShowTransferDraft(false)
    setSelectedOverstockItem(null)
    setGeneratedTransferOrder(null)
  }

  const handleCreateTransferOrder = () => {
    if (!selectedOverstockItem) return

    // Generate transfer order number
    const orderNumber = `TO-${Date.now().toString().slice(-6)}`
    const transferDate = new Date().toISOString().split("T")[0]
    const estimatedArrival = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0] // 5 days from now

    const transferOrder = {
      orderNumber,
      fromLocation: selectedOverstockItem.location,
      toLocation: "DC-SJC", // Default selected location
      sku: selectedOverstockItem.sku,
      quantity: Math.floor(selectedOverstockItem.excessUnits * 0.6),
      transferDate,
      estimatedArrival,
    }

    setGeneratedTransferOrder(transferOrder)
    setShowTransferSuccess(true)

    // Auto redirect after 5 seconds
    setTimeout(() => {
      setShowTransferSuccess(false)
      setShowTransferDraft(false)
      setSelectedOverstockItem(null)
      setGeneratedTransferOrder(null)
    }, 5000)
  }

  if (showTransferSuccess && generatedTransferOrder) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
          <h2 className="text-3xl font-bold text-foreground">Transfer Order Created Successfully!</h2>
          <p className="text-lg text-black">Your transfer order has been generated and is ready for processing.</p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Transfer Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-black">Order Number:</span>
                  <span className="font-mono font-bold">{generatedTransferOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">SKU:</span>
                  <span className="font-mono">{generatedTransferOrder.sku}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">From Location:</span>
                  <span className="font-mono">{generatedTransferOrder.fromLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">To Location:</span>
                  <span className="font-mono">{generatedTransferOrder.toLocation}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-black">Quantity:</span>
                  <span className="font-mono font-bold">{generatedTransferOrder.quantity.toLocaleString()} units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">Transfer Date:</span>
                  <span className="font-mono">{generatedTransferOrder.transferDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">Est. Arrival:</span>
                  <span className="font-mono">{generatedTransferOrder.estimatedArrival}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black">Status:</span>
                  <Badge className="bg-blue-50 text-blue-700 border-blue-200">Pending Shipment</Badge>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="outline" className="flex-1 bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Download Transfer Order
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Printer className="h-4 w-4 mr-2" />
                Print Transfer Order
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-black">
          <p>Redirecting back to exceptions in 5 seconds...</p>
        </div>
      </div>
    )
  }

  if (showTransferDraft && selectedOverstockItem) {
    return (
      <div className="space-y-8">
        {/* Header with back button */}
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBackToExceptions} className="bg-transparent">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Exceptions
          </Button>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Transfer Draft</h2>
            <p className="text-lg text-black">Create an inter-DC transfer to balance inventory levels</p>
          </div>
        </div>

        {/* Transfer Draft Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Transfer Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From Location</Label>
                  <Input value={selectedOverstockItem.location} disabled />
                </div>
                <div className="space-y-2">
                  <Label>To Location</Label>
                  <Select defaultValue="DC-SJC">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DC-SJC">DC-SJC</SelectItem>
                      <SelectItem value="DC-NYC">DC-NYC</SelectItem>
                      <SelectItem value="DC-ATL">DC-ATL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>SKU</Label>
                <Input value={selectedOverstockItem.sku} disabled />
              </div>

              <div className="space-y-2">
                <Label>Transfer Quantity</Label>
                <Input
                  type="number"
                  defaultValue={Math.floor(selectedOverstockItem.excessUnits * 0.6)}
                  placeholder="Enter quantity to transfer"
                />
                <p className="text-xs text-black">
                  Suggested: {Math.floor(selectedOverstockItem.excessUnits * 0.6).toLocaleString()} units (60% of
                  excess)
                </p>
              </div>

              <div className="space-y-2">
                <Label>Transfer Date</Label>
                <Input type="date" defaultValue={new Date().toISOString().split("T")[0]} />
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full" size="lg" onClick={handleCreateTransferOrder}>
                  Create Transfer Order
                </Button>
                <Button variant="outline" className="w-full bg-transparent" onClick={handleBackToExceptions}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="text-lg">Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3 text-sm text-black">
                  <div className="flex justify-between">
                    <span>Current DOI at {selectedOverstockItem.location}:</span>
                    <span className="font-mono font-bold">{selectedOverstockItem.daysOfInventory} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Projected DOI after transfer:</span>
                    <span className="font-mono font-bold text-green-600">~38 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Excess units to transfer:</span>
                    <span className="font-mono font-bold">
                      {Math.floor(selectedOverstockItem.excessUnits * 0.6).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated transfer cost:</span>
                    <span className="font-mono font-bold">$2,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Transit time:</span>
                    <span className="font-mono">3-5 business days</span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2 text-black">Benefits</h4>
                  <ul className="space-y-1 text-sm text-black">
                    <li>• Reduces {selectedOverstockItem.location} inventory by ~60%</li>
                    <li>• Improves inventory turnover ratio</li>
                    <li>• Reduces holding costs by ~$8,500/month</li>
                    <li>• Prevents potential obsolescence risk</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Exceptions</h2>
        <p className="text-lg text-black">
          Review stockout risks and overstock situations requiring immediate attention.
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="stockout" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Stockout Risk
          </TabsTrigger>
          <TabsTrigger value="overstock" className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4" />
            Overstock
          </TabsTrigger>
        </TabsList>

        {/* Stockout Risk Tab */}
        <TabsContent value="stockout" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Stockout Risk Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Days of Cover</TableHead>
                    <TableHead className="text-right">Lead Time (wks)</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead>Suggested Action</TableHead>
                    <TableHead>Quick Fix</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockoutRiskData.map((item) => (
                    <TableRow key={`${item.sku}-${item.location}`}>
                      <TableCell className="font-medium">{item.sku}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right font-mono">
                        <span
                          className={
                            item.daysOfCover < item.leadTimeWeeks * 7 ? "text-red-600 font-bold" : "text-amber-600"
                          }
                        >
                          {item.daysOfCover}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">{item.leadTimeWeeks}</TableCell>
                      <TableCell>{getRiskBadge(item.risk)}</TableCell>
                      <TableCell className="text-sm text-black">{item.suggestedAction}</TableCell>
                      <TableCell>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Settings className="h-3 w-3 mr-1" />
                              Adjust Min/Max
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-80">
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <h4 className="font-medium">Adjust Min/Max for {item.sku}</h4>
                                <p className="text-sm text-muted-foreground">
                                  Current: Min={item.currentMin}, Max={item.currentMax}
                                </p>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="min">Min Level</Label>
                                  <Input id="min" type="number" defaultValue={item.currentMin} className="h-8" />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="max">Max Level</Label>
                                  <Input id="max" type="number" defaultValue={item.currentMax} className="h-8" />
                                </div>
                              </div>
                              <Button
                                size="sm"
                                className="w-full"
                                onClick={() =>
                                  handleAdjustMinMax(item.sku, item.currentMin + 200, item.currentMax + 500)
                                }
                              >
                                Update Min/Max
                              </Button>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Overstock Tab */}
        <TabsContent value="overstock" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-amber-500" />
                Overstock Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Days of Inventory</TableHead>
                    <TableHead className="text-right">Forecast/wk</TableHead>
                    <TableHead className="text-right">Excess Units</TableHead>
                    <TableHead>Suggested Action</TableHead>
                    <TableHead>Quick Fix</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {overstockData.map((item) => (
                    <TableRow key={`${item.sku}-${item.location}`}>
                      <TableCell className="font-medium">{item.sku}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right font-mono">
                        <span className={item.daysOfInventory > 90 ? "text-amber-600 font-bold" : ""}>
                          {item.daysOfInventory}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">{item.forecastPerWeek}</TableCell>
                      <TableCell className="text-right font-mono text-amber-600 font-bold">
                        {item.excessUnits.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-sm text-black">{item.suggestedAction}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-transparent"
                          onClick={() => handleCreateTransferDraft(item)}
                        >
                          <ArrowRightLeft className="h-3 w-3 mr-1" />
                          Create Transfer Draft
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Button */}
      <div className="flex justify-end">
        <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={onAnalytics}>
          View Analytics Dashboard
        </Button>
      </div>
    </div>
  )
}
