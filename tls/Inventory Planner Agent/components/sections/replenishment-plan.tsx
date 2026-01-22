"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Checkbox } from "@/components/ui/checkbox"
import { Calculator, Download, FileText, AlertTriangle, Info, ArrowLeft } from "lucide-react"

interface ReplenishmentPlanProps {
  onCreatePODraft: () => void
}

// Prefilled planning data as specified in requirements
const planningData = [
  {
    sku: "SKU-1001",
    description: "8oz Sparkling Water",
    location: "DC-SJC",
    unitCost: 4.5,
    casePack: 50,
    onHand: 1120,
    onOrder: 200,
    forecastPerWeek: 520,
    sigma: 110,
    leadTime: 3.5,
    safetyStock: 340,
    rop: 2160,
    invPosition: 1320,
    eoq: 1450,
    orderQty: 2300,
    nextOrderDate: "in 2 days",
    supplier: "S-HydraBeverages",
    selected: false,
  },
  {
    sku: "SKU-1033",
    description: "Electrolyte Drink",
    location: "DC-SJC",
    unitCost: 6.0,
    casePack: 30,
    onHand: 640,
    onOrder: 0,
    forecastPerWeek: 290,
    sigma: 85,
    leadTime: 2.0,
    safetyStock: 198,
    rop: 778,
    invPosition: 640,
    eoq: 1140,
    orderQty: 1280,
    nextOrderDate: "in 5 days",
    supplier: "S-HydraBeverages",
    selected: false,
  },
  {
    sku: "SKU-0871",
    description: "12oz Cola",
    location: "DC-PHX",
    unitCost: 3.6,
    casePack: 24,
    onHand: 3400,
    onOrder: 1000,
    forecastPerWeek: 180,
    sigma: 60,
    leadTime: 4.0,
    safetyStock: 198,
    rop: 918,
    invPosition: 4400,
    eoq: 900,
    orderQty: 0,
    nextOrderDate: "—",
    supplier: "S-FizzCo",
    selected: false,
  },
  {
    sku: "SKU-2050",
    description: "Energy Bar 6-pack",
    location: "DC-SJC",
    unitCost: 8.5,
    casePack: 20,
    onHand: 260,
    onOrder: 0,
    forecastPerWeek: 95,
    sigma: 40,
    leadTime: 3.0,
    safetyStock: 114,
    rop: 399,
    invPosition: 260,
    eoq: 820,
    orderQty: 960,
    nextOrderDate: "today",
    supplier: "S-MacroFoods",
    selected: false,
  },
]

// Formula explanations for tooltips
const getFormulaExplanation = (field: string, data: any) => {
  const z = 1.65 // Service level 95%
  const S = 35 // Order cost
  const H = 0.2 * data.unitCost // Holding cost

  switch (field) {
    case "safetyStock":
      return `Safety Stock = z × σ × √(Lead Time)
= ${z} × ${data.sigma} × √(${data.leadTime})
= ${z} × ${data.sigma} × ${Math.sqrt(data.leadTime).toFixed(2)}
= ${data.safetyStock}`
    case "rop":
      const dlt = data.forecastPerWeek * data.leadTime
      return `Reorder Point = DLT + Safety Stock
DLT = Forecast/week × Lead Time = ${data.forecastPerWeek} × ${data.leadTime} = ${dlt}
ROP = ${dlt} + ${data.safetyStock} = ${data.rop}`
    case "eoq":
      const D = data.forecastPerWeek * 52
      return `EOQ = √((2 × D × S) / H)
D = Annual demand = ${data.forecastPerWeek} × 52 = ${D}
S = Order cost = $${S}
H = Holding cost = 20% × $${data.unitCost} = $${H.toFixed(2)}
EOQ = √((2 × ${D} × ${S}) / ${H.toFixed(2)}) = ${data.eoq}`
    default:
      return ""
  }
}

