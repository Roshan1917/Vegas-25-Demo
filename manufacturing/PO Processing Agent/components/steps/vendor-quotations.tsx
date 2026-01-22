"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useWorkOrder } from "@/contexts/work-order-context"
import { CheckCircle, Clock, FileText, Eye } from 'lucide-react'

interface VendorQuotationsProps {
  onNext: () => void
}

// Vendor master data
const vendorMasterData = {
  'global-supplies': {
    name: 'Global Supplies Ltd.',
    email: 'sales@globalsupplies.com',
    responseRate: 95,
    avgResponseTime: '2-3 hours'
  },
  'supreme-industries': {
    name: 'Supreme Industries',
    email: 'procurement@supreme.com',
    responseRate: 88,
    avgResponseTime: '4-6 hours'
  },
  'tech-components': {
    name: 'Tech Components Inc.',
    email: 'quotes@techcomp.com',
    responseRate: 96,
    avgResponseTime: '1-2 hours'
  },
  'industrial-parts': {
    name: 'Industrial Parts Co.',
    email: 'sales@indparts.com',
    responseRate: 87,
    avgResponseTime: '6-8 hours'
  }
}

// Mock work orders for dropdown
const mockWorkOrders = [
  { id: 'WO-1001', itemName: 'Industrial Motor', status: 'active' },
  { id: 'WO-1002', itemName: 'Control Panel', status: 'completed' },
  { id: 'WO-1003', itemName: 'Conveyor Belt', status: 'active' },
]

