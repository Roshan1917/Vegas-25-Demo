"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { NavigationStepper } from "@/components/navigation-stepper"
import { ContentHeader } from "@/components/content-header"
import { FileText, AlertTriangle, CheckCircle, Loader2, Edit, RotateCcw } from "lucide-react"
import { useRouter } from "next/navigation"
import { EditableEntityCard } from "@/components/editable-entity-card"
import { useEditedEntities } from "@/contexts/EditedEntitiesContext"
import { useDynamicCompliance } from "@/hooks/useDynamicCompliance"

interface Finding {
  severity: string
  text: string
}

interface ComparisonResult {
  id: number
  document: string
  status: 'loading' | 'completed' | 'pending'
  message: string
  findings: Finding[]
}

export function ComparisonPage() {
  const router = useRouter()
  const [currentComparison, setCurrentComparison] = useState(0)
  const [isComparing, setIsComparing] = useState(false)
  const [comparisonResults, setComparisonResults] = useState<ComparisonResult[]>([])
  const [showAuditButton, setShowAuditButton] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Dynamic editing hooks
  const { 
    originalEntities, 
    editedEntities, 
    isEditing, 
    validationErrors,
    setOriginalEntities, 
    setEditedEntities, 
    setIsEditing, 
    updateEntity, 
    resetToOriginal,
    clearValidationErrors
  } = useEditedEntities()
  
  const { 
    isComparing: isDynamicComparing, 
    complianceResult, 
    validationErrors: dynamicValidationErrors,
    runComparison, 
    clearResults 
  } = useDynamicCompliance()

  const [comparisons, setComparisons] = useState([
    {
      id: 1,
      document: 'Policy_Package.pdf',
      message: '',
      findings: []
    },
    {
      id: 2,
      document: 'Endorsements.pdf',
      message: '',
      findings: []
    },
    {
      id: 3,
      document: 'SOV_Locations.pdf',
      message: '',
      findings: []
    }
  ])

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
      default:
        break
    }
  }

  const runComplianceCheck = async () => {
    try {
      const response = await fetch('/api/compliance-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}) // No dynamic data sent yet, using hardcoded in Python
      })
      
      if (!response.ok) {
        throw new Error('Compliance check failed')
      }
      
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error running compliance check:', error)
      return null
    }
  }

  const startComparison = async () => {
    setIsComparing(true)
    
    // Run compliance check once to get all findings
    const complianceData = await runComplianceCheck()
    
    if (complianceData && complianceData.findings) {
      // Map findings to document comparisons
      const documentFindings = {
        'Policy_Package.pdf': complianceData.findings.filter(f => f.line === 'GL' && f.id === 1),
        'Endorsements.pdf': complianceData.findings.filter(f => f.line === 'Property' && f.id === 2).concat(
          complianceData.findings.filter(f => f.line === 'GL' && f.id === 4)
        ).concat(
          complianceData.findings.filter(f => f.line === 'GL' && f.id === 5)
        ),
        'SOV_Locations.pdf': complianceData.findings.filter(f => f.line === 'Property' && f.id === 3)
      }
      
      // Process each document comparison
      for (let i = 0; i < comparisons.length; i++) {
        setCurrentComparison(i)
        
        // Set current comparison to loading
        setComparisonResults(prev => 
          prev.map((result, index) => 
            index === i 
              ? { ...result, status: 'loading', message: 'Comparing with Forms Index...', findings: [] }
              : result
          )
        )
        
        // Wait 3 seconds for loading
        await new Promise(resolve => setTimeout(resolve, 3000))
        
        // Get findings for this document
        const documentName = comparisons[i].document
        const findings = documentFindings[documentName] || []
        
        // Convert findings to comparison format
        const comparisonFindings = findings.map(finding => ({
          severity: finding.severity,
          text: finding.what
        }))
        
        // Update current comparison to completed with message and findings
        setComparisonResults(prev => 
          prev.map((result, index) => 
            index === i 
              ? { 
                  ...result, 
                  status: 'completed', 
                  message: findings.length > 0 ? findings[0].what : 'No issues found',
                  findings: comparisonFindings
                }
              : result
          )
        )
        
        // Small delay between comparisons
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    } else {
      // Fallback to static data if compliance check fails
      const staticFindings = {
        'Policy_Package.pdf': [
          { severity: 'Critical', text: 'Policy uses CG 00 01 04 13; CA requires CG 00 01 12 19 or later.' }
        ],
        'Endorsements.pdf': [
          { severity: 'Major', text: 'CG/CP CA Changes (CG 01 04/CP 01 04) endorsement not found.' },
          { severity: 'Major', text: 'Endorsement lists Acme Market (DBA only) missing legal entity Acme Retail LLC.' },
          { severity: 'Minor', text: 'Endorsement effective 08/15/2024; policy effective 09/01/2024.' }
        ],
        'SOV_Locations.pdf': [
          { severity: 'Major', text: 'Dec shows $1,000 Property deductible; SOV deductible schedule states $2,500.' }
        ]
      }
      
      // Process each document comparison with static data
      for (let i = 0; i < comparisons.length; i++) {
        setCurrentComparison(i)
        
        // Set current comparison to loading
        setComparisonResults(prev => 
          prev.map((result, index) => 
            index === i 
              ? { ...result, status: 'loading', message: 'Comparing with Forms Index...', findings: [] }
              : result
          )
        )
        
        // Wait 3 seconds for loading
        await new Promise(resolve => setTimeout(resolve, 3000))
        
        // Get findings for this document
        const documentName = comparisons[i].document
        const findings = staticFindings[documentName] || []
        
        // Update current comparison to completed with message and findings
        setComparisonResults(prev => 
          prev.map((result, index) => 
            index === i 
              ? { 
                  ...result, 
                  status: 'completed', 
                  message: findings.length > 0 ? findings[0].text : 'No issues found',
                  findings: findings
                }
              : result
          )
        )
        
        // Small delay between comparisons
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    }
    
    // Store compliance check results in localStorage for audit results page
    if (complianceData && complianceData.findings) {
      localStorage.setItem('complianceCheckResults', JSON.stringify(complianceData))
    }
    
    setIsComparing(false)
    setShowAuditButton(true)
  }

  // Initialize entities and comparison results
  useEffect(() => {
    // Initialize with default extracted entities
    const defaultEntities = [
      { field: 'Policy Number', value: 'POL-789456', editable: false },
      { field: 'Named Insured', value: 'Acme Retail LLC (DBA: Acme Market)', editable: true, dataKey: 'named_insured', type: 'text' },
      { field: 'Policy Period', value: 'September 1, 2024 to September 1, 2025', editable: false },
      { field: 'Form Number', value: 'CG 00 01 04 13', editable: true, dataKey: 'form_number', type: 'text' },
      { field: 'Edition Date', value: 'April 2013', editable: false },
      { field: 'Deductible per Declaration', value: '$1,000', editable: true, dataKey: 'property_deductible', type: 'number' },
      { field: 'Endorsement Named Insured', value: 'Acme Market (DBA only)', editable: true, dataKey: 'endorsement_named_insured', type: 'text' },
      { field: 'Endorsement Effective Date', value: 'August 15, 2024', editable: true, dataKey: 'endorsement_effective_date', type: 'date' },
      { field: 'SOV Uniform Deductible', value: '$2,500', editable: true, dataKey: 'uniform_deductible', type: 'number' }
    ]
    
    setOriginalEntities(defaultEntities)
    setEditedEntities(defaultEntities)
    
    const initialResults = comparisons.map(comp => ({
      id: comp.id,
      document: comp.document,
      status: 'pending' as const,
      message: '',
      findings: []
    }))
    setComparisonResults(initialResults)
    
    // Start comparison automatically
    startComparison()
  }, [])

  // Update comparison results when dynamic compliance result changes
  useEffect(() => {
    if (complianceResult && isEditing) {
      // Map findings to document comparisons
      const documentFindings = {
        'Policy_Package.pdf': complianceResult.findings.filter(f => f.line === 'GL' && f.id === 1),
        'Endorsements.pdf': complianceResult.findings.filter(f => f.line === 'Property' && f.id === 2).concat(
          complianceResult.findings.filter(f => f.line === 'GL' && f.id === 4)
        ).concat(
          complianceResult.findings.filter(f => f.line === 'GL' && f.id === 5)
        ),
        'SOV_Locations.pdf': complianceResult.findings.filter(f => f.line === 'Property' && f.id === 3)
      }
      
      // Update comparison results with new findings
      const updatedResults = comparisonResults.map((result, index) => {
        const documentName = result.document
        const findings = documentFindings[documentName] || []
        
        const comparisonFindings = findings.map(finding => ({
          severity: finding.severity,
          text: finding.what
        }))
        
        return {
          ...result,
          status: 'completed' as const,
          message: findings.length > 0 ? findings[0].what : 'No issues found',
          findings: comparisonFindings
        }
      })
      
      setComparisonResults(updatedResults)
      setShowAuditButton(true)
      
      // Auto-scroll to results section
      setTimeout(() => {
        const resultsSection = document.querySelector('[data-results-section]')
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [complianceResult, isEditing])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'loading':
        return <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
      case 'completed':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      default:
        return <div className="w-5 h-5 rounded-full bg-gray-300" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'text-red-600 bg-red-100'
      case 'Major':
        return 'text-orange-600 bg-orange-100'
      case 'Minor':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const handleEditClick = () => {
    setIsEditing(true)
    clearValidationErrors()
    clearResults()
  }

  const handleCompareClick = async () => {
    await runComparison()
  }

  const handleResetClick = () => {
    resetToOriginal()
    clearResults()
    // Reset comparison results to original state
    const initialResults = comparisons.map(comp => ({
      id: comp.id,
      document: comp.document,
      status: 'pending' as const,
      message: '',
      findings: []
    }))
    setComparisonResults(initialResults)
    setShowAuditButton(false)
  }

  const handleEntitySave = (index: number, newValue: string) => {
    updateEntity(index, newValue)
  }

  const handleEntityCancel = () => {
    // Individual entity cancel is handled by the EditableEntityCard component
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <NavigationStepper currentStep={1} onStepClick={handleStepClick} />
      
      <div className="flex-1 flex flex-col">
        <ContentHeader 
          title="Policy Radar" 
          onLeave={handleLeave}
        />
        
        <div className="flex-1 p-6">
          <main className="space-y-8">
          {/* Document Comparison Info Box */}
          <Card className="p-6 bg-white border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Document Comparison</h2>
                <p className="text-gray-600">Comparing uploaded documents against Forms Index compliance requirements</p>
              </div>
              <div className="flex gap-2">
                {!isEditing ? (
                  <Button
                    onClick={handleEditClick}
                    variant="outline"
                    size="sm"
                    className="text-blue-600 border-blue-600 hover:bg-blue-50"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={handleCompareClick}
                      disabled={isDynamicComparing}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      {isDynamicComparing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                          Comparing...
                        </>
                      ) : (
                        'Compare'
                      )}
                    </Button>
                    <Button
                      onClick={handleResetClick}
                      variant="outline"
                      size="sm"
                      className="text-gray-600 border-gray-600 hover:bg-gray-50"
                    >
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Reset
                    </Button>
                  </>
                )}
              </div>
            </div>
          </Card>

          {/* Editable Entities Section - Only shown when editing */}
          {isEditing && (
            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="space-y-4">
                <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
                  <h4 className="font-medium text-blue-800 mb-2">Edit Extracted Entities</h4>
                  <p className="text-sm text-blue-600">Modify the values below and click Compare to see updated compliance results</p>
                </div>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {editedEntities.map((entity, index) => (
                    <EditableEntityCard
                      key={index}
                      entity={entity}
                      index={index}
                      onSave={handleEntitySave}
                      onCancel={handleEntityCancel}
                      validationErrors={validationErrors}
                    />
                  ))}
                </div>
                {dynamicValidationErrors.length > 0 && (
                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <h5 className="font-medium text-red-800 mb-2">Validation Errors:</h5>
                    <ul className="text-sm text-red-600 space-y-1">
                      {dynamicValidationErrors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Severity Classification Guide */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="text-lg font-semibold mb-4 text-blue-800">Severity Classification Guide</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="font-medium text-red-700">CRITICAL:</span>
                </div>
                <p className="text-red-600 pl-5">Regulatory violations, outdated forms, immediate compliance risk</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                  <span className="font-medium text-orange-700">MAJOR:</span>
                </div>
                <p className="text-orange-600 pl-5">Missing endorsements, coverage gaps, payment disputes</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span className="font-medium text-yellow-700">MINOR:</span>
                </div>
                <p className="text-yellow-600 pl-5">Date misalignments, documentation inconsistencies</p>
              </div>
            </div>
          </Card>


          {/* Two Column Layout - Fits after left panel */}
          <div className="grid grid-cols-2 gap-8">
            {/* Left Side - Forms Index Reference */}
            <div>
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Forms Index Reference</h3>
                
                <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">REQUIRED FORM</h4>
                      <p className="text-sm text-gray-600">CG 00 01 12 19</p>
                    </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">MANDATORY ENDORSEMENTS</h4>
                    <p className="text-sm text-gray-600">CG 01 04 and CP 01 04</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">DEDUCTIBLE CONSISTENCY</h4>
                    <p className="text-sm text-gray-600">All deductible amounts must be identical across all policy documents</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">NAMED INSURED</h4>
                    <p className="text-sm text-gray-600">Must include complete legal entity name with DBA designation</p>
                  </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">EFFECTIVE DATE</h4>
                      <p className="text-sm text-gray-600">All endorsement effective dates must match policy inception date</p>
                    </div>
                    </div>
              </Card>
            </div>

            {/* Right Side - Comparison Results */}
            <div data-results-section>
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Comparison Results</h3>
                <div className="space-y-4">
                  {comparisonResults.map((result, index) => (
                    <div key={result.id} className="border rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-3">
                        {getStatusIcon(result.status)}
                        <h4 className="font-medium text-gray-800">{result.document}</h4>
                        {result.status === 'loading' && (
                          <span className="text-sm text-blue-600">Comparing...</span>
                        )}
                      </div>
                      
                      {result.status === 'completed' && result.findings.length > 0 && (
                        <div className="space-y-3">
                          {result.findings.map((finding, idx) => (
                            <div key={idx} className="space-y-1">
                              <span className={`px-2 py-1 text-xs font-medium rounded ${getSeverityColor(finding.severity)}`}>
                                {finding.severity}
                              </span>
                              <p className="text-sm text-gray-700">{finding.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {result.status === 'completed' && result.findings.length === 0 && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">No issues found</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Audit Results Button */}
          <div className="flex justify-end">
            <Button 
              onClick={() => router.push("/audit-results")} 
              size="lg" 
              className="bg-[#145cfb] hover:bg-[#0f4fd4] text-white"
            >
              Audit Results
            </Button>
          </div>
        </main>
        </div>
      </div>
    </div>
  )
}