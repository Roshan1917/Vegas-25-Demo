"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { useRouter } from "next/navigation"

export function ClientSelectionPage() {
  const router = useRouter()
  const [selectedClient, setSelectedClient] = useState<string>("client1")

  // Client data configuration
  const clientData = {
    client1: {
      name: "Acme Retail LLC",
      description: "Commercial Package Policy - California",
      policyNumber: "POL-789456",
      state: "California",
      industry: "Retail"
    },
    client2: {
      name: "TechCorp Industries Inc",
      description: "Commercial Package Policy - Texas",
      policyNumber: "TEC-456789",
      state: "Texas",
      industry: "Technology"
    }
  }

  const handleContinue = () => {
    // Store selected client in localStorage
    localStorage.setItem('selectedClient', selectedClient)
    // Navigate to upload page
    router.push('/upload-preview')
  }

  const handleBack = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={0} />

        <div className="flex-1">
          <ContentHeader />

          <main className="p-8 ml-4">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Select Client</h1>
                <p className="text-lg text-gray-600">
                  Choose a client to begin the policy audit process
                </p>
              </div>

              {/* Client Selection Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card 
                  className={`p-6 cursor-pointer transition-all ${
                    selectedClient === "client1" 
                      ? "border-blue-500 bg-blue-50 shadow-lg" 
                      : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                  }`}
                  onClick={() => setSelectedClient("client1")}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-5 h-5 rounded-full border-2 mt-1 ${
                      selectedClient === "client1" 
                        ? "border-blue-500 bg-blue-500" 
                        : "border-gray-300"
                    }`}></div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-xl mb-2">{clientData.client1.name}</h3>
                      <p className="text-gray-600 mb-3">{clientData.client1.description}</p>
                      <div className="space-y-1 text-sm text-gray-500">
                        <p><span className="font-medium">Policy Number:</span> {clientData.client1.policyNumber}</p>
                        <p><span className="font-medium">State:</span> {clientData.client1.state}</p>
                        <p><span className="font-medium">Industry:</span> {clientData.client1.industry}</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card 
                  className={`p-6 cursor-pointer transition-all ${
                    selectedClient === "client2" 
                      ? "border-blue-500 bg-blue-50 shadow-lg" 
                      : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                  }`}
                  onClick={() => setSelectedClient("client2")}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-5 h-5 rounded-full border-2 mt-1 ${
                      selectedClient === "client2" 
                        ? "border-blue-500 bg-blue-500" 
                        : "border-gray-300"
                    }`}></div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-xl mb-2">{clientData.client2.name}</h3>
                      <p className="text-gray-600 mb-3">{clientData.client2.description}</p>
                      <div className="space-y-1 text-sm text-gray-500">
                        <p><span className="font-medium">Policy Number:</span> {clientData.client2.policyNumber}</p>
                        <p><span className="font-medium">State:</span> {clientData.client2.state}</p>
                        <p><span className="font-medium">Industry:</span> {clientData.client2.industry}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between">
                <Button 
                  onClick={handleBack}
                  variant="outline"
                  size="lg"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleContinue}
                  size="lg"
                  className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
                >
                  Continue to Upload
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
