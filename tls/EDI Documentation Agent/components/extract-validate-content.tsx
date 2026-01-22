"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle, FileText, Shield, Loader2 } from "lucide-react"
import Link from "next/link"

const documents = [
  "W-9 Tax Form",
  "Certificate of Insurance",
  "Operating Authority",
  "Carrier Profile",
  "Safety Rating Certificate",
  "Equipment List",
  "Driver Qualification Files",
]

const entities = [
  { field: "Legal Name", value: "RoadRunner Logistics LLC", source: "W-9 p.1" },
  { field: "EIN", value: "12-3456789", source: "W-9 p.1" },
  { field: "SCAC", value: "RRNL", source: "Carrier record" },
  { field: "DOT/MC", value: "2987654 / 763210", source: "Authority PDF" },
  { field: "Insurance (Cargo/Auto/GL)", value: "$100k / $1M / $1M", source: "COI p.1" },
  { field: "Expiries", value: "Cargo 2025-11-30, Auto 2025-11-30, GL 2025-11-30", source: "COI p.1" },
]

const validations = [
  { rule: "W-9 EIN matches vendor record", status: "Pass" },
  { rule: "SCAC format valid (4 letters)", status: "Pass" },
  { rule: "MC/DOT status Active", status: "Pass" },
  { rule: "Cargo expires in 28 days (meets minimum but near renewal)", status: "Warn" },
  { rule: "Missing AS2 certificate for production (SFTP fallback available)", status: "Warn" },
  { rule: "CA CHP-65 missing (required if operating intra-CA)", status: "Fail" },
]

export function ExtractValidateContent() {
  const [isExtracting, setIsExtracting] = useState(true)
  const [currentDocIndex, setCurrentDocIndex] = useState(0)
  const [extractedEntities, setExtractedEntities] = useState<typeof entities>([])
  const [showValidation, setShowValidation] = useState(false)

  useEffect(() => {
    if (isExtracting && currentDocIndex < documents.length) {
      const timer = setTimeout(() => {
        setCurrentDocIndex((prev) => prev + 1)

        // Add entities progressively as documents are processed
        if (currentDocIndex < entities.length) {
          setExtractedEntities((prev) => [...prev, entities[currentDocIndex]])
        }

        if (currentDocIndex >= documents.length - 1) {
          setIsExtracting(false)
          // Show validation results after extraction completes
          setTimeout(() => setShowValidation(true), 500)
        }
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [currentDocIndex, isExtracting])

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      {isExtracting && (
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <Loader2 className="w-5 h-5 animate-spin" />
              AI Extraction in Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span>Processing documents with AI...</span>
                <span>
                  {currentDocIndex}/{documents.length} completed
                </span>
              </div>

              <div className="space-y-2">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-white border">
                    {index < currentDocIndex ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : index === currentDocIndex ? (
                      <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    )}
                    <span
                      className={`text-sm ${
                        index < currentDocIndex
                          ? "text-green-700"
                          : index === currentDocIndex
                            ? "text-blue-700 font-medium"
                            : "text-gray-500"
                      }`}
                    >
                      {doc}
                    </span>
                    {index === currentDocIndex && <span className="text-xs text-blue-600 ml-auto">Extracting...</span>}
                    {index < currentDocIndex && <span className="text-xs text-green-600 ml-auto">Complete</span>}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {extractedEntities.length > 0 && (
        <Card className="border-blue-200 bg-blue-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <FileText className="w-5 h-5" />
              Extracted Entities
              {isExtracting && (
                <Badge variant="secondary" className="ml-2">
                  In Progress
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {extractedEntities.map((entity, index) => (
                <Card key={index} className="p-4 bg-white border-gray-200 animate-in slide-in-from-left duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">{entity.field}</div>
                      <div className="text-lg font-semibold text-blue-600">{entity.value}</div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs">
                        {entity.source}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {showValidation && (
        <Card className="border-green-200 bg-green-50/30 animate-in slide-in-from-bottom duration-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <Shield className="w-5 h-5" />
              Validation Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {validations.map((validation, index) => {
                const getStatusIcon = (status: string) => {
                  switch (status) {
                    case "Pass":
                      return <CheckCircle className="w-5 h-5 text-green-600" />
                    case "Warn":
                      return <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    case "Fail":
                      return <XCircle className="w-5 h-5 text-red-600" />
                    default:
                      return null
                  }
                }

                const getCardStyle = (status: string) => {
                  switch (status) {
                    case "Pass":
                      return "bg-green-50 border-green-200"
                    case "Warn":
                      return "bg-yellow-50 border-yellow-200"
                    case "Fail":
                      return "bg-red-50 border-red-200"
                    default:
                      return "bg-white border-gray-200"
                  }
                }

                return (
                  <Card key={index} className={`p-4 ${getCardStyle(validation.status)}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        {getStatusIcon(validation.status)}
                        <span className="text-sm text-gray-700">{validation.rule}</span>
                      </div>
                      <Badge
                        variant={
                          validation.status === "Pass"
                            ? "default"
                            : validation.status === "Warn"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {validation.status}
                      </Badge>
                    </div>
                  </Card>
                )
              })}
            </div>

            <Card className="mt-4 p-4 bg-white border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">Need help understanding validation rules?</div>
                <Button variant="link" className="p-0 h-auto text-blue-600">
                  View validation rules →
                </Button>
              </div>
            </Card>
          </CardContent>
        </Card>
      )}

      {showValidation && (
        <Card className="p-6">
          <div className="flex gap-4">
            <Button size="lg" className="flex-1" asChild>
              <Link href="/checklist-manifest">
                <FileText className="w-4 h-4 mr-2" />
                Generate Checklist & Manifest
              </Link>
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
