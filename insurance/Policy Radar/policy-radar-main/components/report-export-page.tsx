"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { Badge } from "@/components/ui/badge"
import { Download, FileText } from "lucide-react"
import { useRouter } from "next/navigation"

export function ReportExportPage() {
  const router = useRouter()
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [selectedClient, setSelectedClient] = useState<string>("client1")
  const [auditResults, setAuditResults] = useState<any>(null)

  // Load selected client and audit results from localStorage
  useEffect(() => {
    const storedClient = localStorage.getItem('selectedClient')
    const storedResults = localStorage.getItem('complianceCheckResults')
    
    if (storedClient) {
      setSelectedClient(storedClient)
    }
    
    if (storedResults) {
      try {
        setAuditResults(JSON.parse(storedResults))
      } catch (error) {
        console.error('Failed to parse stored audit results:', error)
      }
    }
  }, [])


  // Client data configuration
  const clientData = {
    client1: {
      name: "Acme Retail LLC (DBA: Acme Market)",
      policyNumber: "POL-789456",
      state: "CA",
      lines: "GL & Property"
    },
    client2: {
      name: "TechCorp Industries Inc",
      policyNumber: "TEC-456789", 
      state: "TX",
      lines: "GL & Property"
    }
  }

  const currentClient = clientData[selectedClient as keyof typeof clientData]
  const summary = auditResults?.summary || { critical: 0, major: 0, minor: 0, total: 0 }

  const handleLeave = () => {
    router.push("/")
  }

  const handleStay = () => {
    setShowConfirmDialog(false)
  }

  const handleStartNewAudit = () => {
    router.push("/upload-preview")
  }

  const handleBack = () => {
    router.push("/finding-detail?id=5")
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
        router.push("/finding-detail")
        break
      case 4:
        // Already on this step
        break
    }
  }

  const generateAuditReport = () => {
    const reportData = {
      client: currentClient,
      summary: summary,
      findings: auditResults?.findings || [],
      generatedDate: new Date().toLocaleDateString(),
      generatedTime: new Date().toLocaleTimeString()
    }

    // Create comprehensive audit report
    const reportContent = `
# POLICY COMPLIANCE AUDIT REPORT

**Generated:** ${reportData.generatedDate} at ${reportData.generatedTime}
**Policy Number:** ${reportData.client.policyNumber}
**Named Insured:** ${reportData.client.name}
**State:** ${reportData.client.state}
**Lines of Coverage:** ${reportData.client.lines}

---

## EXECUTIVE SUMMARY

This comprehensive policy compliance audit identified ${summary.total} issues requiring immediate attention before policy issuance. The findings are categorized by severity level to prioritize corrective actions.

### Findings Breakdown:
- **Critical Issues:** ${summary.critical} (Regulatory violations, outdated forms)
- **Major Issues:** ${summary.major} (Missing endorsements, coverage gaps)
- **Minor Issues:** ${summary.minor} (Date misalignments, documentation inconsistencies)

---

## DETAILED FINDINGS

### CRITICAL ISSUES (${summary.critical})

${selectedClient === "client1" ? `
**1. Outdated ISO GL Form Edition**
- **Issue:** Policy uses CG 00 01 04 13; CA requires CG 00 01 12 19 or later
- **Location:** Policy_Package.pdf - Commercial General Liability Coverage Form footer
- **Risk:** Older wording may not align with current CA legal requirements
- **Fix:** Replace GL form with CG 00 01 12 19 (or latest edition)
- **Citation:** Form_Index.pdf
` : `
**1. Outdated ISO GL Form Edition**
- **Issue:** Policy uses CG 00 01 04 13; TX requires CG 00 01 12 19 or later
- **Location:** Policy_Package.pdf - Commercial General Liability Coverage Form footer
- **Risk:** Older wording may not align with current TX legal requirements
- **Fix:** Replace GL form with CG 00 01 12 19 (or latest edition)
- **Citation:** Form_Index.pdf
`}

### MAJOR ISSUES (${summary.major})

${selectedClient === "client1" ? `
**1. Missing CA Changes Endorsements**
- **Issue:** CG/CP CA Changes (CG 01 04/CP 01 04) endorsement not found
- **Location:** Endorsements.pdf
- **Risk:** Non-compliance with CA regulatory requirements
- **Fix:** Add required CA Changes endorsements
- **Citation:** Form_Index.pdf

**2. Named Insured Entity Issue**
- **Issue:** Endorsement lists Acme Market (DBA only) missing legal entity Acme Retail LLC
- **Location:** Endorsements.pdf - Named Insured section
- **Risk:** Coverage ambiguity for the legal entity
- **Fix:** Amend all endorsements to Acme Retail LLC (DBA: Acme Market)
- **Citation:** Form_Index.pdf

**3. Deductible Inconsistency**
- **Issue:** Dec shows $1,000 Property deductible; SOV deductible schedule states $2,500
- **Location:** SOV_Locations.pdf vs Policy_Package.pdf
- **Risk:** Coverage disputes and payment confusion
- **Fix:** Align all deductible amounts across all policy documents
- **Citation:** Form_Index.pdf
` : `
**1. Missing TX Changes Endorsements**
- **Issue:** TX Changes endorsements (TX 01 04/TX 02 04) not found
- **Location:** Endorsements.pdf
- **Risk:** Non-compliance with TX regulatory requirements
- **Fix:** Add required TX Changes endorsements
- **Citation:** Form_Index.pdf

**2. High Deductible Review**
- **Issue:** Property deductible amounts may be excessive for coverage adequacy
- **Location:** Policy_Package.pdf
- **Risk:** Potential coverage gaps for smaller claims
- **Fix:** Review and adjust deductible amounts for appropriate coverage
- **Citation:** Form_Index.pdf

**3. Cyber Liability Coverage Gap**
- **Issue:** No cyber liability coverage based on previous incident history
- **Location:** LossRuns_3yr.pdf shows cyber-related claims
- **Risk:** Uncovered cyber exposures
- **Fix:** Add cyber liability coverage endorsement
- **Citation:** Form_Index.pdf
`}

### MINOR ISSUES (${summary.minor})

${selectedClient === "client1" ? `
**1. Endorsement Effective Date Misalignment**
- **Issue:** Endorsement effective 08/15/2024; policy effective 09/01/2024
- **Location:** Endorsements.pdf - Effective date section
- **Risk:** Potential gap/ambiguity in coverage dates
- **Fix:** Set endorsement effective 09/01/2024 to match policy inception
- **Citation:** Form_Index.pdf
` : `
**1. Endorsement Effective Date Misalignment**
- **Issue:** Endorsement effective date does not match policy inception
- **Location:** Endorsements.pdf - Effective date section
- **Risk:** Potential gap/ambiguity in coverage dates
- **Fix:** Align endorsement effective date with policy inception
- **Citation:** Form_Index.pdf
`}

---

## RECOMMENDED ACTIONS

### Immediate Actions (Within 24 hours):
1. Replace GL base form with current edition (CG 00 01 12 19)
2. Add state-required endorsements
3. Resolve deductible discrepancies

### Short-term Actions (Within 1 week):
1. Update named insured references on all endorsements
2. Align all effective dates with policy inception
3. Review and adjust coverage limits if necessary

### Long-term Actions (Within 1 month):
1. Implement regular compliance review process
2. Establish document version control procedures
3. Create compliance checklist for future policies

---

## COMPLIANCE ASSESSMENT

**Overall Compliance Score:** ${summary.total === 0 ? '100%' : Math.round(((summary.total - summary.critical) / summary.total) * 100)}%

**Risk Level:** ${summary.critical > 0 ? 'HIGH' : summary.major > 2 ? 'MEDIUM' : 'LOW'}

**Recommendation:** ${summary.critical > 0 ? 'DO NOT ISSUE POLICY until critical issues are resolved' : summary.major > 2 ? 'Issue policy with conditions and follow-up required' : 'Policy ready for issuance with minor corrections'}

---

## APPENDICES

### A. Forms Index Reference
- REQUIRED FORM: CG 00 01 12 19
- MANDATORY ENDORSEMENTS: ${selectedClient === "client1" ? "CG 01 04 and CP 01 04" : "TX 01 04 and TX 02 04"}
- DEDUCTIBLE CONSISTENCY: All deductible amounts must be identical across all policy documents
- NAMED INSURED: Must include complete legal entity name with DBA designation
- EFFECTIVE DATE: All endorsement effective dates must match policy inception date

### B. Severity Classification Guide
- **CRITICAL:** Regulatory violations, outdated forms, immediate compliance risk
- **MAJOR:** Missing endorsements, coverage gaps, payment disputes
- **MINOR:** Date misalignments, documentation inconsistencies

---

**Report Generated by:** Policy Radar Compliance System
**System Version:** 1.0
**Audit Methodology:** ISO Form Compliance + State Regulatory Requirements

*This report is generated for compliance support and does not constitute legal advice. Please consult with qualified legal counsel for specific compliance requirements.*
    `

    return reportContent
  }

  const downloadAuditReport = () => {
    const reportContent = generateAuditReport()
    
    // Create a blob with the report content
    const blob = new Blob([reportContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    
    // Create a temporary link and trigger download
    const link = document.createElement('a')
    link.href = url
    link.download = `Audit_Report_${currentClient.policyNumber}_${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Clean up the URL object
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <NavigationStepper currentStep={4} onStepClick={handleStepClick} />

        <main className="flex-1 ml-4">
          <ContentHeader 
            title="Report & Export" 
            description="Generate and export audit reports"
            onLeave={() => setShowConfirmDialog(true)}
          />

          <div className="p-8">
            <div className="max-w-4xl space-y-8">
              {/* Report Summary Card */}
              <Card className="p-8">
                <div className="space-y-6">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-foreground mb-2">Audit Complete</h1>
                    <p className="text-lg text-muted-foreground">Policy compliance review finished</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">Policy Information</h3>
                      <div className="space-y-1 text-sm">
                        <div>
                          <span className="font-medium">Policy:</span> {currentClient.policyNumber}
                        </div>
                        <div>
                          <span className="font-medium">Named Insured:</span> {currentClient.name}
                        </div>
                        <div>
                          <span className="font-medium">State:</span> {currentClient.state}
                        </div>
                        <div>
                          <span className="font-medium">Lines:</span> {currentClient.lines}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-700 mb-2">Findings Summary</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-red-100 text-red-800 border-red-200">Critical</Badge>
                          <span className="text-sm">{summary.critical} finding{summary.critical !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-orange-100 text-orange-800 border-orange-200">Major</Badge>
                          <span className="text-sm">{summary.major} finding{summary.major !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Minor</Badge>
                          <span className="text-sm">{summary.minor} finding{summary.minor !== 1 ? 's' : ''}</span>
                        </div>
                        <div className="pt-2 border-t">
                          <span className="font-medium text-sm">Total: {summary.total} findings</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Top Fixes Required</h3>
                    <ul className="text-sm text-blue-700 space-y-1">
                      {selectedClient === "client1" ? (
                        // Acme (California) fixes
                        <>
                          <li>• Update GL base form to CG 00 01 12 19</li>
                          <li>• Add CA Changes endorsements</li>
                          <li>• Align Property deductible</li>
                          <li>• Correct Named Insured on endorsements</li>
                        </>
                      ) : (
                        // TechCorp (Texas) fixes
                        <>
                          <li>• Update GL base form to CG 00 01 12 19</li>
                          <li>• Add TX Changes endorsements (TX 01 04, TX 02 04)</li>
                          <li>• Review high deductible amounts</li>
                          <li>• Add cyber liability coverage</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </Card>

              {/* Export Options */}
              <div className="flex justify-center">
                <Card className="p-8 max-w-md">
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mx-auto">
                      <FileText className="w-8 h-8 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Audit Report</h3>
                      <p className="text-sm text-gray-600 mb-6">
                        Complete comprehensive report with detailed findings, analysis, and recommendations
                      </p>
                      <Button
                        onClick={downloadAuditReport}
                        size="lg"
                        className="w-full bg-[#145cfb] hover:bg-[#0f4fd4] text-white px-8 py-3"
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between">
                <Button onClick={handleBack} variant="outline" size="lg">
                  ← Back
                </Button>
                <Button
                  onClick={handleStartNewAudit}
                  size="lg"
                  className="px-8 bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
                >
                  Start New Audit
                </Button>
              </div>

              {/* Footer Note */}
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Findings are for compliance support and do not constitute legal advice.
                </p>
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
    </div>
  )
}
