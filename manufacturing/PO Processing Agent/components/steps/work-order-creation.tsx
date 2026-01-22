"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useWorkOrder } from "@/contexts/work-order-context"

interface WorkOrderCreationProps {
  onNext: () => void
}

export default function WorkOrderCreation({ onNext }: WorkOrderCreationProps) {
  const { workOrder, updateWorkOrder, generateId } = useWorkOrder()
  const [formData, setFormData] = useState({
    itemName: "",
    itemCode: "",
    quantity: "",
    unitPrice: "",
    category: "",
    deliveryTimeline: "",
    paymentTerms: "",
  })

  // Calculate budget dynamically
  const calculatedBudget = (Number.parseFloat(formData.quantity) || 0) * (Number.parseFloat(formData.unitPrice) || 0)

  const [emailTemplate, setEmailTemplate] = useState(`Dear {{vendor_name}},

We are requesting a quotation for the following items:

{{item_table}}

Please provide your best quotation including:
- Unit prices
- Total amount
- Delivery timeline
- Payment terms
- Any applicable discounts

Quote deadline: {{quote_deadline}}

Please send your quotation to procurement@trigent.com

Best regards,
Procurement Team
Trigent Softwares`)

  useEffect(() => {
    if (!workOrder.id) {
      updateWorkOrder({ id: generateId("WO") })
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    const numericData = {
      ...formData,
      quantity: Number.parseInt(formData.quantity) || 0,
      unitPrice: Number.parseFloat(formData.unitPrice) || 0,
      budget: calculatedBudget, // Use calculated budget
      deliveryTimeline: Number.parseInt(formData.deliveryTimeline) || 0,
    }

    updateWorkOrder({
      ...numericData,
      emailTemplate,
    })
    onNext()
  }

  const isFormValid =
    formData.itemName &&
    formData.itemCode &&
    formData.quantity &&
    formData.unitPrice &&
    formData.category &&
    formData.deliveryTimeline &&
    formData.paymentTerms

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Work Order Creation</h1>
        <p className="text-gray-600">Create a new work order for procurement</p>
        {workOrder.id && (
          <div className="mt-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Work Order ID: {workOrder.id}
            </span>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Work Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="itemName">Item Name *</Label>
                <Input
                  id="itemName"
                  value={formData.itemName}
                  onChange={(e) => handleInputChange("itemName", e.target.value)}
                  placeholder="Industrial Motor"
                />
              </div>
              <div>
                <Label htmlFor="itemCode">Item Code *</Label>
                <Input
                  id="itemCode"
                  value={formData.itemCode}
                  onChange={(e) => handleInputChange("itemCode", e.target.value)}
                  placeholder="IM-X123"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange("quantity", e.target.value)}
                  placeholder="500"
                />
              </div>
              <div>
                <Label htmlFor="unitPrice">Unit Price (₹) *</Label>
                <Input
                  id="unitPrice"
                  type="number"
                  step="0.01"
                  value={formData.unitPrice}
                  onChange={(e) => handleInputChange("unitPrice", e.target.value)}
                  placeholder="3500"
                />
              </div>
            </div>

            {/* Dynamic Budget Display */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-blue-900 font-medium">Calculated Budget</Label>
                  <p className="text-sm text-blue-700">Quantity × Unit Price</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-900">₹{calculatedBudget.toLocaleString()}</div>
                  {formData.quantity && formData.unitPrice && (
                    <div className="text-sm text-blue-600">
                      {formData.quantity} × ₹{formData.unitPrice} = ₹{calculatedBudget.toLocaleString()}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="category">Category/Department *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="it">IT Equipment</SelectItem>
                  <SelectItem value="office">Office Supplies</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="raw-materials">Raw Materials</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="deliveryTimeline">Delivery Timeline (days) *</Label>
                <Input
                  id="deliveryTimeline"
                  type="number"
                  value={formData.deliveryTimeline}
                  onChange={(e) => handleInputChange("deliveryTimeline", e.target.value)}
                  placeholder="30"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor="paymentTerms">Payment Terms *</Label>
                <Select
                  value={formData.paymentTerms}
                  onValueChange={(value) => handleInputChange("paymentTerms", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment terms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="net-30">Net 30 Days</SelectItem>
                    <SelectItem value="net-45">Net 45 Days</SelectItem>
                    <SelectItem value="net-60">Net 60 Days</SelectItem>
                    <SelectItem value="advance">50% Advance</SelectItem>
                    <SelectItem value="cod">Cash on Delivery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="attachments">Attachments (Optional)</Label>
              <Input id="attachments" type="file" multiple accept=".pdf,.doc,.docx" className="mt-1" />
              <p className="text-sm text-gray-500 mt-1">Upload specifications, drawings, or requirements</p>
            </div>
          </CardContent>
        </Card>

        {/* Email Template Card */}
        <Card>
          <CardHeader>
            <CardTitle>Email Template Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="emailTemplate">Email Template</Label>
                <Textarea
                  id="emailTemplate"
                  value={emailTemplate}
                  onChange={(e) => setEmailTemplate(e.target.value)}
                  rows={15}
                  className="font-mono text-sm"
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Smart Variables Available:</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <div>
                    <code>{"{{vendor_name}}"}</code> - Vendor company name
                  </div>
                  <div>
                    <code>{"{{item_table}}"}</code> - Formatted item details table
                  </div>
                  <div>
                    <code>{"{{quote_deadline}}"}</code> - Quote submission deadline
                  </div>
                </div>
              </div>

              {/* Live Preview of Budget in Email Context */}
              {calculatedBudget > 0 && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Budget Information:</h4>
                  <div className="text-sm text-green-700">
                    <div>
                      Total Budget: <span className="font-bold">₹{calculatedBudget.toLocaleString()}</span>
                    </div>
                    <div>This will be shared with finance for approval</div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSubmit} disabled={!isFormValid} className="bg-blue-600 hover:bg-blue-700 px-8">
          Create Work Order & Continue
        </Button>
      </div>
    </div>
  )
}
