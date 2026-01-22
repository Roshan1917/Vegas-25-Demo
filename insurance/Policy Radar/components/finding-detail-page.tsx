"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

interface FindingDetail {
  id: number
  title: string
  severity: "Critical" | "Major" | "Minor"
  line: "GL" | "Property"
  what: string
  why: string
  fix: string
  citations: string[]
  sourceText: string
  sourceLocation: string
  recommendedText: string
  emailSubject: string
  emailBody: string
}

export function FindingDetailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [currentFindingId, setCurrentFindingId] = useState<number>(1)
  const [selectedFindings, setSelectedFindings] = useState<number[]>([])

  const findings: FindingDetail[] = [
    {
      id: 1,
      title: "Outdated ISO GL form edition",
      severity: "Critical",
      line: "GL",
      what: "Policy uses CG 00 01 04 13; CA requires CG 00 01 12 19 or later.",
      why: "Older wording may not align with current CA legal requirements.",
      fix: "Replace GL form with CG 00 01 12 19 (or latest).",
      citations: ["ISO GL", "CA bulletin ref", "Form_Index.pdf p.2"],
      sourceText: "Commercial General Liability Coverage Form CG 00 01 04 13",
      sourceLocation: "Policy_Package.pdf pp. 10–44",
      recommendedText:
        "Commercial General Liability Coverage Form CG 00 01 12 19 [updated to meet current CA requirements]. Replace entire form with latest edition.",
      emailSubject: "Policy #POL-789456 — GL Form Update Required",
      emailBody:
        "Please update GL base form from CG 00 01 04 13 to CG 00 01 12 19 to meet current CA regulatory requirements. See attached form comparison.",
    },
    {
      id: 2,
      title: "Missing state-required CA Changes endorsement",
      severity: "Major",
      line: "Property",
      what: "CG/CP CA Changes (CG 01 04/CP 01 04) endorsement not found.",
      why: "Cancellation/nonrenewal and notice provisions may be non-compliant.",
      fix: "Add CG 01 04 (GL) and CP 01 04 (Property) for California.",
      citations: ["CA Insurance Code", "Endorsements.pdf index"],
      sourceText: "[No CA Changes endorsement present in policy package]",
      sourceLocation: "Endorsements.pdf (missing)",
      recommendedText:
        "Add CG 01 04 (GL) and CP 01 04 (Property) endorsements to ensure compliance with California cancellation and notice requirements.",
      emailSubject: "Policy #POL-789456 — Missing CA Changes Endorsement",
      emailBody:
        "Please add the required CA Changes endorsements (CG 01 04 for GL and CP 01 04 for Property) to ensure compliance with California regulatory requirements.",
    },
    {
      id: 3,
      title: "Deductible mismatch (Dec vs form)",
      severity: "Major",
      line: "Property",
      what: "Dec shows $1,000 Property deductible; CP deductible schedule states $2,500.",
      why: "Payment disputes likely at claim time.",
      fix: "Align deductible to $1,000 on all applicable forms or update Dec.",
      citations: ["Dec p.3", "Endorsements p.6"],
      sourceText: "Deductible: $2,500 per occurrence applies to all covered property.",
      sourceLocation: "Endorsements.pdf p.6",
      recommendedText:
        "Deductible: $1,000 per occurrence applies to all covered property [aligns with Dec p.3]. Replace CP deductible schedule line 2 with $1,000.",
      emailSubject: "Policy #POL-789456 — Deductible alignment request",
      emailBody:
        "Please update Property deductible to $1,000 across CP forms to align with Dec p.3. See attached excerpts.",
    },
    {
      id: 4,
      title: "Named insured inconsistency",
      severity: "Major",
      line: "GL",
      what: "Endorsement lists Acme Market (DBA only) missing legal entity Acme Retail LLC.",
      why: "Coverage ambiguity for the legal entity.",
      fix: "Amend all endorsements to Acme Retail LLC (DBA: Acme Market).",
      citations: ["Endorsements.pdf p.3"],
      sourceText: "Named Insured: Acme Market",
      sourceLocation: "Endorsements.pdf p.3",
      recommendedText:
        "Named Insured: Acme Retail LLC (DBA: Acme Market) [includes legal entity name for complete coverage].",
      emailSubject: "Policy #POL-789456 — Named Insured Correction",
      emailBody:
        "Please update all endorsements to include the full legal entity name: Acme Retail LLC (DBA: Acme Market) to ensure proper coverage.",
    },
    {
      id: 5,
      title: "Endorsement effective date outside policy term",
      severity: "Minor",
      line: "GL",
      what: "Endorsement effective 08/15/2024; policy effective 09/01/2024.",
      why: "Potential gap/ambiguity.",
      fix: "Set endorsement effective 09/01/2024 to match policy inception.",
      citations: ["Endorsements.pdf p.2"],
      sourceText: "Effective Date: 08/15/2024",
      sourceLocation: "Endorsements.pdf p.2",
      recommendedText: "Effective Date: 09/01/2024 [aligned with policy inception date].",
      emailSubject: "Policy #POL-789456 — Endorsement Date Correction",
      emailBody:
        "Please update endorsement effective date to 09/01/2024 to match policy inception and eliminate potential coverage gaps.",
    },
  ]

  useEffect(() => {
    const id = searchParams.get("id")
    if (id) {
      setCurrentFindingId(Number.parseInt(id))
    }
    
    // Get selected findings from localStorage (set by audit results page)
    const storedSelected = localStorage.getItem('selectedFindings')
    if (storedSelected) {
      setSelectedFindings(JSON.parse(storedSelected))
    }
  }, [searchParams])

  const currentFinding = findings.find((f) => f.id === currentFindingId) || findings[0]
  const selectedFindingsData = selectedFindings.length > 0 
    ? findings.filter(finding => selectedFindings.includes(finding.id))
    : [currentFinding]

  const handleBackToResults = () => {
    router.push("/audit-results")
  }

  const handleBack = () => {
    router.push("/audit-results")
  }

  const handleNextFinding = () => {
    const currentIndex = findings.findIndex((f) => f.id === currentFindingId)
    if (currentIndex < findings.length - 1) {
      const nextId = findings[currentIndex + 1].id
      setCurrentFindingId(nextId)
      router.push(`/finding-detail?id=${nextId}`)
    }
  }

  const handlePrevFinding = () => {
    const currentIndex = findings.findIndex((f) => f.id === currentFindingId)
    if (currentIndex > 0) {
      const prevId = findings[currentIndex - 1].id
      setCurrentFindingId(prevId)
      router.push(`/finding-detail?id=${prevId}`)
    }
  }

  const handleProceedToReport = () => {
    router.push("/report-export")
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
        // Already on this step
        break
      case 4:
        router.push("/report-export")
        break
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

  const extractPDFName = (sourceLocation: string): string => {
    // Extract PDF name from sourceLocation field (format: "PDF_NAME.pdf description")
    const match = sourceLocation.match(/^([^-\s]+\.pdf)/i)
    return match ? match[1] : sourceLocation
  }



  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={3} onStepClick={handleStepClick} />

        <main className="flex-1 p-8 ml-4">
          <ContentHeader 
            title="Finding Detail (Redline)" 
            description="Detailed analysis of compliance findings"
            onLeave={() => router.push("/")}
          />

          <div className="max-w-7xl space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">
                {selectedFindings.length > 1 ? 'Selected Findings Details' : 'Finding Detail'}
              </h1>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleBackToResults}>
                  Back to Results
                </Button>
              </div>
            </div>

            {/* All Selected Findings */}
            {selectedFindingsData.map((finding, index) => (
              <div key={finding.id} className="space-y-6">
                {/* Finding Header */}
                <div className="flex items-center gap-3">
                  <Badge className={getSeverityColor(finding.severity)}>{finding.severity}</Badge>
                  <Badge variant="outline">{finding.line}</Badge>
                  <h2 className="text-xl font-bold">{finding.title}</h2>
                </div>

                {/* Summary Panel */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">What</h4>
                      <p className="text-sm">{finding.what}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Why it matters</h4>
                      <p className="text-sm">{finding.why}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Fix</h4>
                      <p className="text-sm">{finding.fix}</p>
                    </div>
                  </div>
                </Card>

                {/* Main Content - Side by Side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left - Source Text */}
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Policy Text</h3>
                    <div className="space-y-4">
                      <div className="text-sm text-gray-600">
                        <strong>Location:</strong> {finding.sourceLocation}
                      </div>
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="font-mono text-sm leading-relaxed">{finding.sourceText}</div>
                      </div>
                    </div>
                  </Card>

                  {/* Right - Recommended Language */}
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Recommended Language</h3>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="font-mono text-sm leading-relaxed">{finding.recommendedText}</div>
                    </div>
                  </Card>
                </div>

                {/* Citations */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Citations</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {extractPDFName(finding.sourceLocation)}
                    </Badge>
                  </div>
                </Card>


                {/* Separator between findings */}
                {index < selectedFindingsData.length - 1 && (
                  <div className="border-t border-gray-200 my-8"></div>
                )}
              </div>
            ))}

            {/* Action Buttons */}
            <div className="flex justify-between">
              <div className="flex gap-2">
                <Button onClick={handleBack} variant="outline">
                  ← Back
                </Button>
                <Button variant="outline" onClick={handleBackToResults}>
                  Back to Results
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Mark All Resolved</Button>
                <Button onClick={handleProceedToReport} className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white">
                  Proceed to Report & Export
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
    </div>
  )
}
