"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { useWorkOrder } from "@/contexts/work-order-context"
import { MapPin, TrendingUp, Clock, CheckCircle, Mail } from 'lucide-react'

interface VendorCommunicationProps {
  onNext: () => void
}

export default function VendorCommunication({ onNext }: VendorCommunicationProps) {
  const { workOrder, updateWorkOrder } = useWorkOrder()
  const [selectedVendors, setSelectedVendors] = useState<string[]>([])
  const [emailsSent, setEmailsSent] = useState<string[]>([])

  const vendors = [
    {
      id: 'global-supplies',
      name: 'Global Supplies Ltd.',
      email: 'sales@globalsupplies.com',
      location: 'Mumbai, India',
      successRate: 94,
      delayRate: 8,
      avgDeliveryTime: 25,
      lastUsedFor: 'WO-0002'
    },
    {
      id: 'supreme-industries',
      name: 'Supreme Industries',
      email: 'procurement@supreme.com',
      location: 'Chennai, India',
      successRate: 89,
      delayRate: 12,
      avgDeliveryTime: 30,
      lastUsedFor: 'WO-0001'
    },
    {
      id: 'tech-components',
      name: 'Tech Components Inc.',
      email: 'quotes@techcomp.com',
      location: 'Bangalore, India',
      successRate: 96,
      delayRate: 5,
      avgDeliveryTime: 20,
      lastUsedFor: 'WO-0003'
    },
    {
      id: 'industrial-parts',
      name: 'Industrial Parts Co.',
      email: 'sales@indparts.com',
      location: 'Pune, India',
      successRate: 87,
      delayRate: 15,
      avgDeliveryTime: 35,
      lastUsedFor: 'WO-0004'
    }
  ]

  const handleVendorSelect = (vendorId: string, checked: boolean) => {
    if (checked) {
      setSelectedVendors(prev => [...prev, vendorId])
    } else {
      setSelectedVendors(prev => prev.filter(id => id !== vendorId))
    }
  }

  const handleSendEmail = (vendorId: string) => {
    setEmailsSent(prev => [...prev, vendorId])
  }

  const generateEmailContent = (vendor: any) => {
    const deadline = new Date()
    deadline.setDate(deadline.getDate() + 7)
    
    return workOrder.emailTemplate
      .replace('{{vendor_name}}', vendor.name)
      .replace('{{item_table}}', `
Item: ${workOrder.itemName}
Code: ${workOrder.itemCode}
Quantity: ${workOrder.quantity}
Category: ${workOrder.category}
Delivery Required: ${workOrder.deliveryTimeline} days`)
      .replace('{{quote_deadline}}', deadline.toLocaleDateString())
  }

  const handleProceed = () => {
    updateWorkOrder({ 
      selectedVendors,
      emailsSent  // Pass the emails sent data to context
    })
    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Communication</h1>
        <p className="text-gray-600">Select vendors and send quotation requests</p>
        <div className="mt-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Work Order: {workOrder.id}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {vendors.map((vendor) => {
          const isSelected = selectedVendors.includes(vendor.id)
          const isEmailSent = emailsSent.includes(vendor.id)
          
          return (
            <Card key={vendor.id} className={`transition-all ${isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={(checked) => handleVendorSelect(vendor.id, checked as boolean)}
                    />
                    <div>
                      <CardTitle className="text-lg">{vendor.name}</CardTitle>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <MapPin className="h-4 w-4" />
                        {vendor.location}
                      </div>
                    </div>
                  </div>
                  {isEmailSent && (
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Email Sent
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span>Success Rate: {vendor.successRate}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <span>Delay Rate: {vendor.delayRate}%</span>
                  </div>
                  <div className="col-span-2">
                    <span>Avg Delivery: {vendor.avgDeliveryTime} days</span>
                  </div>
                  <div className="col-span-2 text-gray-600">
                    Last Used For: {vendor.lastUsedFor}
                  </div>
                </div>

                {isSelected && (
                  <div className="border-t pt-4 space-y-3">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Email To:</div>
                      <div className="text-sm text-gray-600">{vendor.email}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">Subject:</div>
                      <div className="text-sm text-gray-600">Request for Quotation - {workOrder.itemName}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Email Preview:</div>
                      <Textarea
                        value={generateEmailContent(vendor)}
                        readOnly
                        rows={6}
                        className="text-xs bg-gray-50"
                      />
                    </div>
                    <Button
                      onClick={() => handleSendEmail(vendor.id)}
                      disabled={isEmailSent}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      {isEmailSent ? 'Email Sent' : 'Send Email'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selectedVendors.length > 0 && (
        <div className="flex justify-between items-center bg-blue-50 p-4 rounded-lg">
          <div>
            <span className="font-medium">{selectedVendors.length} vendor(s) selected</span>
            <div className="text-sm text-gray-600">
              {emailsSent.length} email(s) sent
            </div>
          </div>
          <Button 
            onClick={handleProceed}
            className="bg-green-600 hover:bg-green-700"
          >
            Proceed to Quote Review
          </Button>
        </div>
      )}
    </div>
  )
}