export function ReplenishmentPlan({ onCreatePODraft }: ReplenishmentPlanProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [showPODraft, setShowPODraft] = useState(false)
  const [generatedPOs, setGeneratedPOs] = useState<Record<string, string>>({})
  const [showPOSuccess, setShowPOSuccess] = useState(false)

  const toggleSelection = (sku: string) => {
    setSelectedItems((prev) => (prev.includes(sku) ? prev.filter((item) => item !== sku) : [...prev, sku]))
  }

  const toggleSelectAll = () => {
    if (selectedItems.length === planningData.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(planningData.map((item) => item.sku))
    }
  }

  // Check for supplier capacity risks
  const supplierTotals = planningData.reduce(
    (acc, item) => {
      if (!acc[item.supplier]) acc[item.supplier] = 0
      acc[item.supplier] += item.orderQty
      return acc
    },
    {} as Record<string, number>,
  )

  const hasCapRisk = Object.values(supplierTotals).some((total) => total > 5000) // Mock weekly cap

  const selectedItemsData = planningData.filter((item) => selectedItems.includes(item.sku))
  const posBySupplier = selectedItemsData.reduce(
    (acc, item) => {
      if (!acc[item.supplier]) acc[item.supplier] = []
      acc[item.supplier].push(item)
      return acc
    },
    {} as Record<string, typeof planningData>,
  )

  const generatePurchaseOrders = () => {
    const newPOs: Record<string, string> = {}

    // Generate PO numbers for each supplier
    Object.keys(posBySupplier).forEach((supplier, index) => {
      const poNumber = `PO-${new Date().getFullYear()}-${String(Date.now() + index).slice(-6)}`
      newPOs[supplier] = poNumber
    })

    setGeneratedPOs(newPOs)
    setShowPOSuccess(true)

    // Auto-hide success message after 5 seconds
    setTimeout(() => {
      setShowPOSuccess(false)
      setShowPODraft(false)
      setSelectedItems([]) // Clear selections
    }, 5000)
  }

  if (showPOSuccess) {
    return (
      <TooltipProvider>
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <FileText className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Purchase Orders Generated Successfully!</h2>
            <p className="text-lg text-black">
              {Object.keys(generatedPOs).length} purchase order{Object.keys(generatedPOs).length > 1 ? "s" : ""} created
            </p>
          </div>

          <div className="space-y-4">
            {Object.entries(generatedPOs).map(([supplier, poNumber]) => (
              <Card key={supplier} className="border-green-200 bg-green-50">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-lg">{supplier}</h3>
                      <p className="text-black">
                        PO Number: <span className="font-mono font-medium">{poNumber}</span>
                      </p>
                      <p className="text-sm text-black mt-1">
                        {posBySupplier[supplier]?.length} item{posBySupplier[supplier]?.length > 1 ? "s" : ""} • Total:
                        $
                        {posBySupplier[supplier]
                          ?.reduce((sum, item) => sum + item.orderQty * item.unitCost, 0)
                          .toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Print
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-black mb-4">
              Purchase orders have been sent to suppliers. You will be redirected to the planning grid shortly.
            </p>
            <Button
              onClick={() => {
                setShowPOSuccess(false)
                setShowPODraft(false)
                setSelectedItems([])
              }}
            >
              Return to Planning Grid
            </Button>
          </div>
        </div>
      </TooltipProvider>
    )
  }

  if (showPODraft) {
    return (
      <TooltipProvider>
        <div className="space-y-8">
          {/* Header with back button */}
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => setShowPODraft(false)} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Planning Grid
              </Button>
              <div>
                <h2 className="text-3xl font-bold text-foreground">PO Draft Summary</h2>
                <p className="text-lg text-black">Purchase orders grouped by supplier for selected items</p>
              </div>
            </div>
          </div>

          {/* PO Draft Content */}
          <div className="space-y-6">
            {Object.entries(posBySupplier).map(([supplier, items]) => (
              <Card key={supplier}>
                <CardHeader>
                  <CardTitle className="text-xl">{supplier}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.sku} className="flex justify-between items-center py-3 border-b last:border-b-0">
                        <div>
                          <span className="font-medium text-lg">{item.sku}</span>
                          <span className="text-black ml-3">{item.description}</span>
                          <div className="text-sm text-black mt-1">{item.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-medium text-lg">{item.orderQty.toLocaleString()} units</div>
                          <div className="text-black">${(item.orderQty * item.unitCost).toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                    <div className="pt-3 border-t font-semibold flex justify-between text-lg">
                      <span>Total:</span>
                      <span>
                        ${items.reduce((sum, item) => sum + item.orderQty * item.unitCost, 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button className="bg-primary hover:bg-primary/90" onClick={generatePurchaseOrders}>
              <FileText className="mr-2 h-4 w-4" />
              Generate Purchase Orders
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export PO Draft (CSV)
            </Button>
          </div>
        </div>
      </TooltipProvider>
    )
  }

  return (
    <TooltipProvider>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-foreground">Replenishment Plan</h2>
          <p className="text-lg text-black">
            Generate optimal replenishment orders using deterministic inventory calculations.
          </p>
        </div>

        {/* Service Level Info */}
        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">Service level 95% (z=1.65).</span>
              <span className="text-sm text-black">Edit on Data Connect.</span>
            </div>
          </CardContent>
        </Card>

        {/* Planning Grid */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-accent" />
                Planning Grid
              </CardTitle>
              <div className="flex items-center gap-2">
                {hasCapRisk && (
                  <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Cap risk
                  </Badge>
                )}
                <Button variant="outline" size="sm" onClick={toggleSelectAll}>
                  {selectedItems.length === planningData.length ? "Deselect All" : "Select All"}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Unit Cost</TableHead>
                    <TableHead className="text-right">Case Pack</TableHead>
                    <TableHead className="text-right">On-Hand</TableHead>
                    <TableHead className="text-right">On-Order</TableHead>
                    <TableHead className="text-right">Forecast/wk</TableHead>
                    <TableHead className="text-right">σ</TableHead>
                    <TableHead className="text-right">Lead Time (wks)</TableHead>
                    <TableHead className="text-right">Safety Stock</TableHead>
                    <TableHead className="text-right">ROP</TableHead>
                    <TableHead className="text-right">Inv Position</TableHead>
                    <TableHead className="text-right">EOQ</TableHead>
                    <TableHead className="text-right">Order Qty</TableHead>
                    <TableHead>Next Order Date</TableHead>
                    <TableHead>Supplier</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {planningData.map((item) => (
                    <TableRow key={item.sku} className="hover:bg-muted/50">
                      <TableCell>
                        <Checkbox
                          checked={selectedItems.includes(item.sku)}
                          onCheckedChange={() => toggleSelection(item.sku)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{item.sku}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right font-mono">${item.unitCost.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-mono">{item.casePack}</TableCell>
                      <TableCell className="text-right font-mono">{item.onHand.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-mono">{item.onOrder.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-mono">{item.forecastPerWeek}</TableCell>
                      <TableCell className="text-right font-mono">{item.sigma}</TableCell>
                      <TableCell className="text-right font-mono">{item.leadTime}</TableCell>
                      <TableCell className="text-right font-mono">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-help underline decoration-dotted">
                              {item.safetyStock.toLocaleString()}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <pre className="text-xs whitespace-pre-wrap">
                              {getFormulaExplanation("safetyStock", item)}
                            </pre>
                          </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-help underline decoration-dotted">{item.rop.toLocaleString()}</span>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <pre className="text-xs whitespace-pre-wrap">{getFormulaExplanation("rop", item)}</pre>
                          </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell className="text-right font-mono">{item.invPosition.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-mono">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-help underline decoration-dotted">{item.eoq.toLocaleString()}</span>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <pre className="text-xs whitespace-pre-wrap">{getFormulaExplanation("eoq", item)}</pre>
                          </TooltipContent>
                        </Tooltip>
                      </TableCell>
                      <TableCell className="text-right font-mono font-bold">
                        {item.orderQty > 0 ? item.orderQty.toLocaleString() : "0"}
                      </TableCell>
                      <TableCell className="font-medium">
                        {item.nextOrderDate === "today" ? (
                          <Badge variant="destructive" className="text-xs">
                            {item.nextOrderDate}
                          </Badge>
                        ) : item.nextOrderDate.includes("days") ? (
                          <Badge variant="secondary" className="text-xs">
                            {item.nextOrderDate}
                          </Badge>
                        ) : (
                          <span className="text-black">{item.nextOrderDate}</span>
                        )}
                      </TableCell>
                      <TableCell>{item.supplier}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button
            disabled={selectedItems.length === 0}
            className="bg-primary hover:bg-primary/90"
            onClick={() => setShowPODraft(true)}
          >
            <FileText className="mr-2 h-4 w-4" />
            Create PO Draft ({selectedItems.length} selected)
          </Button>

          <Button variant="outline" className="bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Export Plan (CSV)
          </Button>
        </div>

        {hasCapRisk && (
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-800">Supplier Capacity Risk Detected</h4>
                  <p className="text-sm text-amber-700 mt-1">
                    Total order quantities may exceed weekly supplier capacity. Consider staggering orders across
                    multiple weeks.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </TooltipProvider>
  )
}
