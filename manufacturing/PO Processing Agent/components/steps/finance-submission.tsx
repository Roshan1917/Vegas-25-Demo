"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useWorkOrder } from "@/contexts/work-order-context"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from 'lucide-react'

interface FinanceSubmissionProps {
  onNext: () => void
}

export default function FinanceSubmission({ onNext }: FinanceSubmissionProps) {
  const { workOrder, updateWorkOrder, generateId } = useWorkOrder()
  const [financeApprover, setFinanceApprover] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    const financeTicketId = generateId('FIN')
    updateWorkOrder({ 
      financeTicket: financeTicketId 
    })
    setSubmitted(true)
  }

  const handleContinue = () => {
    onNext()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Finance Submission</h1>
        <p className="text-gray-600">Submit selected quotation for finance approval</p>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Work Order: {workOrder.id}
          </span>
          {workOrder.selectedQuote && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Quote: {workOrder.selectedQuote.id}
            </span>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle>Submission Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Work Order Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Item:</span>
                  <span className="font-medium">{workOrder.itemName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Code:</span>
                  <span className="font-medium">{workOrder.itemCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium">{workOrder.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{workOrder.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget:</span>
                  <span className="font-medium">₹{workOrder.budget?.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {workOrder.selectedQuote && (
              <div className="border-t pt-4">
                <h3 className="font-medium text-gray-900 mb-3">Selected Vendor Quote</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vendor:</span>
                    <span className="font-medium">{workOrder.selectedQuote.vendorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quote ID:</span>
                    <span className="font-medium">{workOrder.selectedQuote.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Amount:</span>
                    <span className="font-bold text-green-600">₹{workOrder.selectedQuote.totalAmount?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Time:</span>
                    <span className="font-medium">{workOrder.selectedQuote.deliveryTime} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Terms:</span>
                    <span className="font-medium">{workOrder.selectedQuote.paymentTerms}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="border-t pt-4">
              <h3 className="font-medium text-gray-900 mb-3">Budget Analysis</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Approved Budget:</span>
                  <span>₹{workOrder.budget?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quote Amount:</span>
                  <span>₹{workOrder.selectedQuote?.totalAmount?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-gray-600">Variance:</span>
                  <span className={workOrder.selectedQuote && workOrder.budget && workOrder.selectedQuote.totalAmount <= workOrder.budget ? 'text-green-600' : 'text-red-600'}>
                    {workOrder.selectedQuote && workOrder.budget ? 
                      `₹${Math.abs(workOrder.budget - workOrder.selectedQuote.totalAmount).toLocaleString()} ${workOrder.selectedQuote.totalAmount <= workOrder.budget ? 'Under' : 'Over'}` 
                      : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Finance Submission Form */}
        <Card>
          <CardHeader>
            <CardTitle>Finance Approval Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!submitted ? (
              <>
                <div>
                  <Label htmlFor="financeApprover">Tag Finance Approver *</Label>
                  <Select value={financeApprover} onValueChange={setFinanceApprover}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select finance approver" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah.johnson">Sarah Johnson - CFO</SelectItem>
                      <SelectItem value="michael.chen">Michael Chen - Finance Head</SelectItem>
                      <SelectItem value="priya.sharma">Priya Sharma - Finance Manager</SelectItem>
                      <SelectItem value="rajesh.kumar">Rajesh Kumar - Accounts Head</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="notes">Notes for Finance</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any additional notes or justification for this purchase..."
                    rows={4}
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Submission Includes:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Complete work order details</li>
                    <li>• Selected vendor quotation</li>
                    <li>• Budget comparison analysis</li>
                    <li>• Email communication history</li>
                    <li>• Vendor performance metrics</li>
                  </ul>
                </div>

                <Button 
                  onClick={handleSubmit}
                  disabled={!financeApprover}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Submit to Finance
                </Button>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Submitted Successfully!</h3>
                <p className="text-gray-600 mb-4">
                  Finance ticket created: <span className="font-medium">{workOrder.financeTicket}</span>
                </p>
                <div className="bg-green-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-green-700">
                    Your request has been sent to {financeApprover.replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase())} for approval.
                    You will receive an email notification once the decision is made.
                  </p>
                </div>
                <Button 
                  onClick={handleContinue}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Continue to ERP Sync
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
