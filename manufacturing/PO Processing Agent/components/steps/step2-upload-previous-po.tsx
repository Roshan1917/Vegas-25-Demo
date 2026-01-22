"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface Step2Props {
  onNext: () => void
}

export default function Step2UploadPreviousPO({ onNext }: Step2Props) {
  const [showExtracted, setShowExtracted] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload Previous Purchase Order</h1>
        <p className="text-gray-600">Upload previous PO document to compare with current quote</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Previous PO Upload</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="po-upload">Upload Previous PO</Label>
            <Input
              id="po-upload"
              type="file"
              accept=".pdf,.docx"
              className="mt-1"
            />
          </div>
          
          <Button 
            onClick={() => setShowExtracted(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Extract Previous PO Using AI
          </Button>
        </CardContent>
      </Card>

      {showExtracted && (
        <Card>
          <CardHeader>
            <CardTitle>Previous PO Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">PO Number</Label>
                <p className="text-sm">PO-20250701</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">PO Date</Label>
                <p className="text-sm">01-Jul-2025</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Vendor</Label>
                <p className="text-sm">Global Supplies Ltd.</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Buyer</Label>
                <p className="text-sm">Trigent Software</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Delivery Date</Label>
                <p className="text-sm">31-Jul-2025</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">PO Status</Label>
                <Badge variant="secondary" className="bg-green-100 text-green-800">Closed</Badge>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">Shipping Method</Label>
                <p className="text-sm">Road</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Payment Terms</Label>
                <p className="text-sm">Net 45 Days</p>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Line Items</Label>
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Item Code</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Description</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Quantity</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Unit Price</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-4 py-2 text-sm">X-123</td>
                      <td className="px-4 py-2 text-sm">Industrial Motor</td>
                      <td className="px-4 py-2 text-sm">300</td>
                      <td className="px-4 py-2 text-sm">₹3,500</td>
                      <td className="px-4 py-2 text-sm">₹10,50,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
              Continue to Next Step
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
