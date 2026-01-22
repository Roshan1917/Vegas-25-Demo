"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, ImageIcon, Zap, ArrowRight, Camera, FileCheck, Download, ZoomIn } from "lucide-react"

interface DocExtractionStepProps {
  claimData: any
  setClaimData: (data: any) => void
  onComplete: () => void
  onNext: () => void
}

export function DocExtractionStep({ claimData, setClaimData, onComplete, onNext }: DocExtractionStepProps) {
  const [selectedDoc, setSelectedDoc] = useState(0)

  // Use documents from FNOL data if available
  const documentsFromFNOL = claimData.fnolData?.documents || []
  const channelSource = claimData.fnolData?.channel || "unknown"

  // Default entities based on the channel data
  const getEntitiesFromChannel = () => {
    if (!claimData.fnolData) return []

    const baseEntities = [
      {
        field: "Insured Name",
        value: claimData.fnolData.insuredName,
        confidence: "high",
        source: `${channelSource} intake`,
      },
      {
        field: "Policy Number",
        value: claimData.fnolData.policyNumber,
        confidence: "high",
        source: `${channelSource} intake`,
      },
      { field: "Loss Type", value: claimData.fnolData.lossType, confidence: "high", source: `${channelSource} intake` },
      { field: "Loss Date", value: claimData.fnolData.lossDate, confidence: "high", source: `${channelSource} intake` },
      { field: "Location", value: claimData.fnolData.location, confidence: "high", source: `${channelSource} intake` },
    ]

    // Add channel-specific entities
    if (channelSource === "email" && claimData.fnolData.insuredName === "Sarah Johnson") {
      baseEntities.push(
        { field: "Vehicle VIN", value: "4T1BF1FK5LU123456", confidence: "high", source: "Police Report" },
        { field: "Damage Amount", value: "$5,518.80", confidence: "high", source: "Repair Estimate" },
        { field: "Other Driver", value: "Robert Smith", confidence: "high", source: "Police Report" },
      )
    } else if (channelSource === "email" && claimData.fnolData.insuredName === "Mike Chen") {
      baseEntities.push(
        {
          field: "Property Address",
          value: "123 Oak Street, San Jose, CA",
          confidence: "high",
          source: "Plumber Report",
        },
        { field: "Damage Amount", value: "$16,902.00", confidence: "high", source: "Restoration Estimate" },
        { field: "Cause", value: "Burst pipe - age/corrosion", confidence: "high", source: "Plumber Report" },
      )
    } else if (channelSource === "voice") {
      baseEntities.push(
        { field: "Other Driver", value: "Robert Smith", confidence: "high", source: "Voice Transcript" },
        { field: "Other Vehicle", value: "Blue Toyota Camry", confidence: "high", source: "Voice Transcript" },
        { field: "Police Officer", value: "Officer Martinez #4521", confidence: "high", source: "Voice Transcript" },
      )
    } else if (channelSource === "chat") {
      baseEntities.push(
        { field: "Workplace", value: "ABC Manufacturing", confidence: "high", source: "Chat Transcript" },
        { field: "Injury Type", value: "Sprained ankle, bruising", confidence: "high", source: "Chat Transcript" },
        { field: "Cause", value: "Wet floor, no warning signs", confidence: "high", source: "Chat Transcript" },
      )
    } else if (channelSource === "manual") {
      baseEntities.push(
        { field: "Vehicle", value: "2019 Honda Civic", confidence: "high", source: "Manual Entry" },
        { field: "Damage Type", value: "Vandalism", confidence: "high", source: "Manual Entry" },
        { field: "Damage Amount", value: "$6,674.40", confidence: "high", source: "Repair Estimate" },
      )
    }

    return baseEntities
  }

  const currentEntities = getEntitiesFromChannel()
  const currentDoc = documentsFromFNOL[selectedDoc]

  const handleAutoFix = () => {
    const fixedEntities = currentEntities.map((entity) => ({
      ...entity,
      confidence: entity.confidence === "low" ? "medium" : entity.confidence,
    }))

    setClaimData({
      ...claimData,
      extractedEntities: fixedEntities,
    })
  }

  const handleContinue = () => {
    setClaimData({
      ...claimData,
      documents: documentsFromFNOL,
      extractedEntities: currentEntities,
    })
    onComplete()
    onNext()
  }

  const renderDocumentContent = () => {
    if (!currentDoc?.content) {
      return (
        <div className="bg-slate-100 rounded-lg h-96 flex items-center justify-center">
          <div className="text-center">
            <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600">No documents available</p>
            <p className="text-sm text-slate-500">Complete FNOL intake to view documents</p>
          </div>
        </div>
      )
    }

    switch (currentDoc.type) {
      case "PDF":
        if (
          currentDoc.name.includes("Police Report") ||
          currentDoc.name.includes("Plumber Report") ||
          currentDoc.name.includes("Vandalism")
        ) {
          return (
            <div className="bg-white p-6 rounded-lg border h-[600px] overflow-y-auto">
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-slate-900">{currentDoc.content.title}</h3>
                <p className="text-sm text-slate-600">Report #{currentDoc.content.reportNumber}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <strong>Date:</strong> {currentDoc.content.date}
                  </div>
                  {currentDoc.content.time && (
                    <div>
                      <strong>Time:</strong> {currentDoc.content.time}
                    </div>
                  )}
                </div>

                {currentDoc.content.location && (
                  <div>
                    <strong>Location:</strong> {currentDoc.content.location}
                  </div>
                )}

                {currentDoc.content.officer && (
                  <div>
                    <strong>Reporting Officer:</strong> {currentDoc.content.officer}
                  </div>
                )}

                {currentDoc.content.inspector && (
                  <div>
                    <strong>Inspector:</strong> {currentDoc.content.inspector}
                  </div>
                )}

                <div className="border-t pt-3">
                  <strong>Summary:</strong>
                  <p className="mt-1">{currentDoc.content.summary}</p>
                </div>

                {currentDoc.content.parties && (
                  <div className="border-t pt-3">
                    <strong>Parties Involved:</strong>
                    {currentDoc.content.parties.map((party, idx) => (
                      <div key={idx} className="mt-2 pl-4 border-l-2 border-slate-200">
                        <div>
                          <strong>Driver {idx + 1}:</strong> {party.name}
                        </div>
                        <div>
                          <strong>Vehicle:</strong> {party.vehicle}
                        </div>
                        <div>
                          <strong>License:</strong> {party.license}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentDoc.content.violations && (
                  <div className="border-t pt-3">
                    <strong>Violations:</strong> {currentDoc.content.violations}
                  </div>
                )}

                {currentDoc.content.findings && (
                  <div className="border-t pt-3">
                    <strong>Findings:</strong> {currentDoc.content.findings}
                  </div>
                )}

                {currentDoc.content.damages && (
                  <div className="border-t pt-3">
                    <strong>Damage Assessment:</strong> {currentDoc.content.damages}
                  </div>
                )}
              </div>
            </div>
          )
        } else if (currentDoc.name.includes("Estimate")) {
          return (
            <div className="bg-white p-6 rounded-lg border h-[600px] overflow-y-auto">
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-slate-900">{currentDoc.content.title}</h3>
                <p className="text-sm text-slate-600">{currentDoc.content.shopName || currentDoc.content.company}</p>
                <p className="text-sm text-slate-600">Estimate #{currentDoc.content.estimateNumber}</p>
              </div>

              <div className="space-y-4 text-sm">
                {currentDoc.content.vehicle && (
                  <div className="grid grid-cols-2 gap-4 border-b pb-3">
                    <div>
                      <strong>Vehicle:</strong> {currentDoc.content.vehicle}
                    </div>
                    {currentDoc.content.vin && (
                      <div>
                        <strong>VIN:</strong> {currentDoc.content.vin}
                      </div>
                    )}
                    {currentDoc.content.mileage && (
                      <div>
                        <strong>Mileage:</strong> {currentDoc.content.mileage}
                      </div>
                    )}
                  </div>
                )}

                {currentDoc.content.property && (
                  <div className="border-b pb-3">
                    <strong>Property:</strong> {currentDoc.content.property}
                  </div>
                )}

                <div>
                  <strong>Damage Items:</strong>
                  <div className="mt-2 space-y-2">
                    {currentDoc.content.damages.map((item, idx) => (
                      <div key={idx} className="flex justify-between py-1 border-b border-slate-100">
                        <span>{item.item}</span>
                        <span className="font-medium">{item.cost}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-3 space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{currentDoc.content.subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>{currentDoc.content.tax}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span>{currentDoc.content.total}</span>
                  </div>
                </div>

                {currentDoc.content.note && (
                  <div className="text-xs text-slate-600 italic">{currentDoc.content.note}</div>
                )}
              </div>
            </div>
          )
        }
        break

      case "Images":
        return (
          <div className="bg-white p-6 rounded-lg border h-[600px] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{currentDoc.content.title}</h3>
            <div className="grid grid-cols-2 gap-4">
              {currentDoc.content.photos.map((photo, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden">
                    {photo.image ? (
                      <img
                        src={photo.image || "/placeholder.svg"}
                        alt={photo.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                          <p className="text-sm font-medium">{photo.name}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-slate-600">{photo.description}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "Audio":
      case "Text":
        return (
          <div className="bg-white p-6 rounded-lg border h-[600px] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-4">{currentDoc.content.title}</h3>
            <div className="text-sm text-slate-700">
              {currentDoc.type === "Audio" ? (
                <div>
                  <p>
                    <strong>Duration:</strong> {currentDoc.content.duration}
                  </p>
                  <p className="mt-2">
                    <strong>Transcript:</strong> Available in voice section
                  </p>
                </div>
              ) : (
                <div>
                  <p>
                    <strong>Chat Messages:</strong> {currentDoc.content.messages?.length || 0}
                  </p>
                  <p className="mt-2">Full conversation transcript available</p>
                </div>
              )}
            </div>
          </div>
        )
    }

    return (
      <div className="bg-slate-100 rounded-lg h-96 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600">Document content loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Document & Evidence Extraction</h2>
        <p className="text-slate-600 mt-1">AI-powered document processing and entity extraction</p>
        {channelSource && (
          <p className="text-sm text-blue-600 mt-1">
            Source: {channelSource.charAt(0).toUpperCase() + channelSource.slice(1)} intake
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document Viewer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Document Carousel */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Document Viewer
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <ZoomIn className="w-4 h-4 mr-2" />
                    Zoom
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {documentsFromFNOL.length > 0 ? (
                <>
                  <div className="flex gap-2 mb-4 overflow-x-auto">
                    {documentsFromFNOL.map((doc, index) => (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDoc(index)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                          selectedDoc === index
                            ? "bg-blue-100 text-blue-700 border border-blue-200"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {doc.type === "PDF" ? <FileText className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                        {doc.name}
                        <Badge variant={doc.status === "processed" ? "default" : "secondary"} className="text-xs">
                          {doc.status}
                        </Badge>
                      </button>
                    ))}
                  </div>

                  {renderDocumentContent()}
                </>
              ) : (
                <div className="bg-slate-100 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600">No documents available</p>
                    <p className="text-sm text-slate-500">Complete FNOL intake to view documents</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* AI Entities Panel */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-600" />
                AI Entities & Values
              </CardTitle>
              <p className="text-sm text-slate-600">NER/OCR Processing</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {currentEntities.map((entity, index) => (
                  <div key={index} className="p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-medium text-sm">{entity.field}</div>
                      <Badge
                        variant={
                          entity.confidence === "high"
                            ? "default"
                            : entity.confidence === "medium"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-xs"
                      >
                        {entity.confidence}
                      </Badge>
                    </div>
                    <div className="text-sm text-slate-700 mb-1">{entity.value}</div>
                    <div className="text-xs text-slate-500">Source: {entity.source}</div>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleAutoFix}
                variant="outline"
                className="w-full bg-transparent"
                disabled={!currentEntities.some((e) => e.confidence === "low")}
              >
                <FileCheck className="w-4 h-4 mr-2" />
                Auto-Fix Low Confidence
              </Button>

              {channelSource === "email" && claimData.fnolData?.insuredName === "Sarah Johnson" && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900 text-sm mb-1">Auto Collision Detected</h4>
                  <p className="text-xs text-blue-700">
                    Standard collision claim with police report and medical clearance
                  </p>
                </div>
              )}

              {channelSource === "email" && claimData.fnolData?.insuredName === "Mike Chen" && (
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <h4 className="font-medium text-orange-900 text-sm mb-1">Property Damage</h4>
                  <p className="text-xs text-orange-700">Water damage claim with professional assessment</p>
                </div>
              )}

              {channelSource === "chat" && (
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="font-medium text-purple-900 text-sm mb-1">Workers' Compensation</h4>
                  <p className="text-xs text-purple-700">Workplace injury with medical documentation</p>
                </div>
              )}

              {channelSource === "manual" && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <h4 className="font-medium text-red-900 text-sm mb-1">Vandalism Claim</h4>
                  <p className="text-xs text-red-700">Comprehensive coverage - criminal activity</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-6">
        <Button
          onClick={handleContinue}
          className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
        >
          Next → Policy & Coverage Check
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
