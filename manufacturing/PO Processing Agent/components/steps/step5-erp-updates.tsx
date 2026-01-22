"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Check } from 'lucide-react'

interface Step5Props {
  onNext: () => void
}

export default function Step5ERPUpdates({ onNext }: Step5Props) {
  const [synced, setSynced] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ERP Updates</h1>
        <p className="text-gray-600">Sync processed data to ERP system</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ERP Integration Form</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">PO Number</Label>
              <Input value="PO-20250801-001" readOnly className="bg-gray-50" />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">ERP Reference ID</Label>
              <Input value="ERP-TRG-0012389" readOnly className="bg-gray-50" />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Vendor ID</Label>
              <Input value="VND-GS-001" readOnly className="bg-gray-50" />
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Total Amount</Label>
              <Input value="₹27,50,000" readOnly className="bg-gray-50" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">General Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">Vendor Name</Label>
                <Input value="Global Supplies Ltd." readOnly className="bg-gray-50" />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Quote Date</Label>
                <Input value="01-Aug-2025" readOnly className="bg-gray-50" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Items</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>X-123 - Industrial Motor (500 units)</span>
                  <span>₹17,50,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Y-456 - Control Panel (200 units)</span>
                  <span>₹10,00,000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Terms</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-700">Payment Terms</Label>
                <Input value="Net 60 Days" readOnly className="bg-gray-50" />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700">Delivery Date</Label>
                <Input value="30-Aug-2025" readOnly className="bg-gray-50" />
              </div>
            </div>
          </div>

          {synced ? (
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800">✅ ERP Updated Successfully</span>
              </div>
            </div>
          ) : (
            <Button 
              onClick={() => setSynced(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Sync to ERP
            </Button>
          )}

          {synced && (
            <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
              Continue to Next Step
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
