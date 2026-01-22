"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useWorkOrder } from "@/contexts/work-order-context"
import { CheckCircle, X, Clock, Database, FileText, Eye } from 'lucide-react'

interface ERPSyncProps {
  onNext: () => void
}

export default function ERPSync({ onNext }: ERPSyncProps) {
  const { workOrder, updateWorkOrder, generateId } = useWorkOrder()
  const [syncProgress, setSyncProgress] = useState(0)
  const [syncStatus, setSyncStatus] = useState<'pending' | 'in-progress' | 'complete'>('pending')

  // Mock finance approval and ERP sync data
  const financeItems = [
    {
      id: workOrder.financeTicket || generateId('FIN'),
      workOrderId: workOrder.id,
      status: 'approved',
      approver: 'Sarah Johnson',
      approvedAmount: workOrder.selectedQuote?.totalAmount || 0,
      approvalDate: new Date().toLocaleDateString(),
      notes: 'Approved within budget limits'
    }
  ]

  const erpLogs = [
    {
      timestamp: new Date().toLocaleString(),
      action: 'Purchase Order Created',
      status: 'success',
      details: `PO-${workOrder.id} created in ERP system`
    },
    {
      timestamp: new Date(Date.now() - 300000).toLocaleString(),
      action: 'Vendor Master Updated',
      status: 'success',
      details: `Vendor ${workOrder.selectedQuote?.vendorName} details synchronized`
    },
    {
      timestamp: new Date(Date.now() - 600000).toLocaleString(),
      action: 'Budget Allocation',
      status: 'success',
      details: `Budget allocated from ${workOrder.category} department`
    },
    {
      timestamp: new Date(Date.now() - 900000).toLocaleString(),
      action: 'Approval Workflow',
      status: 'success',
      details: 'Finance approval recorded in system'
    }
  ]

  useEffect(() => {
    if (!workOrder.erpSyncId) {
      updateWorkOrder({ erpSyncId: generateId('ERP') })
    }
  }, [])

  const handleStartSync = () => {
    setSyncStatus('in-progress')
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setSyncStatus('complete')
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800"><X className="h-3 w-3 mr-1" />Rejected</Badge>
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ERP Sync</h1>
        <p className="text-gray-600">Synchronize approved items with ERP system</p>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            Work Order: {workOrder.id}
          </span>
          {workOrder.erpSyncId && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
              ERP Sync: {workOrder.erpSyncId}
            </span>
          )}
        </div>
      </div>

      {/* Finance Approval Status */}
      <Card>
        <CardHeader>
          <CardTitle>Finance Approval Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {financeItems.map((item) => (
              <div key={item.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-medium">Finance Ticket: {item.id}</h3>
                    <p className="text-sm text-gray-600">Work Order: {item.workOrderId}</p>
                  </div>
                  {getStatusBadge(item.status)}
                </div>
                
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Approver:</span>
                    <div className="font-medium">{item.approver}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Approved Amount:</span>
                    <div className="font-medium text-green-600">₹{item.approvedAmount.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Approval Date:</span>
                    <div className="font-medium">{item.approvalDate}</div>
                  </div>
                </div>
                
                {item.notes && (
                  <div className="mt-3 p-3 bg-green-50 rounded text-sm">
                    <span className="font-medium text-green-800">Notes: </span>
                    <span className="text-green-700">{item.notes}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ERP Sync Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            ERP Synchronization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {syncStatus === 'pending' && (
            <div className="text-center py-8">
              <Database className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Sync</h3>
              <p className="text-gray-600 mb-4">
                All approved items are ready to be synchronized with the ERP system
              </p>
              <Button 
                onClick={handleStartSync}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Start ERP Sync
              </Button>
            </div>
          )}

          {syncStatus === 'in-progress' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Synchronizing...</h3>
                <p className="text-gray-600 mb-4">Please wait while we sync your data with the ERP system</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sync Progress</span>
                  <span>{syncProgress}%</span>
                </div>
                <Progress value={syncProgress} className="h-2" />
              </div>
            </div>
          )}

          {syncStatus === 'complete' && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Sync Complete!</h3>
                <p className="text-gray-600">All data has been successfully synchronized with the ERP system</p>
              </div>

              {/* Purchase Order Preview */}
              <div className="border rounded-lg p-4 bg-blue-50">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-blue-900">Purchase Order Generated</h4>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View PDF
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-700">PO Number:</span>
                    <div className="font-medium">PO-{workOrder.id}</div>
                  </div>
                  <div>
                    <span className="text-blue-700">ERP Reference:</span>
                    <div className="font-medium">{workOrder.erpSyncId}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ERP Log Table */}
      {syncStatus === 'complete' && (
        <Card>
          <CardHeader>
            <CardTitle>ERP Sync Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {erpLogs.map((log, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{log.action}</span>
                      <span className="text-xs text-gray-500">{log.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600">{log.details}</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-600 mt-1" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {syncStatus === 'complete' && (
        <div className="flex justify-end">
          <Button 
            onClick={onNext}
            className="bg-green-600 hover:bg-green-700 px-8"
          >
            View Journey Map
          </Button>
        </div>
      )}
    </div>
  )
}