export default function VendorQuotations({ onNext }: VendorQuotationsProps) {
  const { workOrder, updateWorkOrder, generateId } = useWorkOrder()
  const [selectedQuote, setSelectedQuote] = useState<string | null>(null)
  const [showComparison, setShowComparison] = useState(false)
  const [selectedWorkOrderFilter, setSelectedWorkOrderFilter] = useState(workOrder.id)

  // Generate quotations only for vendors who received emails
  const generateQuotationsForEmailedVendors = () => {
    if (!workOrder.emailsSent || workOrder.emailsSent.length === 0) {
      return []
    }

    return workOrder.emailsSent.map((vendorId, index) => {
      const vendor = vendorMasterData[vendorId as keyof typeof vendorMasterData]
      if (!vendor) return null

      // Simulate some vendors replying and some not
      const hasReplied = Math.random() > 0.3 // 70% chance of reply
      
      if (hasReplied) {
        // Generate realistic quotation data
        const basePrice = workOrder.unitPrice || 3500
        const variation = (Math.random() - 0.5) * 0.2 // ±10% variation
        const unitPrice = Math.round(basePrice * (1 + variation))
        const totalAmount = unitPrice * (workOrder.quantity || 500)
        const deliveryTime = 20 + Math.floor(Math.random() * 20) // 20-40 days
        
        return {
          id: `VQ-${workOrder.id}-${vendor.name.split(' ')[0]}`,
          vendorId,
          vendorName: vendor.name,
          vendorEmail: vendor.email,
          status: 'replied',
          totalAmount,
          deliveryTime,
          paymentTerms: ['Net 30 Days', 'Net 45 Days', 'Net 60 Days'][Math.floor(Math.random() * 3)],
          unitPrice,
          discount: Math.random() > 0.5 ? `${Math.floor(Math.random() * 5) + 1}%` : '0%',
          attachments: ['quotation.pdf', 'specifications.pdf'],
          responseTime: vendor.avgResponseTime,
          submittedAt: new Date(Date.now() - Math.random() * 86400000).toLocaleString()
        }
      } else {
        return {
          id: `VQ-${workOrder.id}-${vendor.name.split(' ')[0]}`,
          vendorId,
          vendorName: vendor.name,
          vendorEmail: vendor.email,
          status: 'not_replied',
          totalAmount: 0,
          deliveryTime: 0,
          paymentTerms: '',
          unitPrice: 0,
          discount: '',
          attachments: [],
          responseTime: vendor.avgResponseTime,
          submittedAt: null
        }
      }
    }).filter(Boolean)
  }

  const [quotations, setQuotations] = useState<any[]>([])

  useEffect(() => {
    // Generate quotations when component mounts or when emailsSent changes
    if (workOrder.emailsSent && workOrder.emailsSent.length > 0) {
      const generatedQuotations = generateQuotationsForEmailedVendors()
      setQuotations(generatedQuotations)
      updateWorkOrder({ quotations: generatedQuotations })
    }
  }, [workOrder.emailsSent])

  // Filter quotations based on selected work order
  const getQuotationsForWorkOrder = (woId: string) => {
    if (woId === workOrder.id) {
      return quotations
    }
    
    // Mock data for other work orders
    const mockQuotations = [
      {
        id: `VQ-${woId}-Global`,
        vendorName: 'Global Supplies Ltd.',
        status: 'replied',
        totalAmount: 1500000,
        deliveryTime: 25,
        submittedAt: new Date(Date.now() - 3600000).toLocaleString()
      },
      {
        id: `VQ-${woId}-Supreme`,
        vendorName: 'Supreme Industries',
        status: 'not_replied',
        totalAmount: 0,
        deliveryTime: 0,
        submittedAt: null
      }
    ]
    return mockQuotations
  }

  const currentQuotations = getQuotationsForWorkOrder(selectedWorkOrderFilter)
  const repliedQuotations = currentQuotations.filter(q => q.status === 'replied')

  const handleSelectQuote = (quoteId: string) => {
    setSelectedQuote(quoteId)
    const quote = currentQuotations.find(q => q.id === quoteId)
    updateWorkOrder({ selectedQuote: quote })
  }

  const handleConfirmQuote = () => {
    onNext()
  }

  // Show message if no vendors were emailed
  if (!workOrder.emailsSent || workOrder.emailsSent.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Quotations & Comparison</h1>
          <p className="text-gray-600">Review and compare vendor quotations</p>
        </div>
        
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Vendors Selected</h3>
            <p className="text-gray-600">
              Please go back to the Vendor Communication step and select vendors to send quotation requests.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Quotations & Comparison</h1>
        <p className="text-gray-600">Review and compare vendor quotations</p>
        <div className="mt-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Work Order: {selectedWorkOrderFilter}
          </span>
        </div>
      </div>

      {/* Work Order Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Work Order</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Select value={selectedWorkOrderFilter} onValueChange={setSelectedWorkOrderFilter}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select work order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={workOrder.id}>
                  {workOrder.id} - {workOrder.itemName} (Current)
                </SelectItem>
                {mockWorkOrders.map((wo) => (
                  <SelectItem key={wo.id} value={wo.id}>
                    {wo.id} - {wo.itemName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-600">
              Showing quotations for: <span className="font-medium">{selectedWorkOrderFilter}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Summary */}
      {selectedWorkOrderFilter === workOrder.id && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Quotation Request Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-blue-700 font-medium">Vendors Contacted:</span>
                <div className="mt-1">
                  {workOrder.emailsSent.map((vendorId) => {
                    const vendor = vendorMasterData[vendorId as keyof typeof vendorMasterData]
                    return (
                      <div key={vendorId} className="text-blue-800">
                        • {vendor?.name}
                      </div>
                    )
                  })}
                </div>
              </div>
              <div>
                <span className="text-blue-700 font-medium">Total Contacted:</span>
                <div className="text-2xl font-bold text-blue-800">{workOrder.emailsSent.length}</div>
              </div>
              <div>
                <span className="text-blue-700 font-medium">Responses Received:</span>
                <div className="text-2xl font-bold text-green-600">{repliedQuotations.length}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quotation Status Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        {currentQuotations.map((quote) => (
          <Card key={quote.id} className={`transition-all ${selectedQuote === quote.id ? 'ring-2 ring-blue-500' : ''}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{quote.vendorName}</CardTitle>
                  <div className="text-sm text-gray-600 mt-1">
                    Quote ID: {quote.id}
                  </div>
                  {quote.vendorEmail && (
                    <div className="text-xs text-gray-500 mt-1">
                      {quote.vendorEmail}
                    </div>
                  )}
                </div>
                <Badge className={quote.status === 'replied' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                  {quote.status === 'replied' ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Replied
                    </>
                  ) : (
                    <>
                      <Clock className="h-3 w-3 mr-1" />
                      Not Replied
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {quote.status === 'replied' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium">Total Amount:</span>
                      <div className="text-lg font-bold text-green-600">₹{quote.totalAmount.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="font-medium">Delivery:</span>
                      <div>{quote.deliveryTime} days</div>
                    </div>
                    <div>
                      <span className="font-medium">Unit Price:</span>
                      <div>₹{quote.unitPrice}</div>
                    </div>
                    <div>
                      <span className="font-medium">Payment:</span>
                      <div>{quote.paymentTerms}</div>
                    </div>
                  </div>
                  
                  {quote.discount && quote.discount !== '0%' && (
                    <div className="bg-green-50 p-2 rounded text-sm">
                      <span className="font-medium text-green-800">Discount: {quote.discount}</span>
                    </div>
                  )}

                  <div className="text-xs text-gray-500">
                    <div>Response Time: {quote.responseTime}</div>
                    <div>Submitted: {quote.submittedAt}</div>
                  </div>

                  <div>
                    <div className="font-medium text-sm mb-2">Attachments:</div>
                    {quote.attachments.map((attachment: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-blue-600">
                        <FileText className="h-4 w-4" />
                        {attachment}
                        <Eye className="h-4 w-4 cursor-pointer" />
                      </div>
                    ))}
                  </div>

                  {selectedWorkOrderFilter === workOrder.id && (
                    <Button
                      onClick={() => handleSelectQuote(quote.id)}
                      variant={selectedQuote === quote.id ? "default" : "outline"}
                      className="w-full"
                    >
                      {selectedQuote === quote.id ? 'Selected' : 'Select Quote'}
                    </Button>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Clock className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Waiting for quotation response</p>
                  <div className="text-xs mt-2">
                    Expected response time: {quote.responseTime}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparison View */}
      {repliedQuotations.length >= 2 && selectedWorkOrderFilter === workOrder.id && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Side-by-Side Comparison</CardTitle>
              <Button
                onClick={() => setShowComparison(!showComparison)}
                variant="outline"
              >
                {showComparison ? 'Hide' : 'Show'} Comparison
              </Button>
            </div>
          </CardHeader>
          {showComparison && (
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium">Criteria</th>
                      {repliedQuotations.map((quote) => (
                        <th key={quote.id} className="text-left p-3 font-medium">{quote.vendorName}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Total Amount</td>
                      {repliedQuotations.map((quote) => (
                        <td key={quote.id} className="p-3">
                          <span className={`font-bold ${quote.totalAmount === Math.min(...repliedQuotations.map(q => q.totalAmount)) ? 'text-green-600' : ''}`}>
                            ₹{quote.totalAmount.toLocaleString()}
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Delivery Time</td>
                      {repliedQuotations.map((quote) => (
                        <td key={quote.id} className="p-3">
                          <span className={`${quote.deliveryTime === Math.min(...repliedQuotations.map(q => q.deliveryTime)) ? 'text-green-600 font-bold' : ''}`}>
                            {quote.deliveryTime} days
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Payment Terms</td>
                      {repliedQuotations.map((quote) => (
                        <td key={quote.id} className="p-3">{quote.paymentTerms}</td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-3 font-medium">Unit Price</td>
                      {repliedQuotations.map((quote) => (
                        <td key={quote.id} className="p-3">₹{quote.unitPrice}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Response Time</td>
                      {repliedQuotations.map((quote) => (
                        <td key={quote.id} className="p-3">{quote.responseTime}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          )}
        </Card>
      )}

      {selectedQuote && selectedWorkOrderFilter === workOrder.id && (
        <div className="flex justify-end">
          <Button 
            onClick={handleConfirmQuote}
            className="bg-green-600 hover:bg-green-700 px-8"
          >
            Confirm Preferred Quote & Continue
          </Button>
        </div>
      )}

      {selectedWorkOrderFilter !== workOrder.id && (
        <div className="text-center py-8">
          <p className="text-gray-600">
            You can only select quotes for the current work order ({workOrder.id}) to proceed.
          </p>
        </div>
      )}
    </div>
  )
}
