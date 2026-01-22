"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Upload, X, FileText } from "lucide-react"
import Link from "next/link"

const requiredDocuments = [
  { name: "W-9 Form", description: "Tax identification form", required: true },
  { name: "Certificate of Insurance", description: "GL/Auto/Cargo coverage", required: true },
  { name: "Operating Authority", description: "MC/DOT documentation", required: true },
  { name: "MCS-150 Form", description: "Carrier profile information", required: true },
  { name: "Bank Form", description: "ACH setup documentation", required: true },
  { name: "Safety Ratings", description: "Safety performance records", required: true },
  { name: "EDI Connection Sheet", description: "AS2/SFTP connection details", required: false },
]

export function CarrierProfileContent() {
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{
      name: string
      meta: string
      uploaded: string
      file?: File
    }>
  >([
    {
      name: "W-9_FastFreight_2024.pdf",
      meta: "245KB",
      uploaded: "2 hours ago",
    },
    {
      name: "Certificate_of_Insurance_FastFreight.pdf",
      meta: "892KB",
      uploaded: "2 hours ago",
    },
    {
      name: "Operating_Authority_MC123456.pdf",
      meta: "156KB",
      uploaded: "1 hour ago",
    },
    {
      name: "MCS-150_FastFreight_Updated.pdf",
      meta: "203KB",
      uploaded: "1 hour ago",
    },
    {
      name: "Bank_ACH_Setup_Form.pdf",
      meta: "98KB",
      uploaded: "45 minutes ago",
    },
    {
      name: "Safety_Ratings_Report_2024.pdf",
      meta: "334KB",
      uploaded: "30 minutes ago",
    },
    {
      name: "EDI_Connection_Details.pdf",
      meta: "67KB",
      uploaded: "15 minutes ago",
    },
  ])

  const [extractedProfile, setExtractedProfile] = useState<any>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    const newFiles = files.map((file) => ({
      name: file.name,
      meta: `${Math.round(file.size / 1024)}KB`,
      uploaded: "just now",
      file,
    }))
    setUploadedFiles((prev) => [...prev, ...newFiles])
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const hasRequiredDocuments = uploadedFiles.length >= 6 // At least 6 required docs

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <Card className="border-2 border-dashed border-blue-200 bg-blue-50/30">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Upload className="w-5 h-5" />
            Document Upload Center
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Upload Area */}
          <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors bg-white">
            <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <div className="space-y-2">
              <p className="text-lg font-medium text-gray-900">Upload carrier documents</p>
              <p className="text-gray-600">Drag and drop files here, or click to browse</p>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button asChild className="mt-4">
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-4 h-4 mr-2" />
                  Choose Files
                </label>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Required Documents Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requiredDocuments.map((doc, index) => {
              const isUploaded = uploadedFiles.some((file) =>
                file.name.toLowerCase().includes(doc.name.toLowerCase().split(" ")[0].toLowerCase()),
              )
              return (
                <Card
                  key={index}
                  className={`p-4 ${isUploaded ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isUploaded ? "bg-green-500 border-green-500" : "border-gray-300"
                      }`}
                    >
                      {isUploaded && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">
                        {doc.name}
                        {!doc.required && <span className="text-gray-500 ml-1">(Optional)</span>}
                      </div>
                      <div className="text-xs text-gray-600">{doc.description}</div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Uploaded Files</span>
              <span className="text-sm font-normal text-gray-500">({uploadedFiles.length} files)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {uploadedFiles.map((file, index) => (
                <Card key={index} className="p-4 bg-green-50 border-green-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-green-600" />
                      <div className="text-sm">
                        <div className="font-medium text-gray-900">{file.name}</div>
                        <div className="text-gray-500">
                          {file.meta} • Uploaded {file.uploaded}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => removeFile(index)}>
                        <X className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {extractedProfile && (
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="text-blue-900">Extracted Profile Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4 bg-white">
                <h3 className="font-semibold text-gray-900 mb-3">Carrier Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Carrier:</span>
                    <span className="font-medium">{extractedProfile.carrierName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">EIN:</span>
                    <span className="font-medium">{extractedProfile.ein}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">SCAC:</span>
                    <span className="font-medium">{extractedProfile.scac}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">DOT:</span>
                    <span className="font-medium">{extractedProfile.dot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">MC:</span>
                    <span className="font-medium">{extractedProfile.mc}</span>
                  </div>
                </div>
              </Card>
              <Card className="p-4 bg-white">
                <h3 className="font-semibold text-gray-900 mb-3">Contact & Banking</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{extractedProfile.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium">{extractedProfile.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank:</span>
                    <span className="font-medium">{extractedProfile.bank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Remit:</span>
                    <span className="font-medium">{extractedProfile.remit}</span>
                  </div>
                </div>
              </Card>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="p-6">
        <div className="flex gap-4">
          {hasRequiredDocuments ? (
            <Button size="lg" className="flex-1" asChild>
              <Link href="/extract-validate">
                <Upload className="w-4 h-4 mr-2" />
                Extract with AI
              </Link>
            </Button>
          ) : (
            <Button size="lg" className="flex-1" disabled>
              Extract with AI ({uploadedFiles.length}/6 required documents)
            </Button>
          )}

          {uploadedFiles.length > 0 && (
            <Button variant="outline" size="lg">
              Save Draft
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
