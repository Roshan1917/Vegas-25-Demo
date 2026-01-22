"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { FileText, Upload, Plus, X, Play, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import { PDFPreviewModal } from "@/components/pdf-preview-modal"
import { PDFViewerModal } from "@/components/pdf-viewer-modal"


export function UploadPreviewPage() {
  const router = useRouter()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractionComplete, setExtractionComplete] = useState(true)
  const [documentProgress, setDocumentProgress] = useState<{ [key: string]: number }>({})
  const [previewFile, setPreviewFile] = useState<{ name: string; path: string; type: string } | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<string | null>('Policy_Package .pdf')
  const [extractedEntities, setExtractedEntities] = useState<any[]>([])
  const [pdfModal, setPdfModal] = useState({
    isOpen: false,
    pdfPath: '',
    title: ''
  })

  // Initialize with Policy Package document entities by default
  useEffect(() => {
    if (selectedDocument === 'Policy_Package .pdf') {
      setExtractedEntities([
        { field: 'Policy Number', value: 'POL-789456' },
        { field: 'Named Insured', value: 'Acme Retail LLC (DBA: Acme Market)' },
        { field: 'Policy Period', value: 'September 1, 2024 to September 1, 2025' },
        { field: 'Effective Date', value: '12:01 AM Standard Time' },
        { field: 'Expiration Date', value: '12:01 AM Standard Time' },
        { field: 'Premium', value: '$45,000.00' },
        { field: 'Form Number', value: 'CG 00 01 04 13' }
      ])
    }
  }, [selectedDocument])


  const handleLeave = () => {
    router.push("/")
  }

  const handleStay = () => {
    setShowConfirmDialog(false)
  }

  const handleNext = () => {
    router.push("/audit-results")
  }

  const handleBack = () => {
    router.push("/upload-preview")
  }

  const handleHomeClick = () => {
    router.push("/")
  }

  const handleDocumentClick = (documentName: string) => {
    setSelectedDocument(documentName)
    
    // Set PDF modal to show the document
    const pdfPath = `/docs/${documentName}`
    setPdfModal({
      isOpen: true,
      pdfPath,
      title: documentName
    })
    
    // Set extracted entities based on document
    switch (documentName) {
      case 'Policy_Package .pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456' },
          { field: 'Named Insured', value: 'Acme Retail LLC (DBA: Acme Market)' },
          { field: 'Policy Period', value: 'September 1, 2024 to September 1, 2025' },
          { field: 'Effective Date', value: '12:01 AM Standard Time' },
          { field: 'Expiration Date', value: '12:01 AM Standard Time' },
          { field: 'Premium', value: '$45,000.00' },
          { field: 'Form Number', value: 'CG 00 01 04 13' }
        ])
        break
      case 'Endorsements.pdf':
        setExtractedEntities([
          { field: 'The Named Insured', value: 'Acme Market (DBA only)' },
          { field: 'Effective Date', value: 'August 15, 2024' },
          { field: 'Endorsement Number', value: 'CG 20 10 12 19' }
        ])
        break
      case 'SOV_Locations.pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456' },
          { field: 'Insured', value: 'Acme Market' },
          { field: 'Effective Date', value: 'September 1, 2024' },
          { field: 'Expiration Date', value: 'September 1, 2025' },
          { field: 'TOTAL INSURED VALUES', value: '$5,500,000' },
          { field: 'UNIFORM DEDUCTIBLE', value: '$2,500' }
        ])
        break
      case 'LossRuns_3yr.pdf':
        setExtractedEntities([
          { field: 'Policy Number', value: 'POL-789456' },
          { field: 'Insured', value: 'Acme Market' },
          { field: 'Report Period', value: 'January 1, 2022 - December 31, 2024' },
          { field: 'Report Date', value: 'January 15, 2025' },
          { field: 'CLAIM SUMMARY', value: '' },
          { field: 'Total Claims', value: '3' },
          { field: 'Total Incurred', value: '$45,750' },
          { field: 'Total Paid', value: '$38,250' },
          { field: 'Outstanding Reserves', value: '$7,500' }
        ])
        break
      default:
        setExtractedEntities([])
    }
  }

  const closePDF = () => {
    setPdfModal({
      isOpen: false,
      pdfPath: '',
      title: ''
    })
  }

  const uploadedFiles = [
    {
      name: "Policy_Package.pdf",
      pages: 84,
      content: "Commercial General Liability Coverage Form with declarations, terms, and conditions..."
    },
    {
      name: "Endorsements.pdf", 
      pages: 12,
      content: "Additional insured endorsements and policy modifications..."
    }
  ]

  const forms = [
    { code: "CG 00 01 04 13", name: "Commercial General Liability Coverage Form", edition: "April 2013", source: "Policy Package" },
    { code: "CG 20 10 12 19", name: "Additional Insured—Owners, Lessees or Contractors", edition: "December 2019", source: "Endorsements" },
    { code: "CP 00 10 10 12", name: "Building and Personal Property Coverage Form", edition: "October 2012", source: "Property Forms" },
    { code: "CP 10 30 10 12", name: "Business Income and Extra Expense Coverage Form", edition: "October 2012", source: "Property Forms" }
  ]

  const entities = [
    { field: "Named Insured", value: "Acme Retail LLC (DBA: Acme Market)", source: "Policy_Package.pdf p.1" },
    { field: "Policy #", value: "POL-789456", source: "Policy_Package.pdf p.1" },
    { field: "Term", value: "09/01/2024 - 09/01/2025", source: "Policy_Package.pdf p.1" },
    { field: "GL Limits", value: "$1,000,000 / $2,000,000", source: "Endorsements.pdf p.3" },
    { field: "Property TIV", value: "$3,100,000", source: "SOV_Locations.pdf" },
    { field: "Property Deductible", value: "$1,000", source: "Form_Index.pdf p.2" }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={1} />

        <main className="flex-1 ml-4">
          <ContentHeader />

          <div className="p-8">
            <div className="max-w-6xl space-y-6">
              {/* Upload Section */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Upload Documents</h2>
                <div 
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragOver(true)
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setIsDragOver(false)
                    // Handle file drop
                  }}
                >
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Drag and drop files here, or click to browse</p>
                  <p className="text-sm text-gray-500">Supported formats: PDF, DOC, DOCX</p>
                </div>
              </Card>

              {/* Main Content Layout - Split View */}
              <div className="flex gap-6 h-[600px]">
                {/* Left Side - Document Cards */}
                <div className="w-1/3 space-y-4">
                  <div className="bg-white rounded-lg border p-4">
                    <h2 className="text-lg font-semibold mb-4 text-gray-900">Document & Evidence Extraction</h2>
                    <p className="text-sm text-gray-600 mb-4">AI-powered document processing and entity extraction</p>
                    <p className="text-xs text-gray-500">Source: Manual intake</p>
                  </div>

                  {/* Document Cards */}
                  <div className="space-y-3">
                    {/* Policy Package Card */}
                    <Card 
                      className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                        selectedDocument === 'Policy_Package .pdf' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'hover:border-blue-300'
                      }`}
                      onClick={() => handleDocumentClick('Policy_Package .pdf')}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                          <span className="text-blue-600 font-bold">P</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm text-gray-900">Policy Package</h3>
                          <p className="text-xs text-gray-600">Policy_Package .pdf</p>
                        </div>
                        <div className="text-xs text-blue-600 font-medium">Click to view</div>
                      </div>
                    </Card>

                    {/* Endorsements Card */}
                    <Card 
                      className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                        selectedDocument === 'Endorsements.pdf' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'hover:border-blue-300'
                      }`}
                      onClick={() => handleDocumentClick('Endorsements.pdf')}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded flex items-center justify-center">
                          <span className="text-green-600 font-bold">E</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm text-gray-900">Endorsements</h3>
                          <p className="text-xs text-gray-600">Endorsements.pdf</p>
                        </div>
                        <div className="text-xs text-blue-600 font-medium">Click to view</div>
                      </div>
                    </Card>

                    {/* SOV Locations Card */}
                    <Card 
                      className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                        selectedDocument === 'SOV_Locations.pdf' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'hover:border-blue-300'
                      }`}
                      onClick={() => handleDocumentClick('SOV_Locations.pdf')}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded flex items-center justify-center">
                          <span className="text-purple-600 font-bold">S</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm text-gray-900">SOV Locations</h3>
                          <p className="text-xs text-gray-600">SOV_Locations.pdf</p>
                        </div>
                        <div className="text-xs text-blue-600 font-medium">Click to view</div>
                      </div>
                    </Card>

                    {/* Loss Runs Card */}
                    <Card 
                      className={`p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-2 ${
                        selectedDocument === 'LossRuns_3yr.pdf' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'hover:border-blue-300'
                      }`}
                      onClick={() => handleDocumentClick('LossRuns_3yr.pdf')}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center">
                          <span className="text-orange-600 font-bold">L</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm text-gray-900">Loss Runs</h3>
                          <p className="text-xs text-gray-600">LossRuns_3yr.pdf</p>
                        </div>
                        <div className="text-xs text-blue-600 font-medium">Click to view</div>
                      </div>
                    </Card>

                  </div>
                </div>

                {/* Right Side - Document Viewer and Extracted Entities */}
                <div className="w-2/3 space-y-4">
                  {/* Document Viewer */}
                  <div className="bg-white rounded-lg border h-1/2">
                    <div className="flex items-center justify-between p-4 border-b">
                      <h3 className="text-lg font-semibold text-gray-900">Document Viewer</h3>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">Zoom</Button>
                        <Button variant="outline" size="sm">Download</Button>
                      </div>
                    </div>
                    <div className="p-4 h-full bg-gray-100 flex items-center justify-center">
                      {selectedDocument ? (
                        <div className="text-center">
                          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 font-medium">{selectedDocument}</p>
                          <p className="text-sm text-gray-500 mt-2">Click "View PDF" to open document</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600 font-medium">Select a document to view</p>
                          <p className="text-sm text-gray-500 mt-2">Choose from the cards on the left</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Extracted Entities */}
                  <div className="bg-white rounded-lg border h-1/2">
                    <div className="p-4 border-b">
                      <h3 className="text-lg font-semibold text-gray-900">Extracted Entities</h3>
                      {selectedDocument && extractedEntities.length > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-gray-600">{extractedEntities.length} entities extracted</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4 h-full overflow-y-auto">
                      {selectedDocument && extractedEntities.length > 0 ? (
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
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                              <FileText className="w-6 h-6 text-gray-400" />
                            </div>
                            <p className="text-gray-600 font-medium">No entities extracted</p>
                            <p className="text-sm text-gray-500 mt-1">Select a document to view extracted information</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4">
                <Button 
                  onClick={handleNext} 
                  size="lg" 
                  variant="outline"
                >
                  Continue to Report Export
                </Button>
                <Button 
                  onClick={handleNext} 
                  size="lg" 
                  className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
                >
                  Continue to Policy Check
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="p-6 max-w-md">
            <h3 className="text-lg font-semibold mb-2">Leave current review?</h3>
            <p className="text-gray-600 mb-4">Your progress is saved. You can return to the audit anytime.</p>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={handleStay}>
                Stay
              </Button>
              <Button onClick={handleLeave} className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white">
                Leave
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* PDF Preview Modal */}
      <PDFPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        file={previewFile}
      />

      {/* PDF Viewer Modal */}
      <PDFViewerModal
        isOpen={pdfModal.isOpen}
        onClose={closePDF}
        pdfPath={pdfModal.pdfPath}
        title={pdfModal.title}
      />

    </div>
  )
}
