"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail } from 'lucide-react'

interface Step3Props {
  onNext: () => void
}

export default function Step3ReadMail({ onNext }: Step3Props) {
  const [showEmail, setShowEmail] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Read Mail</h1>
        <p className="text-gray-600">Fetch recent emails from the vendor using AI lookup</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vendor Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Mail className="h-5 w-5 text-blue-600" />
              <span className="font-medium">Vendor Name:</span>
              <span>Global Supplies Ltd.</span>
            </div>
            <p className="text-sm text-gray-600 italic">
              Recent email from this vendor will be fetched using AI lookup...
            </p>
          </div>
          
          <Button 
            onClick={() => setShowEmail(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Fetch Email using AI
          </Button>
        </CardContent>
      </Card>

      {showEmail && (
        <Card>
          <CardHeader>
            <CardTitle>Email Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
              <div className="space-y-3">
                <div>
                  <span className="font-medium text-sm">Subject:</span>
                  <span className="text-sm ml-2">Quote for Industrial Motors and Control Panels</span>
                </div>
                
                <div className="border-t pt-3">
                  <div className="text-sm space-y-2">
                    <p>Dear Procurement Team,</p>
                    
                    <p>Please find attached the quotation for 500 units of Industrial Motor (X-123) and 200 Control Panels (Y-456). We expect to deliver all items by 30th August 2025. Our standard payment term is Net 60 days.</p>
                    
                    <p>Do let us know if you need any further details.</p>
                    
                    <p>Best Regards,<br />
                    Ankit Mehra<br />
                    Global Supplies Ltd.<br />
                    sales@globalsupplies.com</p>
                  </div>
                </div>
              </div>
            </div>

            <Button onClick={onNext} className="bg-green-600 hover:bg-green-700 mt-4">
              Continue to Next Step
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
