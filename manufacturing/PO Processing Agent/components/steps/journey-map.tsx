"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useWorkOrder } from "@/contexts/work-order-context"
import { FileText, Mail, BarChart3, DollarSign, Database, CheckCircle, ArrowRight } from 'lucide-react'

export default function JourneyMap() {
  const { workOrder } = useWorkOrder()
  const [selectedWO, setSelectedWO] = useState(workOrder.id)

  // Mock data for multiple work orders
  const workOrders = [
    { id: workOrder.id, status: 'completed' },
    { id: 'WO-1001', status: 'in-progress' },
    { id: 'WO-1002', status: 'pending' },
  ]

  const journeySteps = [
    {
      id: 1,
      title: 'Work Order Created',
      artifact: workOrder.id,
      icon: FileText,
      status: 'completed',
      timestamp: '2025-01-08 09:00',
      details: `Work order created for ${workOrder.itemName || 'Industrial Motor'}`
    },
    {
      id: 2,
      title: 'Sent to Vendors',
      artifact: 'Email Campaign',
      icon: Mail,
      status: 'completed',
      timestamp: '2025-01-08 09:30',
      details: 'Quotation requests sent to Global Supplies, Supreme Industries'
    },
    {
      id: 3,
      title: 'Vendor Replies',
      artifact: `VQ-${workOrder.id}-Global, VQ-${workOrder.id}-Supreme`,
      icon: BarChart3,
      status: 'completed',
      timestamp: '2025-01-08 14:00',
      details: 'Received quotations from 2 vendors'
    },
    {
      id: 4,
      title: 'Preferred Quote Selected',
      artifact: workOrder.selectedQuote?.id || `VQ-${workOrder.id}-Global`,
      icon: CheckCircle,
      status: 'completed',
      timestamp: '2025-01-08 15:30',
      details: `Selected ${workOrder.selectedQuote?.vendorName || 'Global Supplies Ltd.'} quotation`
    },
    {
      id: 5,
      title: 'Sent to Finance',
      artifact: workOrder.financeTicket || `FIN-${workOrder.id}`,
      icon: DollarSign,
      status: 'completed',
      timestamp: '2025-01-08 16:00',
      details: 'Submitted to finance for approval'
    },
    {
      id: 6,
      title: 'ERP Updated',
      artifact: workOrder.erpSyncId || `ERP-${workOrder.id}`,
      icon: Database,
      status: 'completed',
      timestamp: '2025-01-08 17:00',
      details: 'Purchase order synchronized with ERP system'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100'
      case 'in-progress':
        return 'text-blue-600 bg-blue-100'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Journey Map</h1>
        <p className="text-gray-600">Track the complete journey of work orders</p>
      </div>

      {/* Work Order Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Select Work Order to Trace</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedWO} onValueChange={setSelectedWO}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select work order" />
            </SelectTrigger>
            <SelectContent>
              {workOrders.map((wo) => (
                <SelectItem key={wo.id} value={wo.id}>
                  {wo.id} - {wo.status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Journey Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Journey Timeline for {selectedWO}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              const isLast = index === journeySteps.length - 1
              
              return (
                <div key={step.id} className="relative">
                  {/* Timeline Line */}
                  {!isLast && (
                    <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(step.status)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-medium text-gray-900">{step.title}</h3>
                        <Badge className={getStatusColor(step.status)}>
                          {step.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="font-medium">Artifact:</span>
                          <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                            {step.artifact}
                          </code>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="font-medium">Timestamp:</span>
                          <span>{step.timestamp}</span>
                        </div>
                        
                        <p className="text-sm text-gray-700">{step.details}</p>
                      </div>
                    </div>
                    
                    {/* Arrow */}
                    {!isLast && (
                      <ArrowRight className="h-5 w-5 text-gray-400 mt-3" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Artifact Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Artifact Traceability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-900">Work Order</span>
              </div>
              <code className="text-sm text-blue-700">{workOrder.id}</code>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-900">Vendor Quote</span>
              </div>
              <code className="text-sm text-green-700">
                {workOrder.selectedQuote?.id || `VQ-${workOrder.id}-Global`}
              </code>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-yellow-600" />
                <span className="font-medium text-yellow-900">Finance Ticket</span>
              </div>
              <code className="text-sm text-yellow-700">
                {workOrder.financeTicket || `FIN-${workOrder.id}`}
              </code>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-900">ERP Sync Log</span>
              </div>
              <code className="text-sm text-purple-700">
                {workOrder.erpSyncId || `ERP-${workOrder.id}`}
              </code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Message */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-green-900">Journey Complete!</h2>
              <p className="text-green-700">
                Work Order {workOrder.id} has been successfully processed through all stages.
                The purchase order has been created and synchronized with the ERP system.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
