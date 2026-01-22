"use client"

import { useState, useCallback } from "react"
import { useEditedEntities } from "@/contexts/EditedEntitiesContext"

interface ComplianceResult {
  findings: any[]
  summary: {
    total: number
    critical: number
    major: number
    minor: number
  }
}

interface UseDynamicComplianceReturn {
  isComparing: boolean
  complianceResult: ComplianceResult | null
  validationErrors: string[]
  runComparison: () => Promise<void>
  clearResults: () => void
}

export function useDynamicCompliance(): UseDynamicComplianceReturn {
  const [isComparing, setIsComparing] = useState(false)
  const [complianceResult, setComplianceResult] = useState<ComplianceResult | null>(null)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  
  const { editedEntities, setValidationErrors: setContextValidationErrors } = useEditedEntities()

  const runComparison = useCallback(async () => {
    setIsComparing(true)
    setValidationErrors([])
    setContextValidationErrors({})

    try {
      // Extract data from edited entities
      const policyData: any = {}
      const endorsementData: any = { endorsements: ["CG 20 10 12 19"] }
      const sovData: any = {}

      editedEntities.forEach(entity => {
        if (entity.dataKey) {
          const value = entity.type === 'number' 
            ? parseInt(entity.value.replace(/[$,]/g, '')) || 0
            : entity.value

          if (entity.dataKey === 'form_number' || 
              entity.dataKey === 'named_insured' || 
              entity.dataKey === 'effective_date' || 
              entity.dataKey === 'property_deductible') {
            policyData[entity.dataKey] = value
          } else if (entity.dataKey === 'uniform_deductible') {
            sovData[entity.dataKey] = value
          } else if (entity.dataKey === 'endorsement_named_insured') {
            endorsementData['named_insured'] = value
          } else if (entity.dataKey === 'endorsement_effective_date') {
            endorsementData['effective_date'] = value
          }
        }
      })

      // Ensure we have default values for required fields if not edited
      if (!policyData.form_number) policyData.form_number = 'CG 00 01 04 13'
      if (!policyData.named_insured) policyData.named_insured = 'Acme Retail LLC (DBA: Acme Market)'
      if (!policyData.effective_date) policyData.effective_date = 'September 1, 2024'
      if (!policyData.property_deductible) policyData.property_deductible = 1000
      
      if (!endorsementData.named_insured) endorsementData.named_insured = 'Acme Market (DBA only)'
      if (!endorsementData.effective_date) endorsementData.effective_date = 'August 15, 2024'
      
      if (!sovData.uniform_deductible) sovData.uniform_deductible = 2500

      // console.log('DEBUG: Mapped data:', {
      //   policyData,
      //   endorsementData,
      //   sovData
      // })

      const response = await fetch('/api/compliance-check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          policy_data: policyData,
          endorsement_data: endorsementData,
          sov_data: sovData,
          is_dynamic_comparison: true
        })
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.validation_errors) {
          setValidationErrors(data.validation_errors)
          setContextValidationErrors(
            data.validation_errors.reduce((acc: any, error: string) => {
              const field = error.split(':')[0].trim()
              acc[field] = error.split(':')[1]?.trim() || error
              return acc
            }, {})
          )
        } else {
          throw new Error(data.error || 'Comparison failed')
        }
        return
      }

      if (data.success) {
        setComplianceResult({
          findings: data.findings,
          summary: data.summary
        })
        
        // Store results in localStorage for other pages
        localStorage.setItem('complianceCheckResults', JSON.stringify({
          findings: data.findings,
          summary: data.summary
        }))
      }

    } catch (error) {
      console.error('Error running comparison:', error)
      setValidationErrors([`Comparison failed: ${error instanceof Error ? error.message : 'Unknown error'}`])
    } finally {
      setIsComparing(false)
    }
  }, [editedEntities, setContextValidationErrors])

  const clearResults = useCallback(() => {
    setComplianceResult(null)
    setValidationErrors([])
    setContextValidationErrors({})
  }, [setContextValidationErrors])

  return {
    isComparing,
    complianceResult,
    validationErrors,
    runComparison,
    clearResults
  }
}
