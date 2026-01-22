"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Mail, X } from "lucide-react"
import { AuditFinding } from "@/lib/enhanced-audit-service"

interface AuditDetailModalProps {
  isOpen: boolean
  onClose: () => void
  finding: AuditFinding | null
}

export function AuditDetailModal({ isOpen, onClose, finding }: AuditDetailModalProps) {
  const [emailCopied, setEmailCopied] = useState(false)

  if (!finding) return null

  const handleCopyEmail = () => {
    if (finding.emailBody) {
      navigator.clipboard.writeText(finding.emailBody)
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'Major': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'Minor': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getLineColor = (line: string) => {
    switch (line) {
      case 'GL': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Property': return 'bg-purple-100 text-purple-800 border-purple-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const extractPDFName = (whereText: string): string => {
    // Extract PDF name from "where" field (format: "PDF_NAME.pdf - description")
    const match = whereText.match(/^([^-\s]+\.pdf)/i)
    return match ? match[1] : whereText
  }

  return (
    <Dialog open={isOpen} onClose={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Audit Finding Details
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header with badges */}
          <div className="flex items-center gap-3">
            <Badge className={`px-3 py-1 ${getSeverityColor(finding.severity)}`}>
              {finding.severity}
            </Badge>
            <Badge className={`px-3 py-1 ${getLineColor(finding.line)}`}>
              {finding.line}
            </Badge>
            <span className="text-lg font-medium">{finding.what}</span>
          </div>

          {/* Summary Section */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-3">Summary</h3>
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">What:</span>
                <div className="text-gray-900 mt-1">{finding.what}</div>
              </div>
              <div>
                <span className="font-medium text-gray-700">Why it matters:</span>
                <div className="text-gray-900 mt-1">{finding.why}</div>
              </div>
              <div>
                <span className="font-medium text-gray-700">Fix:</span>
                <div className="text-gray-900 mt-1">{finding.fix}</div>
              </div>
            </div>
          </div>

          {/* Policy Text Section */}
          {finding.policyText && (
            <div className="space-y-3">
              <h3 className="font-semibold">Policy Text</h3>
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">Location: {finding.where}</div>
                <div className="bg-yellow-100 p-3 rounded border-l-4 border-yellow-400">
                  <div className="font-mono text-sm text-gray-800">
                    {finding.policyText}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recommended Language Section */}
          {finding.recommendedText && (
            <div className="space-y-3">
              <h3 className="font-semibold">Recommended Language</h3>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <div className="bg-green-100 p-3 rounded border-l-4 border-green-400">
                  <div className="font-mono text-sm text-gray-800">
                    {finding.recommendedText}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Citations Section */}
          <div className="space-y-3">
            <h3 className="font-semibold">Citations</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">
                {extractPDFName(finding.where)}
              </Badge>
            </div>
          </div>

          {/* One-click Email Section */}
          {finding.emailSubject && finding.emailBody && (
            <div className="space-y-3">
              <h3 className="font-semibold">One-click Email</h3>
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-sm">Subject:</span>
                    <div className="text-sm font-mono bg-white p-2 rounded border">
                      {finding.emailSubject}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium text-sm">Body:</span>
                    <div className="text-sm font-mono bg-white p-2 rounded border">
                      {finding.emailBody}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCopyEmail}
                      className="flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      {emailCopied ? 'Copied!' : 'Copy Email Text'}
                    </Button>
                    <Button
                      size="sm"
                      className="flex items-center gap-2"
                      onClick={() => {
                        const mailtoLink = `mailto:?subject=${encodeURIComponent(finding.emailSubject!)}&body=${encodeURIComponent(finding.emailBody!)}`
                        window.open(mailtoLink)
                      }}
                    >
                      <Mail className="w-4 h-4" />
                      Send Email
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button 
              onClick={() => {
                // Mark as reviewed logic would go here
                onClose()
              }}
            >
              Mark Reviewed
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
