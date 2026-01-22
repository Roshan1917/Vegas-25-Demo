"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Clock, X, Mail } from 'lucide-react'

interface Step6Props {
  onNext: () => void
}

export default function Step6ApprovalRouting({ onNext }: Step6Props) {
  const [approvalSent, setApprovalSent] = useState(false)
  
  const approvals = [
    { role: "Procurement Officer", status: "approved", name: "Sarah Johnson" },
    { role: "Finance Head", status: "approved", name: "Michael Chen" },
    { role: "Operations Manager", status: "pending", name: "David Kumar" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Approval Routing</h1>
        <p className="text-gray-600">Route for final approvals before processing</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Approval Workflow</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {approvals.map((approval, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  approval.status === 'approved' 
                    ? 'bg-green-50 border-green-200' 
                    : approval.status === 'pending'
                    ? 'bg-yellow-50 border-yellow-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    approval.status === 'approved' 
                      ? 'bg-green-100' 
                      : approval.status === 'pending'
                      ? 'bg-yellow-100'
                      : 'bg-red-100'
                  }`}>
                    {approval.status === 'approved' ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : approval.status === 'pending' ? (
                      <Clock className="h-4 w-4 text-yellow-600" />
                    ) : (
                      <X className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{approval.role}</div>
                    <div className="text-sm text-gray-600">{approval.name}</div>
                  </div>
                </div>
                <Badge 
                  variant={approval.status === 'approved' ? 'default' : 'secondary'}
                  className={
                    approval.status === 'approved' 
                      ? 'bg-green-100 text-green-800' 
                      : approval.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }
                >
                  {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                </Badge>
              </div>
            ))}
          </div>

          {approvalSent ? (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-800">
                  Approval request sent to Operations Manager at ops@trigent.com
                </span>
              </div>
            </div>
          ) : (
            <Button 
              onClick={() => setApprovalSent(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Request Approval
            </Button>
          )}

          {approvalSent && (
            <div className="pt-4">
              <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
                Complete Process
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
