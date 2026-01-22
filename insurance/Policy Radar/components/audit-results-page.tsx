"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Copy, Download } from "lucide-react"
import { useRouter } from "next/navigation"
import { DocumentCard } from "@/components/document-card"
import { PDFViewerModal } from "@/components/pdf-viewer-modal"

interface Finding {
  id: number
  severity: "Critical" | "Major" | "Minor"
  line: "GL" | "Property" | "CA"
  what: string
  where: string
  why: string
  fix: string
  citation: string
  status: "Open" | "Reviewed" | "Fixed"
  policyText?: string
  recommendedText?: string
  emailSubject?: string
  emailBody?: string
}

interface AuditResults {
  findings: Finding[]
  summary: {
    total: number
    critical: number
    major: number
    minor: number
  }
}

export function AuditResultsPage() {
  const router = useRouter()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [selectedFindings, setSelectedFindings] = useState<number[]>([])
  const [severityFilter, setSeverityFilter] = useState("All")
  const [lineFilter, setLineFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [auditResults, setAuditResults] = useState<AuditResults | null>(null)
  const [showFormsIndex, setShowFormsIndex] = useState(false)
  const [pdfModal, setPdfModal] = useState({
    isOpen: false,
    pdfPath: '',
    title: ''
  })
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null)
  const [extractedEntities, setExtractedEntities] = useState<any[]>([])

  // Load compliance check results from localStorage or use fallback
  useEffect(() => {
    const storedResults = localStorage.getItem('complianceCheckResults')
    if (storedResults) {
      try {
        const results = JSON.parse(storedResults)
        setAuditResults({
          findings: results.findings,
          summary: results.summary
        })
      } catch (error) {
        console.error('Failed to parse stored compliance results:', error)
        // Use fallback data if localStorage fails
        setAuditResults(getFallbackAuditResults())
      }
    } else {
      // Use fallback data if no stored results
      setAuditResults(getFallbackAuditResults())
    }
  }, [])

  // Listen for dynamic updates from comparison page
  useEffect(() => {
    const handleStorageChange = () => {
      const storedResults = localStorage.getItem('complianceCheckResults')
      if (storedResults) {
        try {
          const results = JSON.parse(storedResults)
          setAuditResults({
            findings: results.findings,
            summary: results.summary
          })
        } catch (error) {
          console.error('Failed to parse updated compliance results:', error)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const getFallbackAuditResults = (): AuditResults => {
    return {
      findings: [
        {
          id: 1,
          severity: "Critical",
          line: "GL",
          what: "Policy uses CG 00 01 04 13; CA requires CG 00 01 12 19 or later.",
          where: "Policy_Package.pdf - Commercial General Liability Coverage Form footer shows edition 04/13",
          why: "Older wording may not align with current CA legal requirements.",
          fix: "Replace GL form with CG 00 01 12 19 (or latest).",
          citation: "Form_Index.pdf",
          status: "Open",
          policyText: "Commercial General Liability Coverage Form CG 00 01 04 13",
          recommendedText: "Commercial General Liability Coverage Form CG 00 01 12 19 [updated to meet current CA requirements]. Replace entire form with latest edition."
        },
        {
          id: 2,
          severity: "Major",
          line: "GL",
          what: "CG/CP CA Changes (CG 01 04, CP 01 04) endorsement not found.",
          where: "Endorsements.pdf - Missing mandatory CA endorsements",
          why: "CA requires specific endorsements for all policies.",
          fix: "Add CG 01 04 and CP 01 04 endorsements.",
          citation: "Form_Index.pdf",
          status: "Open",
          policyText: "No CA endorsements found",
          recommendedText: "Add CG 01 04 - CA Changes—Commercial General Liability and CP 01 04 - CA Changes—Commercial Property endorsements."
        },
        {
          id: 3,
          severity: "Major",
          line: "Property",
          what: "Dec shows $1,000; SOV deductible schedule states $2,500",
          where: "SOV_Locations.pdf - Deductible inconsistency between declarations and SOV",
          why: "Deductible amounts must be identical across all policy documents.",
          fix: "Align deductible amounts to $2,500 across all documents.",
          citation: "Form_Index.pdf",
          status: "Open",
          policyText: "Property deductible: $1,000",
          recommendedText: "Update declarations to show $2,500 property deductible to match SOV schedule."
        }
      ],
      summary: {
        total: 3,
        critical: 1,
        major: 2,
        minor: 0
      }
    }
  }


  // Acme Edition Audit Findings - Generated by Policy Comparison Engine
  const fallbackFindings: Finding[] = [
    {
      id: 1,
      severity: "Critical",
      line: "GL",
      what: "Policy uses CG 00 01 04 13; CA requires CG 00 01 12 19 or later.",
      where: "Policy_Package.pdf - Commercial General Liability Coverage Form footer shows edition 04/13.",
      why: "Older wording may not align with current CA legal requirements.",
      fix: "Replace GL form with CG 00 01 12 19 (or latest).",
      citation: "Form_Index.pdf",
      status: "Open",
      policyText: "Commercial General Liability Coverage Form CG 00 01 04 13 (Edition: April 2013)",
      recommendedText: "Commercial General Liability Coverage Form CG 00 01 12 19 (Edition: December 2019)",
      emailSubject: "URGENT: Form Edition Update Required - Policy POL-789456",
      emailBody: "The policy uses an outdated GL form edition (CG 00 01 04 13). California requires CG 00 01 12 19 or later. Please update immediately to maintain compliance."
    },
    {
      id: 2,
      severity: "Major",
      line: "Property",
      what: "CG/CP CA Changes (CG 01 04/CP 01 04) endorsement not found.",
      where: "Endorsements.pdf - Missing mandatory California endorsements.",
      why: "Cancellation/nonrenewal and notice provisions may be non-compliant.",
      fix: "Add CG 01 04 (GL) and CP 01 04 (Property) for California.",
      citation: "Form_Index.pdf",
      status: "Open",
      policyText: "Present endorsements: CG 20 10 12 19 only",
      recommendedText: "Add CG 01 04 (GL) and CP 01 04 (Property) endorsements",
      emailSubject: "Missing CA Endorsements - Policy POL-789456",
      emailBody: "The policy is missing mandatory California endorsements (CG 01 04/CP 01 04). Please add these endorsements for compliance."
    },
    {
      id: 3,
      severity: "Major",
      line: "Property",
      what: "Dec shows $1,000 Property deductible; CP deductible schedule states $2,500.",
      where: "Policy_Package.pdf Declaration vs SOV_Locations.pdf deductible schedule.",
      why: "Payment disputes likely at claim time.",
      fix: "Align deductible to $1,000 on all applicable forms or update Dec.",
      citation: "Form_Index.pdf",
      status: "Open",
      policyText: "Declaration: $1,000 | SOV Schedule: $2,500",
      recommendedText: "Align all deductibles to $1,000 consistently",
      emailSubject: "Deductible Inconsistency - Policy POL-789456",
      emailBody: "There is a deductible inconsistency between Declaration ($1,000) and SOV Schedule ($2,500). Please align to avoid payment disputes."
    },
    {
      id: 4,
      severity: "Major",
      line: "GL",
      what: "Endorsement lists Acme Market (DBA only) missing legal entity Acme Retail LLC.",
      where: "Endorsements.pdf - Named Insured section shows incomplete entity name.",
      why: "Coverage ambiguity for the legal entity.",
      fix: "Amend all endorsements to Acme Retail LLC (DBA: Acme Market).",
      citation: "Form_Index.pdf",
      status: "Open",
      policyText: "Named Insured: Acme Market",
      recommendedText: "Named Insured: Acme Retail LLC (DBA: Acme Market)",
      emailSubject: "Named Insured Inconsistency - Policy POL-789456",
      emailBody: "The endorsement shows 'Acme Market' only. Please update to include full legal entity 'Acme Retail LLC (DBA: Acme Market)' for clarity."
    },
    {
      id: 5,
      severity: "Minor",
      line: "GL",
      what: "Endorsement effective 08/15/2024; policy effective 09/01/2024.",
      where: "Endorsements.pdf - Effective date section shows date before policy inception.",
      why: "Potential gap/ambiguity.",
      fix: "Set endorsement effective 09/01/2024 to match policy inception.",
      citation: "Form_Index.pdf",
      status: "Open",
      policyText: "Endorsement: 08/15/2024 | Policy: 09/01/2024",
      recommendedText: "Align endorsement date to 09/01/2024",
      emailSubject: "Date Misalignment - Policy POL-789456",
      emailBody: "The endorsement effective date (08/15/2024) is before policy inception (09/01/2024). Please align dates to avoid ambiguity."
    },
  ]

  // Use dynamic findings if available, otherwise fallback
  const findings = auditResults?.findings || fallbackFindings
  const summary = auditResults?.summary || {
    total: fallbackFindings.length,
    critical: fallbackFindings.filter(f => f.severity === 'Critical').length,
    major: fallbackFindings.filter(f => f.severity === 'Major').length,
    minor: fallbackFindings.filter(f => f.severity === 'Minor').length
  }


  const filteredFindings = findings.filter((finding) => {
    if (severityFilter !== "All" && finding.severity !== severityFilter) return false
    if (lineFilter !== "All" && finding.line !== lineFilter) return false
    if (statusFilter !== "All" && finding.status !== statusFilter) return false
    return true
  })

  const handleOpenSelected = () => {
    if (selectedFindings.length > 0) {
      // Store selected finding IDs in localStorage for the detail page
      localStorage.setItem('selectedFindings', JSON.stringify(selectedFindings))
      router.push('/finding-detail')
    }
  }

  const handleBack = () => {
    router.push("/comparison")
  }

  const handleStepClick = (step: number) => {
    switch (step) {
      case 1:
        router.push("/upload-preview")
        break
      case 2:
        // Already on this step
        break
      case 3:
        router.push("/finding-detail")
        break
      case 4:
        router.push("/report-export")
        break
    }
  }

  const handleFindingSelect = (findingId: number, checked: boolean) => {
    if (checked) {
      setSelectedFindings([...selectedFindings, findingId])
    } else {
      setSelectedFindings(selectedFindings.filter((id) => id !== findingId))
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "Major":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Minor":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const copyFixNote = (fix: string) => {
    navigator.clipboard.writeText(fix)
  }

  const extractPDFName = (whereText: string): string => {
    // Extract PDF name from "where" field (format: "PDF_NAME.pdf - description")
    const match = whereText.match(/^([^-\s]+\.pdf)/i)
    return match ? match[1] : whereText
  }

  const exportCSV = () => {
    // CSV export functionality would be implemented here
    console.log("Exporting CSV...")
  }

  const openPDF = (pdfPath: string, title: string) => {
    setPdfModal({
      isOpen: true,
      pdfPath,
      title
    })
  }

  const closePDF = () => {
    setPdfModal({
      isOpen: false,
      pdfPath: '',
      title: ''
    })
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
          { field: 'Form Number', value: 'CG 00 01 04 13' },
          { field: 'Property Deductible', value: '$1,000' }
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
      case 'Form_Index.pdf':
        setExtractedEntities([]) // No extracted entities for Forms Index
        break
      default:
        setExtractedEntities([])
    }
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={2} onStepClick={handleStepClick} />

        <main className="flex-1 ml-4">
          <ContentHeader 
            title="Audit Results" 
            description="Review compliance findings and policy analysis"
            onLeave={() => setShowConfirmDialog(true)}
          />

          <div className="p-8">
            <div className="max-w-6xl space-y-6">
              {/* Filters */}
              <Card className="p-4">
                <div className="flex gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Severity:</label>
                    <Select value={severityFilter} onValueChange={setSeverityFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="Major">Major</SelectItem>
                        <SelectItem value="Minor">Minor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Line:</label>
                    <Select value={lineFilter} onValueChange={setLineFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All</SelectItem>
                        <SelectItem value="GL">GL</SelectItem>
                        <SelectItem value="Property">Property</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Status:</label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All</SelectItem>
                        <SelectItem value="Open">Open</SelectItem>
                        <SelectItem value="Reviewed">Reviewed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>



              {/* Findings */}
              <div className="space-y-4">
                {filteredFindings.map((finding) => (
                  <Card key={finding.id} className="p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={selectedFindings && selectedFindings.includes(finding.id)}
                        onCheckedChange={(checked) => handleFindingSelect(finding.id, checked as boolean)}
                        onClick={(e) => e.stopPropagation()}
                      />

                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <Badge className={getSeverityColor(finding.severity)}>{finding.severity}</Badge>
                          <Badge variant="outline">{finding.line}</Badge>
                          <h3 className="font-semibold">
                            {finding.what}
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">What:</span>
                            <p className="mt-1">{finding.what}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Where:</span>
                            <p className="mt-1">
                              {finding.where && finding.where.includes('SOV_Locations.pdf') ? (
                                <button 
                                  onClick={() => openPDF('/docs/SOV_Locations.pdf', 'SOV_Locations.pdf')}
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  SOV_Locations.pdf
                                </button>
                              ) : finding.where && finding.where.includes('Endorsements.pdf') ? (
                                <button 
                                  onClick={() => openPDF('/docs/Endorsements.pdf', 'Endorsements.pdf')}
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  Endorsements.pdf
                                </button>
                              ) : finding.where && finding.where.includes('Policy_Package.pdf') ? (
                                <button 
                                  onClick={() => openPDF('/docs/Policy_Package.pdf', 'Policy_Package.pdf')}
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  Policy_Package.pdf
                                </button>
                              ) : (
                                finding.where || 'Location not specified'
                              )}
                            </p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Why it matters:</span>
                            <p className="mt-1">{finding.why}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Fix:</span>
                            <p className="mt-1">{finding.fix}</p>
                          </div>
                        </div>

                        <div className="text-sm">
                          <span className="font-medium text-gray-700">Citation:</span>
                          <p className="mt-1">{extractPDFName(finding.where)}</p>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => router.push(`/finding-detail?id=${finding.id}`)}
                          >
                            Open
                          </Button>
                          <Button variant="outline" size="sm">
                            Mark Reviewed
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => copyFixNote(finding.fix)}>
                            <Copy className="w-4 h-4 mr-1" />
                            Copy fix note
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <Button onClick={handleBack} variant="outline">
                    ← Back
                  </Button>
                  <Button variant="outline" onClick={exportCSV}>
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                </div>
                <Button
                  onClick={handleOpenSelected}
                  disabled={selectedFindings.length === 0}
                  className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
                >
                  Open Selected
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
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Stay
              </Button>
              <Button onClick={() => router.push("/")} className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white">
                Leave
              </Button>
            </div>
          </Card>
        </div>
      )}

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
