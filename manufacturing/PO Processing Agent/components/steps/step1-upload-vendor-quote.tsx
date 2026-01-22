"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Step1Props {
  onNext: () => void
}

export default function Step1UploadVendorQuote({ onNext }: Step1Props) {
  const [showExtracted, setShowExtracted] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload Vendor Quote</h1>
        <p className="text-gray-600">Upload the vendor quote document to extract information using AI</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Document Upload</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="quote-upload">Upload Vendor Quote</Label>
            <Input
              id="quote-upload"
              type="file"
              accept=".pdf,.docx"
              className="mt-1"
            />
            <p className="text-sm text-gray-500 mt-1">Accepts PDF and DOCX files</p>
          </div>
          
          <Button 
            onClick={() => setShowExtracted(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Extract Using AI
          </Button>
        </CardContent>
      </Card>

      {showExtracted && (
        <Card>
          <CardHeader>
            <CardTitle>Vendor Quote Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">Vendor Name</Label>
                <p className="text-sm">Global Supplies Ltd.</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Quote Date</Label>
                <p className="text-sm">01-Aug-2025</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Vendor Email</Label>
                <p className="text-sm">sales@globalsupplies.com</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Expected Delivery</Label>
                <p className="text-sm">30-Aug-2025</p>
              </div>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-700">Vendor Address</Label>
              <p className="text-sm">123 Industrial Road, Mumbai, India</p>
            </div>
            
            <div>
              <Label className="text-sm font-medium text-gray-700">Payment Terms</Label>
              <p className="text-sm">Net 60 Days</p>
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
                      <td className="px-4 py-2 text-sm">500</td>
                      <td className="px-4 py-2 text-sm">₹3,500</td>
                      <td className="px-4 py-2 text-sm">₹17,50,000</td>
                    </tr>
                    <tr className="border-t">
                      <td className="px-4 py-2 text-sm">Y-456</td>
                      <td className="px-4 py-2 text-sm">Control Panel</td>
                      <td className="px-4 py-2 text-sm">200</td>
                      <td className="px-4 py-2 text-sm">₹5,000</td>
                      <td className="px-4 py-2 text-sm">₹10,00,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-right">
                <p className="text-lg font-semibold">Total Quote Amount: ₹27,50,000</p>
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
