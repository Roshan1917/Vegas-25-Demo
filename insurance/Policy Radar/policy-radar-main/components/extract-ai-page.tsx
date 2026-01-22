"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { FileText, Pencil } from "lucide-react"
import { useRouter } from "next/navigation"

export function ExtractAIPage() {
  const router = useRouter()
  const [selectedDocument, setSelectedDocument] = useState<string | null>('Policy_Package.pdf')
  const [extractedEntities, setExtractedEntities] = useState<any[]>([])
  const [editingEntity, setEditingEntity] = useState<{index: number, field: string} | null>(null)
  const [editValue, setEditValue] = useState<string>('')
  const [policyData, setPolicyData] = useState({
    form_number: "CG 00 01 04 13",
    named_insured: "Acme Retail LLC (DBA: Acme Market)",
    effective_date: "September 1, 2024",
    property_deductible: 1000
  })
  const [endorsementData, setEndorsementData] = useState({
    endorsements: ["CG 20 10 12 19"],
    named_insured: "Acme Market (DBA only)",
    effective_date: "August 15, 2024"
  })
  const [sovData, setSovData] = useState({
    uniform_deductible: 2500
  })
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractionComplete, setExtractionComplete] = useState(true)

  // Initialize with Policy Package document entities by default
  useEffect(() => {
    if (selectedDocument === 'Policy_Package.pdf') {
      setExtractedEntities([
        { field: 'Policy Number', value: 'POL-789456', editable: false },
        { field: 'Named Insured', value: policyData.named_insured, editable: true, dataKey: 'named_insured' },
        { field: 'Policy Period', value: 'September 1, 2024 to September 1, 2025', editable: false },
        { field: 'Form Number', value: policyData.form_number, editable: true, dataKey: 'form_number' },
        { field: 'Edition Date', value: 'April 2013', editable: false },
        { field: 'Deductible per Declaration', value: `$${policyData.property_deductible.toLocaleString()}`, editable: true, dataKey: 'property_deductible' }
      ])
    }
  }, [selectedDocument, policyData])

  const handleLeave = () => {
    router.push("/")
  }

  const handleStepClick = (step: number) => {
    switch (step) {
      case 1:
        // Already on this step
        break
      case 2:
        router.push("/audit-results")
        break
      case 3:
        router.push("/finding-detail")
        break
      case 4:
        router.push("/report-export")
        break
    }
  }

  const handleDocumentClick = (documentName: string) => {
    setSelectedDocument(documentName)
    
    // Set extracted entities based on document
    switch (documentName) {
      case 'Policy_Package.pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456', editable: false },
          { field: 'Named Insured', value: policyData.named_insured, editable: true, dataKey: 'named_insured' },
          { field: 'Policy Period', value: 'September 1, 2024 to September 1, 2025', editable: false },
          { field: 'Form Number', value: policyData.form_number, editable: true, dataKey: 'form_number' },
          { field: 'Edition Date', value: 'April 2013', editable: false },
          { field: 'Deductible per Declaration', value: `$${policyData.property_deductible.toLocaleString()}`, editable: true, dataKey: 'property_deductible' }
        ])
        break
      case 'Endorsements.pdf':
        setExtractedEntities([
          { field: 'The Named Insured', value: endorsementData.named_insured, editable: true, dataKey: 'named_insured' },
          { field: 'Effective Date', value: endorsementData.effective_date, editable: true, dataKey: 'effective_date' },
          { field: 'Endorsement Number', value: 'CG 20 10 12 19', editable: false }
        ])
        break
      case 'SOV_Locations.pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456', editable: false },
          { field: 'Insured', value: 'Acme Market', editable: false },
          { field: 'Effective Date', value: 'September 1, 2024', editable: false },
          { field: 'Expiration Date', value: 'September 1, 2025', editable: false },
          { field: 'TOTAL INSURED VALUES', value: '$5,500,000', editable: false },
          { field: 'UNIFORM DEDUCTIBLE', value: `$${sovData.uniform_deductible.toLocaleString()}`, editable: true, dataKey: 'uniform_deductible' }
        ])
        break
      case 'LossRuns_3yr.pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456', editable: false },
          { field: 'Insured', value: 'Acme Market', editable: false },
          { field: 'Report Period', value: 'January 1, 2022 - December 31, 2024', editable: false },
          { field: 'Report Date', value: 'January 15, 2025', editable: false },
          { field: 'Total Claims', value: '3', editable: false },
          { field: 'Total Incurred', value: '$45,750', editable: false },
          { field: 'Total Paid', value: '$38,250', editable: false },
          { field: 'Outstanding Reserves', value: '$7,500', editable: false }
        ])
        break
      default:
        setExtractedEntities([])
    }
  }

  const handleEditEntity = (index: number, field: string, currentValue: string) => {
    setEditingEntity({ index, field })
    setEditValue(currentValue)
  }

  const handleSaveEdit = async () => {
    if (!editingEntity) return

    const { index, field } = editingEntity
    const newValue = editValue.trim()

    // Update the extracted entities display
    const updatedEntities = [...extractedEntities]
    updatedEntities[index] = { ...updatedEntities[index], value: newValue }
    setExtractedEntities(updatedEntities)

    // Update the corresponding data state
    const dataKey = updatedEntities[index].dataKey
    if (dataKey) {
      if (selectedDocument === 'Policy_Package.pdf') {
        const updatedPolicyData = { ...policyData }
        if (dataKey === 'property_deductible') {
          updatedPolicyData.property_deductible = parseInt(newValue.replace(/[$,]/g, '')) || 0
        } else if (dataKey === 'form_number') {
          updatedPolicyData.form_number = newValue
        } else if (dataKey === 'named_insured') {
          updatedPolicyData.named_insured = newValue
        } else if (dataKey === 'effective_date') {
          updatedPolicyData.effective_date = newValue
        }
        setPolicyData(updatedPolicyData)
      } else if (selectedDocument === 'Endorsements.pdf') {
        const updatedEndorsementData = { ...endorsementData }
        if (dataKey === 'named_insured') {
          updatedEndorsementData.named_insured = newValue
        } else if (dataKey === 'effective_date') {
          updatedEndorsementData.effective_date = newValue
        }
        setEndorsementData(updatedEndorsementData)
      } else if (selectedDocument === 'SOV_Locations.pdf') {
        const updatedSovData = { ...sovData }
        if (dataKey === 'uniform_deductible') {
          updatedSovData.uniform_deductible = parseInt(newValue.replace(/[$,]/g, '')) || 0
        }
        setSovData(updatedSovData)
      }
    }

    // Run compliance check with updated data
    await runComplianceCheck()

    setEditingEntity(null)
    setEditValue('')
  }

  const handleCancelEdit = () => {
    setEditingEntity(null)
    setEditValue('')
  }

  const runComplianceCheck = async () => {
    try {
      const response = await fetch('/api/compliance-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          policy_data: policyData,
          endorsement_data: endorsementData,
          sov_data: sovData
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        // Store updated compliance results
        localStorage.setItem('complianceCheckResults', JSON.stringify(data))
        console.log('Compliance check updated:', data)
        
        // Compliance check completed
        console.log('Compliance check completed')
      }
    } catch (error) {
      console.error('Error running compliance check:', error)
    }
  }

  // No extraction needed - this page shows results from upload-preview

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationStepper currentStep={1} onStepClick={handleStepClick} />
      <ContentHeader 
        title="Document Analysis" 
        description="Review extracted documents and analyze policy information"
        onLeave={handleLeave}
      />
      
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <main className="space-y-8">
          {/* Extraction Loader */}
          {isExtracting && (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h2 className="text-xl font-semibold mb-2">Extracting Documents...</h2>
              <p className="text-gray-600">Processing your uploaded documents and extracting key information</p>
            </Card>
          )}

          {/* Document Cards Section - 5 Horizontal Cards */}
          {extractionComplete && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Extracted Documents</h3>
              <div className="grid grid-cols-4 gap-4">
              {/* Policy Package Card */}
              <Card 
                className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                  selectedDocument === 'Policy_Package.pdf' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'hover:border-blue-300'
                }`}
                onClick={() => handleDocumentClick('Policy_Package.pdf')}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-bold text-lg">P</span>
                  </div>
                  <h4 className="font-semibold text-sm">Policy Package</h4>
                  <p className="text-xs text-gray-500 mt-1">Main Policy Document</p>
                </div>
              </Card>

              {/* Endorsements Card */}
              <Card 
                className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                  selectedDocument === 'Endorsements.pdf' 
                    ? 'border-green-500 bg-green-50' 
                    : 'hover:border-green-300'
                }`}
                onClick={() => handleDocumentClick('Endorsements.pdf')}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600 font-bold text-lg">E</span>
                  </div>
                  <h4 className="font-semibold text-sm">Endorsements</h4>
                  <p className="text-xs text-gray-500 mt-1">Additional Coverage</p>
                </div>
              </Card>

              {/* Loss Runs Card */}
              <Card 
                className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                  selectedDocument === 'LossRuns_3yr.pdf' 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'hover:border-purple-300'
                }`}
                onClick={() => handleDocumentClick('LossRuns_3yr.pdf')}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-purple-600 font-bold text-lg">L</span>
                  </div>
                  <h4 className="font-semibold text-sm">Loss Runs</h4>
                  <p className="text-xs text-gray-500 mt-1">Claims History</p>
                </div>
              </Card>

              {/* SOV Locations Card */}
              <Card 
                className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                  selectedDocument === 'SOV_Locations.pdf' 
                    ? 'border-orange-500 bg-orange-50' 
                    : 'hover:border-orange-300'
                }`}
                onClick={() => handleDocumentClick('SOV_Locations.pdf')}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-orange-600 font-bold text-lg">S</span>
                  </div>
                  <h4 className="font-semibold text-sm">SOV Locations</h4>
                  <p className="text-xs text-gray-500 mt-1">Schedule of Values</p>
                </div>
              </Card>
            </div>
          )}

          {/* Document Viewer and Extracted Entities Layout - 85% + 15% */}
          {selectedDocument && (
            <div className="flex gap-4 h-[800px]">
              {/* Document Viewer - 85% */}
              <div className="flex-1 min-w-0" style={{width: '85%'}}>
                <Card className="p-6 h-full">
                  <h3 className="text-lg font-semibold mb-4">Document Viewer</h3>
                  <div className="h-[calc(100%-3rem)]">
                    <iframe
                      src={`/docs/${selectedDocument}`}
                      className="w-full h-full border rounded"
                      title={selectedDocument}
                    />
                  </div>
                </Card>
              </div>

              {/* Extracted Entities - 15% */}
              <div className="w-48 flex-shrink-0" style={{width: '15%'}}>
                <Card className="p-4 h-full">
                  <h3 className="text-lg font-semibold mb-4">Extracted Entities</h3>
                  <div className="h-[calc(100%-3rem)] overflow-y-auto">
                    {extractedEntities.length > 0 ? (
                      <div className="space-y-3">
                        {extractedEntities.map((entity, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded-lg border">
                            <div className="text-sm font-medium text-gray-700 mb-1">{entity.field}</div>
                            <div className="text-sm text-gray-900">{entity.value}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <FileText className="w-4 h-4 text-gray-400" />
                          </div>
                          <p className="text-xs text-gray-600 font-medium">No entities extracted</p>
                          <p className="text-xs text-gray-500 mt-1">Select a document to view extracted information</p>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* No Document Selected Message */}
          {!selectedDocument && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Select a Document</h3>
              <p className="text-gray-500">Click on any document card above to view the PDF and extracted entities</p>
            </div>
          )}

          {/* Continue Button */}
          {extractionComplete && (
            <div className="flex justify-end">
              <Button 
                onClick={() => router.push("/comparison")} 
                size="lg" 
                className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
              >
                Continue
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
