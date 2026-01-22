"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { FileText, Upload, Plus, X, Play, Eye, Pencil } from "lucide-react"
import { useRouter } from "next/navigation"

export function UploadPreviewPage() {
  const router = useRouter()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractionComplete, setExtractionComplete] = useState(false)
  const [documentProgress, setDocumentProgress] = useState<{ [key: string]: number }>({})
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

  const handleStay = () => {
    setShowConfirmDialog(false)
  }

  const handleNext = () => {
    router.push("/comparison")
  }

  const handleDocumentClick = (documentName: string) => {
    console.log('Document clicked:', documentName)
    setSelectedDocument(documentName)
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

  const handleEditEntity = (index: number, field: string, value: string) => {
    setEditingEntity({ index, field })
    setEditValue(value)
  }

  const handleSaveEdit = async () => {
    if (!editingEntity) return

    const entity = extractedEntities[editingEntity.index]
    if (entity.dataKey) {
      // Update the appropriate data state
      if (entity.dataKey === 'form_number' || entity.dataKey === 'named_insured' || entity.dataKey === 'effective_date' || entity.dataKey === 'property_deductible') {
        setPolicyData(prev => ({ ...prev, [entity.dataKey]: entity.dataKey === 'property_deductible' ? parseInt(editValue.replace(/[^0-9]/g, '')) || 0 : editValue }))
      } else if (entity.dataKey === 'uniform_deductible') {
        setSovData(prev => ({ ...prev, [entity.dataKey]: parseInt(editValue.replace(/[^0-9]/g, '')) || 0 }))
      }
    }

    // Update the extracted entities display
    setExtractedEntities(prev => prev.map((item, idx) => 
      idx === editingEntity.index 
        ? { ...item, value: entity.dataKey === 'property_deductible' || entity.dataKey === 'uniform_deductible' 
            ? `$${parseInt(editValue.replace(/[^0-9]/g, '')) || 0}.toLocaleString()}` 
            : editValue }
        : item
    ))

    setEditingEntity(null)
    setEditValue('')
  }

  const handleCancelEdit = () => {
    setEditingEntity(null)
    setEditValue('')
  }


  const handleBack = () => {
    router.push("/")
  }

  const handleStepClick = (step: number) => {
    switch (step) {
      case 1:
        router.push("/upload-preview")
        break
      case 2:
          router.push("/audit-results")
        break
      case 3:
          router.push("/finding-detail?id=1")
        break
      case 4:
          router.push("/report-export")
        break
      default:
        break
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    
    // Show spinner for 2 seconds
    setTimeout(async () => {
      try {
        const formData = new FormData()
        Array.from(files).forEach(file => {
          formData.append('files', file)
        })

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        if (response.ok) {
          const result = await response.json()
          console.log('Files uploaded successfully:', result.files)
          setUploadedFiles(prev => [...prev, ...result.files])
        // Store in localStorage for other pages
          localStorage.setItem('uploadedFiles', JSON.stringify([...uploadedFiles, ...result.files]))
        } else {
          console.error('Upload failed')
        }
      } catch (error) {
        console.error('Upload error:', error)
      } finally {
        setIsUploading(false)
      }
    }, 2000) // 2 second delay
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    
    // Show spinner for 2 seconds
    setTimeout(async () => {
      try {
        const formData = new FormData()
        Array.from(files).forEach(file => {
          formData.append('files', file)
        })

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        if (response.ok) {
          const result = await response.json()
          console.log('Files uploaded successfully:', result.files)
          setUploadedFiles(prev => [...prev, ...result.files])
        // Store in localStorage for other pages
          localStorage.setItem('uploadedFiles', JSON.stringify([...uploadedFiles, ...result.files]))
        } else {
          console.error('Upload failed')
        }
      } catch (error) {
        console.error('Upload error:', error)
      } finally {
        setIsUploading(false)
      }
    }, 2000) // 2 second delay
  }

  const handleHomeClick = () => {
    router.push("/")
  }

  const handleExtractWithAI = async () => {
      if (uploadedFiles.length === 0) {
        alert('Please upload files first')
        return
      }

    setIsExtracting(true)
    setDocumentProgress({})
    
    const documentNames = ['Endorsements.pdf', 'LossRuns_3yr.pdf', 'Policy_Package.pdf', 'SOV_Locations.pdf']
    
    // Process documents one by one with proper sequential loading
    for (let i = 0; i < documentNames.length; i++) {
      const currentDoc = documentNames[i]
      
      // Set all previous documents to 100% and current to 0%
      const progress: { [key: string]: number } = {}
      for (let j = 0; j < i; j++) {
        progress[documentNames[j]] = 100
      }
      progress[currentDoc] = 0
      setDocumentProgress({ ...progress })
      await new Promise(resolve => setTimeout(resolve, 200))
      
      // Load current document from 0 to 100% in steps
      for (let step = 0; step <= 100; step += 20) {
        const stepProgress = { ...progress }
        stepProgress[currentDoc] = step
        setDocumentProgress({ ...stepProgress })
        await new Promise(resolve => setTimeout(resolve, 200))
      }
      
      // Ensure current document is at 100%
      const finalProgress = { ...progress }
      finalProgress[currentDoc] = 100
      setDocumentProgress({ ...finalProgress })
      
      // Wait before processing next document
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    
    setIsExtracting(false)
    setExtractionComplete(true)
  }

  // Only show uploaded files, no static files
  const allFiles = uploadedFiles

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={1} onStepClick={handleStepClick} />

        <div className="flex-1">
          <ContentHeader onHomeClick={handleHomeClick} />

          {/* Document Upload Section */}
          <main className="p-8 ml-4">
            <div className="max-w-full space-y-8">
              {!isExtracting && !extractionComplete && (
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Upload Documents</h2>
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Drop files here or click to browse</h3>
                    <p className="text-gray-600 mb-4">
                      Upload policy documents, endorsements, forms, and supporting files
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      Supported formats: PDF, DOC, DOCX, XLS, XLSX (Max 50MB per file)
                    </p>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.xls,.xlsx"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="cursor-pointer bg-transparent"
                      disabled={isUploading}
                      onClick={() => {
                        const fileInput = document.getElementById('file-upload') as HTMLInputElement
                        fileInput?.click()
                      }}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      {isUploading ? 'Uploading...' : 'Choose Files'}
                    </Button>
                  </div>
                </Card>
              )}

              {isExtracting && (
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Extracting Data from Documents...</h2>
                  <div className="space-y-4">
                    {['Endorsements.pdf', 'LossRuns_3yr.pdf', 'Policy_Package.pdf', 'SOV_Locations.pdf'].map((fileName, index) => (
                      <div key={`${fileName}-${index}`} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{index + 1}. {fileName}</span>
                          <span>{Math.round(documentProgress[fileName] || 0)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${documentProgress[fileName] || 0}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {extractionComplete && (
                <>

                  {/* Document Cards Section - 5 Horizontal Cards */}
                  <div className="mt-8">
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
                  </div>


                  {/* Document Viewer and Extracted Entities Layout - 75% + 25% */}
                  {selectedDocument && (
                    <div className="flex gap-4 h-[600px] mt-8">
                      {/* Document Viewer - 75% */}
                      <div className="flex-1 min-w-0" style={{width: '75%'}}>
                        <Card className="p-6 h-full">
                          <h3 className="text-lg font-semibold mb-4">Document Viewer</h3>
                          <div className="h-[calc(100%-3rem)]">
                            <object
                              data={`/docs/${selectedDocument}`}
                              type="application/pdf"
                              className="w-full h-full border rounded"
                              onError={(e) => {
                                console.error('PDF load error:', e)
                                console.log('Trying to load:', `/docs/${selectedDocument}`)
                              }}
                              onLoad={() => {
                                console.log('PDF loaded successfully:', selectedDocument)
                              }}
                            >
                              <iframe
                                src={`/docs/${selectedDocument}`}
                                className="w-full h-full border rounded"
                                title={selectedDocument}
                                onError={(e) => {
                                  console.error('Iframe PDF load error:', e)
                                }}
                              />
                            </object>
                          </div>
                        </Card>
                      </div>

                      {/* Extracted Entities - 25% */}
                      <div className="flex-shrink-0" style={{width: '25%'}}>
                        <Card className="p-4 h-full">
                          <h3 className="text-lg font-semibold mb-4">Extracted Entities</h3>
                          <div className="h-[calc(100%-3rem)] overflow-y-auto">
                            {extractedEntities.length > 0 ? (
                              <div className="space-y-3">
                                {extractedEntities.map((entity, index) => (
                                  <div key={index} className="bg-gray-50 p-3 rounded-lg border">
                                    <div className="text-sm font-medium text-gray-700 mb-1">{entity.field}</div>
                                    <p className="text-sm text-gray-900">{entity.value}</p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-gray-500">No entities extracted for this document.</p>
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
                    <div className="flex justify-end mt-6">
                      <Button onClick={() => router.push("/comparison")} size="lg" className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white">
                        Continue
                    </Button>
                  </div>
                  )}
                </>
              )}

              {/* Files Section */}
              {!isExtracting && !extractionComplete && (
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Uploaded Files ({allFiles.length})</h2>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        disabled={isUploading}
                        onClick={() => {
                          const fileInput = document.getElementById('file-upload') as HTMLInputElement
                          fileInput?.click()
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        {isUploading ? 'Uploading...' : 'Add More'}
                      </Button>
                      {allFiles.length > 0 && (
                        <Button 
                          onClick={handleExtractWithAI}
                          size="sm"
                          className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Extract with AI
                        </Button>
                      )}
                    </div>
                  </div>
                  {isUploading && (
                    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                        <span className="text-sm text-blue-600">Uploading files...</span>
                      </div>
                    </div>
                  )}
                  <div className="space-y-4">
                    {allFiles.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>No files uploaded yet</p>
                        <p className="text-sm">Upload files using the section above</p>
                      </div>
                    ) : (
                      allFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-500" />
                          <div>
                            <div className="font-medium">
                              {file.name}
                            </div>
                            <div className="text-sm text-gray-600">
                                {file.size && `${(file.size / 1024).toFixed(1)} KB — `}
                                Uploaded just now
                              </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setUploadedFiles(prev => prev.filter((_, i) => i !== index))
                              }}
                            >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      ))
                    )}
                  </div>
                </Card>
              )}

            </div>
          </main>
        </div>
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
    </div>
  )
}
